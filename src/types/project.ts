/**
 * プロジェクトカテゴリ
 */
export enum ProjectCategory {
  WEB_APP = 'web',
  MOBILE_APP = 'mobile',
  SOFTWARE = 'software',
  CONSULTING = 'consulting',
  OTHER = 'other',
}

/**
 * プロジェクトステータス
 */
export enum ProjectStatus {
  COMPLETED = 'completed',
  IN_PROGRESS = 'inProgress',
  MAINTENANCE = 'maintenance',
}

/**
 * プロジェクト型
 */
export interface Project {
  /** プロジェクトID（一意、必須） */
  id: string;
  
  /** カテゴリ（必須） */
  category: ProjectCategory;
  
  /** スクリーンショット画像URL（配列、必須） */
  images: string[];
  
  /** サムネイル画像URL（必須） */
  thumbnail: string;
  
  /** プロジェクトURL（任意） */
  url?: string;
  
  /** GitHubリポジトリURL（任意） */
  githubUrl?: string;
  
  /** 使用技術数（配列の長さ） */
  technologiesCount: number;
  
  /** ハイライト数（配列の長さ） */
  highlightsCount: number;
  
  /** ステータス（必須） */
  status: ProjectStatus;
  
  /** 作成日（必須） */
  createdAt: Date;
}



