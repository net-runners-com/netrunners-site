# NetRunners API Server

お問い合わせフォームのメール送信用APIサーバー

## セットアップ

### 1. 依存関係のインストール

```bash
cd api
npm install
```

### 2. 環境変数の設定

`.env.local` ファイルを作成：

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-password-here
RECIPIENT_EMAIL=contact@example.com
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. サーバー起動

```bash
# 開発モード
npm run development

# 本番モード
npm run production
```

## APIエンドポイント

### ヘルスチェック
```
GET http://localhost:3001/api/health
```

### お問い合わせ送信
```
POST http://localhost:3001/api/contact
Content-Type: application/json

{
  "name": "Your Name",
  "email": "your-email@example.com",
  "company": "Your Company",
  "phone": "09012345678",
  "inquiryType": "project",
  "timeline": "3months",
  "message": "Your message here"
}
```

## トラブルシューティング

### メール送信エラー
- メールアカウントのパスワードを確認
- SMTPサーバーとポートを確認

### CORS エラー
- `FRONTEND_URL` が正しく設定されているか確認
- 両方のサーバーが起動しているか確認
