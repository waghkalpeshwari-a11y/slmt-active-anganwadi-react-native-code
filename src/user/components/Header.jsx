import React from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, User, LogIn, LogOut, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { lang = 'mr' } = useParams();
  const location = useLocation();
  const { currentUser, logoutUser } = useAuth();

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    const currentPathWithoutLang = location.pathname.replace(/^\/(mr|en|hi)/, '');
    navigate(`/${newLang}${currentPathWithoutLang || ''}`);
  };

  const handleLogout = () => {
    logoutUser();
    navigate(`/${lang}/login`);
  };

  return (
    <header className="header" role="banner">
      <div className="container header-inner">
        <Link to={`/${lang}`} className="logo-link" aria-label="Active Anganwadi Home">
          <div className="logo-badge" aria-hidden="true">
            <Briefcase size={22} />
          </div>
          <div>
            <div className="logo-text-title">{t('appName')}</div>
            <div className="logo-text-sub">{t('tagline')}</div>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <Link
            to={`/${lang}`}
            className={`nav-item ${location.pathname === `/${lang}` ? 'active' : ''}`}
          >
            {t('nav.home')}
          </Link>
          <Link
            to={`/${lang}/jobs`}
            className={`nav-item ${location.pathname.includes('/jobs') ? 'active' : ''}`}
          >
            {t('nav.jobs')}
          </Link>
          <Link
            to={`/${lang}/videos`}
            className={`nav-item ${location.pathname.includes('/videos') ? 'active' : ''}`}
          >
            {t('nav.videos')}
          </Link>
        </nav>

        <div className="header-actions">
          {/* Trilingual Language Selector */}
          <div className="lang-select-wrapper">
            <div className="lang-select-btn">
              <Globe size={16} aria-hidden="true" />
              <select
                id="language-select"
                value={lang}
                onChange={handleLanguageChange}
                aria-label="Select language"
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontWeight: 600,
                  color: 'inherit',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="mr">मराठी (MR)</option>
                <option value="en">English (EN)</option>
                <option value="hi">हिंदी (HI)</option>
              </select>
            </div>
          </div>

          {currentUser ? (
            /* Logged-in State */
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--primary-border)',
                }}
              >
                <User size={16} />
                <span>{currentUser.fullName}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-secondary"
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
                title="Logout"
              >
                <LogOut size={15} />
                <span>{t('nav.logout')}</span>
              </button>
            </div>
          ) : (
            /* Logged-out State */
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Link to={`/${lang}/login`} className="btn btn-secondary" style={{ padding: '0.45rem 0.95rem' }}>
                <LogIn size={16} aria-hidden="true" />
                <span>{t('nav.login')}</span>
              </Link>
              <Link to={`/${lang}/register`} className="btn btn-primary" style={{ padding: '0.45rem 1rem' }}>
                <User size={16} aria-hidden="true" />
                <span>{t('nav.register')}</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
