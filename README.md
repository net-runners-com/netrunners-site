# NetRunners Portfolio

Webエンジニアのポートフォリオサイト

## 必要環境

- Node.js 18.x 以上
- npm 9.x 以上

## セットアップ

### 1. 依存関係のインストール

```bash
# フロントエンド
npm install

# API
cd api
npm install
cd ..
```

### 2. 環境変数の設定

#### フロントエンド: `.env.local`

```env
VITE_API_URL=http://localhost:3001
VITE_API_ENDPOINT=/api/contact
VITE_SITE_URL=http://localhost:3000
VITE_SITE_NAME=YourSiteName
VITE_TWITTER_HANDLE=@your_handle
VITE_ENV=development
```

#### API: `api/.env.local`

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

### 3. 開発サーバーの起動

```bash
# フロントエンド（ターミナル1）
npm run development

# API（ターミナル2）
cd api
npm run development
```

ブラウザで http://localhost:3000 を開いてください。

## ビルド

### 開発用

```bash
npm run build:development
npm run preview
```

### 本番用

```bash
npm run build:production
```

© 2025 NetRunners
