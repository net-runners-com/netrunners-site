/// <reference types="vite/client" />

/**
 * Vite環境変数の型定義
 */
interface ImportMetaEnv {
  // API設定
  readonly VITE_API_URL: string;
  readonly VITE_API_ENDPOINT: string;
  
  // サイト情報
  readonly VITE_SITE_URL: string;
  readonly VITE_SITE_NAME: string;
  readonly VITE_SITE_TITLE: string;
  readonly VITE_SITE_DESCRIPTION: string;
  
  // SNS
  readonly VITE_TWITTER_HANDLE: string;
  
  // 環境
  readonly VITE_ENV: 'local' | 'production';
  
  // Vite組み込み
  readonly MODE: string;
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly SSR: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
