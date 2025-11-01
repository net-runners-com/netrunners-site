/**
 * 環境変数の設定
 * Viteの環境変数システムを使用
 * 
 * ローカル開発: .env.local
 * 本番環境: .env.production
 */

interface EnvConfig {
  // API設定
  apiUrl: string;
  apiEndpoint: string;
  
  // サイト情報
  siteUrl: string;
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  
  // OGP設定
  ogImage: string;
  
  // SNS
  twitterHandle: string;
  
  // 環境
  env: 'development' | 'production';
  isDevelopment: boolean;
  isProduction: boolean;
}

/**
 * 環境変数の取得（フォールバック付き）
 */
const getEnvVar = (key: string, defaultValue: string): string => {
  return import.meta.env[key] || defaultValue;
};

/**
 * 環境設定オブジェクト
 */
export const env: EnvConfig = {
  // API設定
  apiUrl: getEnvVar('VITE_API_URL', 
    import.meta.env.DEV ? 'http://localhost:3001' : 'https://net-runners.com'
  ),
  apiEndpoint: getEnvVar('VITE_API_ENDPOINT', '/api/contact'),
  
  // サイト情報
  siteUrl: getEnvVar('VITE_SITE_URL',
    import.meta.env.DEV ? 'http://localhost:3000' : 'https://net-runners.com'
  ),
  siteName: getEnvVar('VITE_SITE_NAME', 'NetRunners'),
  siteTitle: getEnvVar('VITE_SITE_TITLE', 'NetRunners - Webエンジニア | Webアプリケーション開発'),
  siteDescription: getEnvVar('VITE_SITE_DESCRIPTION', 
    'NetRunners - 2年以上の実務経験を持つWebエンジニア。PHP/Laravel、Vue.js、TypeScriptを使用したWebアプリケーション開発、データベース設計、API開発、サーバー運用・保守を提供。'
  ),
  
  // OGP設定（siteUrlから自動生成）
  get ogImage(): string {
    return `${this.siteUrl}/og-image.png`;
  },
  
  // SNS
  twitterHandle: getEnvVar('VITE_TWITTER_HANDLE', '@net_runners__'),
  
  // 環境
  env: getEnvVar('VITE_ENV', import.meta.env.DEV ? 'development' : 'production') as 'development' | 'production',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
};

/**
 * APIのフルURLを取得
 */
export const getApiUrl = (): string => {
  return `${env.apiUrl}${env.apiEndpoint}`;
};

/**
 * 画像のフルURLを取得（OGP用）
 */
export const getFullImageUrl = (path: string): string => {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${env.siteUrl}${path}`;
};


