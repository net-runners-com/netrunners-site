/**
 * サービス型
 */
export interface Service {
  /** サービスID（一意、必須） */
  id: string;
  
  /** アイコン名（Lucide React、必須） */
  icon: string;
  
  /** 特徴数（配列の長さ） */
  featuresCount: number;
  
  /** 関連技術数（配列の長さ） */
  technologiesCount: number;
}



