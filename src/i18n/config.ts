import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ja from './locales/ja.json';
import en from './locales/en.json';

const resources = {
  ja: {
    translation: ja
  },
  en: {
    translation: en
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'ja', // デフォルト言語
    fallbackLng: 'ja',
    interpolation: {
      escapeValue: false
    }
  });

// 言語変更時にlocalStorageに保存
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('language', lng);
});

export default i18n;

