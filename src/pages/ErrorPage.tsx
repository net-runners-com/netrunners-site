import React from 'react';
import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, AlertCircle } from 'lucide-react';

interface ErrorInfo {
  code: number;
  title: string;
  message: string;
  details?: string;
}

export const ErrorPage: React.FC = () => {
  const { t } = useTranslation();
  const error = useRouteError();
  
  let errorInfo: ErrorInfo;
  
  if (isRouteErrorResponse(error)) {
    const statusCode = error.status.toString();
    const hasTranslation = ['400', '401', '403', '404', '500', '502', '503'].includes(statusCode);
    
    errorInfo = {
      code: error.status,
      title: hasTranslation ? t(`error.${statusCode}.title`) : t('error.default.title'),
      message: hasTranslation ? t(`error.${statusCode}.message`) : (error.statusText || t('error.default.message')),
      details: error.data?.message,
    };
  } else if (error instanceof Error) {
    errorInfo = {
      code: 500,
      title: t('error.500.title'),
      message: t('error.500.message'),
      details: error.message,
    };
  } else {
    errorInfo = {
      code: 404,
      title: t('error.404.title'),
      message: t('error.404.message'),
    };
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-dark-primary via-bg-dark to-bg-dark-secondary flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center animate-fade-in">
        {/* Error Code */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-neon-green/10 border-2 border-neon-green/30 mb-6">
            <AlertCircle className="text-neon-green" size={48} />
          </div>
          <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-neon-green to-accent-blue bg-clip-text text-transparent mb-4">
            {errorInfo.code}
          </h1>
        </div>
        
        {/* Error Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {errorInfo.title}
        </h2>
        
        <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl mx-auto">
          {errorInfo.message}
        </p>
        
        {errorInfo.details && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg max-w-xl mx-auto">
            <p className="text-sm text-red-400 font-mono break-all">
              {errorInfo.details}
            </p>
          </div>
        )}
        
        {/* Action Button */}
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center px-8 py-4 bg-neon-green text-bg-dark font-semibold rounded-lg hover:bg-neon-green-dark transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-neon-green/30"
          >
            <Home size={20} className="mr-2" />
            {t('error.backToHome')}
          </Link>
        </div>
      </div>
    </div>
  );
};

