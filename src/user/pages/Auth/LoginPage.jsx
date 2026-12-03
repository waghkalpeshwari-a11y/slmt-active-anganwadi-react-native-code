import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LogIn, Eye, EyeOff, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export default function LoginPage() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleLoginSubmit = async (emailToUse, passwordToUse) => {
    setIsLoading(true);
    setApiError(null);
    setFieldErrors({});

    const email = emailToUse || formData.email;
    const password = passwordToUse || formData.password;

    if (!email.trim()) {
      setFieldErrors({ email: 'ईमेल पत्ता आवश्यक आहे' });
      setIsLoading(false);
      return;
    }
    if (!password) {
      setFieldErrors({ password: 'पासवर्ड आवश्यक आहे' });
      setIsLoading(false);
      return;
    }

    try {
      await loginUser(email, password);
      setSuccessMessage('लॉगिन यशस्वी झाले! मुख्यपृष्ठावर जात आहे...');
      setTimeout(() => {
        navigate(`/${lang}`);
      }, 1000);
    } catch (err) {
      setApiError(err.message || 'लॉगिन अयशस्वी झाले.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoAccount = () => {
    setFormData({
      email: 'anita.patil@test.com',
      password: 'Pass1234',
      rememberMe: true,
    });
    handleLoginSubmit('anita.patil@test.com', 'Pass1234');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="auth-title">{t('auth.loginTitle')}</h1>
          <p className="auth-subtitle">{t('auth.loginSubtitle')}</p>
        </header>

        {/* 1-Click Demo Testing Button */}
        <div style={{ marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={fillDemoAccount}
            className="btn btn-secondary btn-block"
            style={{
              background: '#fff7ed',
              borderColor: '#fdba74',
              color: '#c2410c',
              fontSize: '0.875rem',
            }}
          >
            <Sparkles size={16} />
            <span>१-क्लिक चाचणी लॉगिन (Demo Test Login)</span>
          </button>
        </div>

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

        <form onSubmit={(e) => { e.preventDefault(); handleLoginSubmit(); }} noValidate>
          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="login-email" className="form-label">
              <span>{t('auth.email')}</span>
              <span className="required-asterisk" aria-hidden="true">*</span>
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
              placeholder={t('auth.emailPlaceholder')}
              value={formData.email}
              onChange={handleChange}
              autoComplete="username"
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

          {/* Password */}
          <div className="form-group">
            <label htmlFor="login-password" className="form-label">
              <span>{t('auth.password')}</span>
              <span className="required-asterisk" aria-hidden="true">*</span>
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                placeholder={t('auth.passwordPlaceholder')}
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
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

          {/* Remember me & Forgot Password */}
          <div className="form-checkbox-group">
            <label className="checkbox-label" htmlFor="remember-me">
              <input
                id="remember-me"
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <span>{t('auth.rememberMe')}</span>
            </label>
            <Link to={`/${lang}/forgot-password`} className="link-primary">
              {t('auth.forgotPassword')}
            </Link>
          </div>

          {/* Submit button with double-submit guard */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isLoading}
          >
            <LogIn size={18} aria-hidden="true" />
            <span>{isLoading ? t('auth.submitting') : t('auth.loginButton')}</span>
          </button>
        </form>

        <footer className="auth-footer">
          <span>{t('auth.dontHaveAccount')} </span>
          <Link to={`/${lang}/register`} className="link-primary">
            {t('auth.registerButton')}
          </Link>
        </footer>
      </div>
    </div>
  );
}
