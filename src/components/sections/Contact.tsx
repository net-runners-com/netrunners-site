import React, { useState, useEffect } from 'react';
import { Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { profile } from '../../data/profile';
import { ContactForm as ContactFormType, ContactFormErrors, InquiryType } from '../../types/contact';
import { getApiUrl } from '../../config/env';

export const Contact: React.FC = () => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState<ContactFormType>({
    name: '',
    email: '',
    company: '',
    phone: '',
    inquiryType: InquiryType.PROJECT,
    timeline: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [rateLimitRemaining, setRateLimitRemaining] = useState(0);
  
  // レート制限チェック（60秒間隔）
  const RATE_LIMIT_SECONDS = 60;
  
  const checkRateLimit = (): boolean => {
    const lastSubmitTime = localStorage.getItem('last_submit_time');
    if (lastSubmitTime) {
      const timePassed = (Date.now() - parseInt(lastSubmitTime)) / 1000;
      if (timePassed < RATE_LIMIT_SECONDS) {
        const remaining = Math.ceil(RATE_LIMIT_SECONDS - timePassed);
        setRateLimitRemaining(remaining);
        return false;
      }
    }
    return true;
  };
  
  // レート制限カウントダウン
  useEffect(() => {
    if (rateLimitRemaining > 0) {
      const timer = setTimeout(() => {
        setRateLimitRemaining(rateLimitRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [rateLimitRemaining]);
  
  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem('contact_form_draft');
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setFormData(parsed);
      } catch (e) {
        // Draft parse failed, ignore
      }
    }
    
    // 初回レート制限チェック
    checkRateLimit();
  }, []);
  
  // Auto-save draft
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('contact_form_draft', JSON.stringify(formData));
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [formData]);
  
  const validateForm = (): boolean => {
    const newErrors: ContactFormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('contact.form.validation.nameRequired');
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('contact.form.validation.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('contact.form.validation.emailInvalid');
    }
    
    if (!formData.phone || !formData.phone.trim()) {
      newErrors.phone = t('contact.form.validation.phoneRequired');
    } else if (!/^[0-9]+$/.test(formData.phone)) {
      newErrors.phone = t('contact.form.validation.phoneInvalid');
    } else if (formData.phone.length < 10 || formData.phone.length > 11) {
      newErrors.phone = t('contact.form.validation.phoneLength');
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t('contact.form.validation.messageRequired');
    } else if (formData.message.length < 10) {
      newErrors.message = t('contact.form.validation.messageMinLength');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // レート制限チェック
    if (!checkRateLimit()) {
      alert(t('contact.form.rateLimitError', { seconds: rateLimitRemaining }));
      return;
    }
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // APIサーバーにリクエスト送信
      const apiUrl = getApiUrl();
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // レスポンスのステータスチェック
      if (!response.ok) {
        // JSONパースを試みる
        let errorMessage = 'メール送信に失敗しました';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // JSONパースに失敗した場合（404など）
          if (response.status === 404) {
            errorMessage = 'APIサーバーに接続できません。サーバーが起動しているか確認してください。';
          } else {
            errorMessage = `サーバーエラー (${response.status})`;
          }
        }
        throw new Error(errorMessage);
      }

      await response.json();
      
      // Success - 送信時刻を記録
      localStorage.setItem('last_submit_time', Date.now().toString());
      setRateLimitRemaining(RATE_LIMIT_SECONDS);
      
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        inquiryType: InquiryType.PROJECT,
        timeline: '',
        message: '',
      });
      localStorage.removeItem('contact_form_draft');
      
      // Hide success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      alert(error instanceof Error ? error.message : '送信に失敗しました。もう一度お試しください。');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleChange = (
    field: keyof ContactFormType,
    value: string
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field as keyof ContactFormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };
  
  return (
    <section id="contact" className="py-20 md:py-32 bg-bg-light-secondary dark:bg-bg-dark-secondary" aria-label="Contact section">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t('contact.subtitle')}>
          {t('contact.title')}
        </SectionTitle>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-neon-green/10 rounded-lg">
                  <Mail className="text-neon-green" size={24} />
                </div>
              <div>
                <h3 className="font-semibold text-text-light dark:text-white mb-2">{t('contact.email')}</h3>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </Card>
          
          <Card>
            <h3 className="font-semibold text-text-light dark:text-white mb-4">{t('contact.availability')}</h3>
            <p className="text-text-light-secondary dark:text-gray-400 text-sm">
              {t('contact.weekdays')}
              <br />
              {t('contact.holidays')}
            </p>
            <p className="text-text-light-secondary dark:text-gray-500 text-xs mt-4">
              {t('contact.responseTime')}
            </p>
          </Card>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-2xl font-bold text-text-light dark:text-white mb-6">
                {t('contact.form.title')}
              </h3>
              
              {isSuccess && (
                <div className="mb-6 p-4 bg-neon-green/10 border border-neon-green/30 rounded-lg">
                  <p className="text-neon-green font-semibold">
                    {t('contact.form.success')}
                    <br />
                    <span className="text-sm font-normal">
                      {t('contact.form.successMessage')}
                    </span>
                  </p>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      {t('contact.form.name')} <span className="text-red-400">{t('contact.form.required')}</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="input-field"
                      placeholder={t('contact.form.namePlaceholder')}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      {t('contact.form.email')} <span className="text-red-400">{t('contact.form.required')}</span>
                    </label>
                    <input
                      type="text"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="input-field"
                      placeholder={t('contact.form.emailPlaceholder')}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  
                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      {t('contact.form.company')}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      className="input-field"
                      placeholder={t('contact.form.companyPlaceholder')}
                    />
                  </div>
                  
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      {t('contact.form.phone')} <span className="text-red-400">{t('contact.form.required')}</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="input-field"
                      placeholder={t('contact.form.phonePlaceholder')}
                      maxLength={11}
                    />
                    <p className="text-text-light-secondary dark:text-gray-500 text-xs mt-1">
                      {t('contact.form.phoneHelp')}
                    </p>
                    {errors.phone && (
                      <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>
                  
                  {/* Inquiry Type */}
                  <div>
                    <label htmlFor="inquiry-type" className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                      {t('contact.form.inquiryType')} <span className="text-red-400">{t('contact.form.required')}</span>
                    </label>
                    <select
                      id="inquiry-type"
                      value={formData.inquiryType}
                      onChange={(e) => handleChange('inquiryType', e.target.value)}
                      className="select-field"
                      aria-label={t('contact.form.inquiryType')}
                    >
                      <option value={InquiryType.PROJECT}>{t('contact.form.inquiryTypes.project')}</option>
                      <option value={InquiryType.CONSULTING}>{t('contact.form.inquiryTypes.consulting')}</option>
                      <option value={InquiryType.COLLABORATION}>{t('contact.form.inquiryTypes.collaboration')}</option>
                      <option value={InquiryType.OTHER}>{t('contact.form.inquiryTypes.other')}</option>
                    </select>
                  </div>
                </div>
                
                {/* Timeline */}
                <div>
                  <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                    {t('contact.form.timeline')}
                  </label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => handleChange('timeline', e.target.value)}
                    className="input-field"
                    placeholder={t('contact.form.timelinePlaceholder')}
                  />
                </div>
                
                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-text-light dark:text-gray-300 mb-2">
                    {t('contact.form.message')} <span className="text-red-400">{t('contact.form.required')}</span>
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className="textarea-field"
                    rows={6}
                    placeholder={t('contact.form.messagePlaceholder')}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                  )}
                </div>
                
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting || rateLimitRemaining > 0}
                  className="w-full md:w-auto"
                >
                  {isSubmitting ? (
                    t('contact.form.submitting')
                  ) : rateLimitRemaining > 0 ? (
                    `${t('contact.form.waitMessage')} (${rateLimitRemaining}秒)`
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      {t('contact.form.submit')}
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

