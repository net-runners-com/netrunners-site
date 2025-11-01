import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { body, validationResult } from 'express-validator';

// 環境変数の読み込み（環境に応じて.envファイルを切り替え）
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.local';
dotenv.config({ path: envFile });

const app = express();
const PORT = process.env.PORT || 3001;

// セキュリティミドルウェア
app.use(helmet({
  hsts: {
    maxAge: 31536000, // 1年間
    includeSubDomains: true,
    preload: true
  }
})); // セキュリティヘッダー設定

// CORS設定
app.use(cors({
  origin: [
    'http://localhost:5173', // Vite
    'http://localhost:3000', // Create React App / Next.js
    process.env.FRONTEND_URL
  ].filter(Boolean),
  credentials: true
}));

// リクエストボディサイズ制限
app.use(express.json({ limit: '10kb' }));

// グローバルレート制限（全エンドポイント）
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15分
  max: 100, // 15分あたり100リクエストまで
  message: { success: false, message: 'リクエストが多すぎます。しばらくしてから再度お試しください。' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(globalLimiter);

// お問い合わせフォーム専用レート制限（より厳しい）
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1時間
  max: 5, // 1時間あたり5リクエストまで
  message: { success: false, message: '送信回数が制限を超えました。1時間後に再度お試しください。' },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false, // 成功したリクエストもカウント
});

// Nodemailer トランスポーター設定（Xserver SMTP）
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'sv16674.xserver.jp',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: true, // SSL使用
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

// トランスポーターの接続確認（サイレント）
transporter.verify((error, success) => {
  // エラーがあってもサイレント（必要に応じてログサービスに送信）
});

// ヘルスチェック
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API server is running' });
});

// お問い合わせフォーム送信API
app.post('/api/contact',
  contactLimiter, // レート制限適用
  [
    // バリデーションルール
    body('name')
      .trim()
      .notEmpty().withMessage('お名前を入力してください')
      .isLength({ max: 100 }).withMessage('お名前は100文字以内で入力してください')
      .escape(), // XSS対策
    body('email')
      .trim()
      .notEmpty().withMessage('メールアドレスを入力してください')
      .isEmail().withMessage('有効なメールアドレスを入力してください')
      .normalizeEmail(),
    body('company')
      .optional()
      .trim()
      .isLength({ max: 200 }).withMessage('会社名は200文字以内で入力してください')
      .escape(),
    body('phone')
      .optional()
      .trim()
      .matches(/^[0-9-+() ]*$/).withMessage('有効な電話番号を入力してください')
      .isLength({ max: 20 }).withMessage('電話番号は20文字以内で入力してください'),
    body('inquiryType')
      .notEmpty().withMessage('お問い合わせ種別を選択してください')
      .isIn(['プロジェクト依頼', 'コンサルティング', '協業提案', 'その他', 'Project Request', 'Consulting', 'Collaboration Proposal', 'Other'])
      .withMessage('有効なお問い合わせ種別を選択してください'),
    body('timeline')
      .optional()
      .trim()
      .isLength({ max: 200 }).withMessage('希望納期は200文字以内で入力してください')
      .escape(),
    body('message')
      .trim()
      .notEmpty().withMessage('お問い合わせ内容を入力してください')
      .isLength({ min: 10, max: 5000 }).withMessage('お問い合わせ内容は10文字以上5000文字以内で入力してください')
      .escape(),
  ],
  async (req, res) => {
    // バリデーション結果チェック
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: ' 入力内容に誤りがあります',
        errors: errors.array()
      });
    }

    try {
      const { name, email, company, phone, inquiryType, timeline, message } = req.body;

      // メールの内容（既にエスケープ済み）
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.RECIPIENT_EMAIL,
        subject: `【NetRunners】お問い合わせ: ${inquiryType}`,
        html: `
          <h2>新しいお問い合わせがあります</h2>
          <hr>
          <h3>お客様情報</h3>
          <p><strong>お名前:</strong> ${name}</p>
          <p><strong>メールアドレス:</strong> ${email}</p>
          ${company ? `<p><strong>会社名:</strong> ${company}</p>` : ''}
          ${phone ? `<p><strong>電話番号:</strong> ${phone}</p>` : ''}
          <p><strong>お問い合わせ種別:</strong> ${inquiryType}</p>
          ${timeline ? `<p><strong>希望納期:</strong> ${timeline}</p>` : ''}
          <hr>
          <h3>お問い合わせ内容</h3>
          <p style="white-space: pre-wrap;">${message}</p>
          <hr>
          <p style="color: #666; font-size: 12px;">
            このメールはNetRunnersのお問い合わせフォームから送信されました。<br>
            送信日時: ${new Date().toLocaleString('ja-JP')}<br>
            送信元IP: ${req.ip || req.connection.remoteAddress}
          </p>
        `,
        // 自動返信用（オプション）
        replyTo: email
      };

      // メール送信
      const info = await transporter.sendMail(mailOptions);
      
      res.json({
        success: true,
        message: 'お問い合わせを受け付けました'
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'メール送信に失敗しました。しばらくしてから再度お試しください。'
      });
    }
  }
);

// エラーハンドリング
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: 'サーバーエラーが発生しました'
  });
});

// サーバー起動
app.listen(PORT, () => {
  // Server is running silently
});

