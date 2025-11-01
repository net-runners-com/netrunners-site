import { ReactNode } from 'react';

/**
 * ボタンバリアント
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

/**
 * ボタンサイズ
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * モーダル型
 */
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

/**
 * カード型
 */
export interface CardProps {
  className?: string;
  children: ReactNode;
  hover?: boolean;
}





