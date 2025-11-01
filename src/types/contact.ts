/**
 * お問い合わせ種別
 */
export enum InquiryType {
  PROJECT = 'プロジェクト依頼',
  CONSULTING = 'コンサルティング',
  COLLABORATION = '協業提案',
  OTHER = 'その他',
}

/**
 * お問い合わせフォーム型
 */
export interface ContactForm {
  /** お名前（必須） */
  name: string;
  
  /** メールアドレス（必須） */
  email: string;
  
  /** 会社名（任意） */
  company?: string;
  
  /** 電話番号（任意） */
  phone?: string;
  
  /** お問い合わせ種別（必須） */
  inquiryType: InquiryType;
  
  /** 希望納期（任意） */
  timeline?: string;
  
  /** お問い合わせ内容（必須） */
  message: string;
}

/**
 * フォームバリデーションエラー型
 */
export interface ContactFormErrors {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  inquiryType?: string;
  message?: string;
}





