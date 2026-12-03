import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { UserPlus, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export default function RegisterPage() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();
  const navigate = useNavigate();
  const { registerUser } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    preferredLanguage: lang,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiError(null);
    setFieldErrors({});

    // Basic required check
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'पूर्ण नाव आवश्यक आहे';
    if (!formData.email.trim()) errors.email = 'ईमेल पत्ता आवश्यक आहे';
    if (!formData.password || formData.password.length < 6) errors.password = 'पासवर्ड किमान ६ अक्षरे असावा';

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setIsLoading(false);
      return;
    }

    try {
      await registerUser(formData);
      setSuccessMessage('खाते यशस्वीरीत्या Supabase डेटाबेसमध्ये तयार झाले! आता लॉगिन करा...');
      setTimeout(() => {
        navigate(`/${lang}/login`);
      }, 1200);
    } catch (err) {
      setApiError(err.message || 'नोंदणी अयशस्वी झाली.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '520px' }}>
        <header className="auth-header">
          <h1 className="auth-title">{t('auth.registerTitle')}</h1>
          <p className="auth-subtitle">{t('auth.registerSubtitle')}</p>
        </header>

        {apiError && (
          <div className="alert alert-error" role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{apiError}</span>
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success" role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="reg-fullname" className="form-label">
              <span>{t('auth.fullName')}</span>
              <span className="required-asterisk" aria-hidden="true">*</span>
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              className={`form-control ${fieldErrors.fullName ? 'is-invalid' : ''}`}
              placeholder={t('auth.fullNamePlaceholder')}
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
              autoCapitalize="words"
              enterKeyHint="next"
              required
              aria-invalid={!!fieldErrors.fullName}
              aria-describedby={fieldErrors.fullName ? 'fullname-error' : undefined}
            />
            {fieldErrors.fullName && (
              <span id="fullname-error" className="field-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{fieldErrors.fullName}</span>
              </span>
            )}
          </div>

          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="reg-email" className="form-label">
              <span>{t('auth.email')}</span>
              <span className="required-asterisk" aria-hidden="true">*</span>
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
              placeholder={t('auth.emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              enterKeyHint="next"
              required
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            />
            {fieldErrors.email && (
              <span id="email-error" className="field-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{fieldErrors.email}</span>
              </span>
            )}
          </div>

          {/* Phone Number */}
          <div className="form-group">
            <label htmlFor="reg-phone" className="form-label">
              <span>{t('auth.phone')}</span>
            </label>
            <input
              id="reg-phone"
              name="phone"
              type="tel"
              maxLength={15}
              className={`form-control ${fieldErrors.phone ? 'is-invalid' : ''}`}
              placeholder={t('auth.phonePlaceholder')}
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              inputMode="numeric"
              enterKeyHint="next"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="reg-password" className="form-label">
              <span>{t('auth.password')}</span>
              <span className="required-asterisk" aria-hidden="true">*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="reg-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                placeholder={t('auth.passwordPlaceholder')}
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                enterKeyHint="done"
                required
                style={{ paddingRight: '2.75rem' }}
                aria-invalid={!!fieldErrors.password}
                aria-describedby={fieldErrors.password ? 'password-error' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-light)',
                  padding: '0.25rem',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {fieldErrors.password && (
              <span id="password-error" className="field-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{fieldErrors.password}</span>
              </span>
            )}
          </div>

          {/* Submit button with double-submit guard */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isLoading}
            style={{ marginTop: '0.75rem' }}
          >
            <UserPlus size={18} aria-hidden="true" />
            <span>{isLoading ? t('auth.submitting') : t('auth.registerButton')}</span>
          </button>
        </form>

        <footer className="auth-footer">
          <span>{t('auth.alreadyHaveAccount')} </span>
          <Link to={`/${lang}/login`} className="link-primary">
            {t('auth.loginButton')}
          </Link>
        </footer>
      </div>
    </div>
  );
}
