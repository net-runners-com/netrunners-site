/**
 * 経歴型
 */
export interface Experience {
  /** ID（翻訳キー用） */
  id: string;
}

/**
 * SNSリンク型
 */
export interface SocialLinks {
  github?: string;
  twitter?: string;
  instagram?: string;
  zenn?: string;
}

/**
 * プロフィール型
 */
export interface Profile {
  /** 名前（必須） */
  name: string;
  
  /** メールアドレス（必須） */
  email: string;
  
  /** SNSリンク（任意） */
  social: SocialLinks;
  
  /** 経歴（配列、必須） */
  experience: Experience[];
}





