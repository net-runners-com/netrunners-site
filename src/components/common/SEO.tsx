import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { env, getFullImageUrl } from '../../config/env';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
}

/**
 * SEOメタタグを動的に設定するコンポーネント
 */
export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  path = ''
}) => {
  const { i18n } = useTranslation();
  
  useEffect(() => {
    const pageTitle = title || env.siteTitle;
    const pageDescription = description || env.siteDescription;
    const pageImage = image ? getFullImageUrl(image) : getFullImageUrl(env.ogImage);
    const pageUrl = `${env.siteUrl}${path}`;
    const currentLang = i18n.language;
    
    // タイトル設定
    document.title = pageTitle;
    
    // メタタグ更新関数
    const updateMetaTag = (selector: string, content: string) => {
      let element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        const [attr, value] = selector.includes('property=') 
          ? ['property', selector.match(/property="([^"]+)"/)?.[1] || '']
          : ['name', selector.match(/name="([^"]+)"/)?.[1] || ''];
        element.setAttribute(attr, value);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    };
    
    // 基本メタタグ
    updateMetaTag('meta[name="description"]', pageDescription);
    updateMetaTag('meta[name="language"]', currentLang === 'ja' ? 'Japanese' : 'English');
    
    // Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (canonicalLink) {
      canonicalLink.href = pageUrl;
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      canonicalLink.href = pageUrl;
      document.head.appendChild(canonicalLink);
    }
    
    // OGP (Open Graph Protocol)
    updateMetaTag('meta[property="og:url"]', pageUrl);
    updateMetaTag('meta[property="og:title"]', pageTitle);
    updateMetaTag('meta[property="og:description"]', pageDescription);
    updateMetaTag('meta[property="og:image"]', pageImage);
    updateMetaTag('meta[property="og:site_name"]', env.siteName);
    updateMetaTag('meta[property="og:locale"]', currentLang === 'ja' ? 'ja_JP' : 'en_US');
    
    // Twitter Card
    updateMetaTag('meta[name="twitter:title"]', pageTitle);
    updateMetaTag('meta[name="twitter:description"]', pageDescription);
    updateMetaTag('meta[name="twitter:image"]', pageImage);
    updateMetaTag('meta[name="twitter:site"]', env.twitterHandle);
    updateMetaTag('meta[name="twitter:creator"]', env.twitterHandle);
    
    // HTML lang属性
    document.documentElement.lang = currentLang;
  }, [title, description, image, path, i18n.language]);
  
  return null; // このコンポーネントは何もレンダリングしない
};

