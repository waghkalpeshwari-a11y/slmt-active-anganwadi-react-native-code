import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home,
  ChevronDown,
  PlayCircle,
  FileText,
  Megaphone,
  Globe,
  User,
  UserPlus,
  LogOut,
  Menu,
  X,
  Briefcase,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logoAvatar from '../../assets/logo-avatar.jpg';

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'mr', label: 'मराठी', short: 'MR' },
  { code: 'hi', label: 'हिंदी', short: 'HI' },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { lang = 'mr' } = useParams();
  const location = useLocation();
  const { currentUser, logoutUser } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [jobsDropdownOpen, setJobsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isHomeActive =
    location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
  const isJobsActive = location.pathname.includes('/jobs');
  const isVideosActive = location.pathname.includes('/videos');

  useEffect(() => {
    setMobileMenuOpen(false);
    setJobsDropdownOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setJobsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    const currentPathWithoutLang = location.pathname.replace(/^\/(mr|en|hi)/, '');
    navigate(`/${newLang}${currentPathWithoutLang || ''}${location.hash || ''}`);
  };

  const handleLogout = () => {
    logoutUser();
    navigate(`/${lang}/login`);
  };

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isHomeActive) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/${lang}#${sectionId}`);
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <header className="aa-header" role="banner">
      <div className="aa-container aa-header-inner">
        {/* Brand Logo */}
        <Link
          to={`/${lang}`}
          className="aa-logo-link"
          aria-label={`${t('appName')} Home`}
        >
          <span className="aa-logo-avatar-ring">
            <img
              src={logoAvatar}
              alt={t('appName')}
              className="aa-logo-avatar"
            />
          </span>
          <span className="aa-logo-text">
            <span className="aa-logo-title">{t('appName')}</span>
            <span className="aa-logo-subtitle">{t('brandSubtitle')}</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="aa-nav" aria-label="Primary Navigation">
          <Link
            to={`/${lang}`}
            className={`aa-nav-link ${isHomeActive ? 'is-active' : ''}`}
          >
            <Home size={16} aria-hidden="true" />
            <span>{t('nav.home')}</span>
          </Link>

          {/* Jobs Dropdown */}
          <div className="aa-nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`aa-nav-link aa-nav-dropdown-trigger ${
                isJobsActive ? 'is-active' : ''
              }`}
              onClick={() => setJobsDropdownOpen((prev) => !prev)}
              aria-expanded={jobsDropdownOpen}
              aria-haspopup="menu"
            >
              <span>{t('nav.jobs')}</span>
              <ChevronDown
                size={15}
                className={`aa-chevron ${jobsDropdownOpen ? 'is-open' : ''}`}
                aria-hidden="true"
              />
            </button>

            {jobsDropdownOpen && (
              <div className="aa-dropdown-menu" role="menu">
                <Link
                  to={`/${lang}/jobs`}
                  className="aa-dropdown-item"
                  role="menuitem"
                >
                  <Briefcase size={15} aria-hidden="true" />
                  <span>{t('nav.allJobs')}</span>
                </Link>
                <Link
                  to={`/${lang}/jobs?role=worker`}
                  className="aa-dropdown-item"
                  role="menuitem"
                >
                  <span>{t('nav.workerJobs')}</span>
                </Link>
                <Link
                  to={`/${lang}/jobs?role=helper`}
                  className="aa-dropdown-item"
                  role="menuitem"
                >
                  <span>{t('nav.helperJobs')}</span>
                </Link>
                <Link
                  to={`/${lang}/jobs?role=supervisor`}
                  className="aa-dropdown-item"
                  role="menuitem"
                >
                  <span>{t('nav.supervisorJobs')}</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            to={`/${lang}/videos`}
            className={`aa-nav-link ${isVideosActive ? 'is-active' : ''}`}
          >
            <PlayCircle size={16} aria-hidden="true" />
            <span>{t('nav.videos')}</span>
          </Link>

          <a
            href={`/${lang}#circulars`}
            onClick={(e) => handleSectionLink(e, 'circulars')}
            className="aa-nav-link"
          >
            <FileText size={16} aria-hidden="true" />
            <span>{t('nav.circulars')}</span>
          </a>

          <a
            href={`/${lang}#announcements`}
            onClick={(e) => handleSectionLink(e, 'announcements')}
            className="aa-nav-link"
          >
            <Megaphone size={16} aria-hidden="true" />
            <span>{t('nav.announcements')}</span>
          </a>
        </nav>

        {/* Right Header Actions */}
        <div className="aa-header-actions">
          {/* Language Selector */}
          <label className="aa-lang-pill" htmlFor="aa-language-select">
            <Globe size={15} className="aa-lang-icon" aria-hidden="true" />
            <select
              id="aa-language-select"
              value={lang}
              onChange={handleLanguageChange}
              aria-label="Select language"
              className="aa-lang-select"
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="aa-lang-chevron" aria-hidden="true" />
          </label>

          {/* Auth Controls */}
          {currentUser ? (
            <div className="aa-auth-group">
              <span className="aa-user-pill">
                <User size={15} aria-hidden="true" />
                <span className="aa-user-name">{currentUser.fullName}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="aa-btn-outline-pill aa-logout-btn"
                title={t('nav.logout')}
              >
                <LogOut size={15} aria-hidden="true" />
                <span>{t('nav.logout')}</span>
              </button>
            </div>
          ) : (
            <div className="aa-auth-group">
              <Link to={`/${lang}/login`} className="aa-btn-login-pill">
                <User size={15} aria-hidden="true" />
                <span>{t('nav.login')}</span>
              </Link>
              <Link to={`/${lang}/register`} className="aa-btn-register-pill">
                <UserPlus size={15} aria-hidden="true" />
                <span>{t('nav.register')}</span>
              </Link>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="aa-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="aa-mobile-drawer" role="region" aria-label="Mobile Navigation">
          <div className="aa-container aa-mobile-drawer-inner">
            <Link
              to={`/${lang}`}
              className={`aa-mobile-link ${isHomeActive ? 'is-active' : ''}`}
            >
              <Home size={18} aria-hidden="true" />
              <span>{t('nav.home')}</span>
            </Link>
            <Link
              to={`/${lang}/jobs`}
              className={`aa-mobile-link ${isJobsActive ? 'is-active' : ''}`}
            >
              <Briefcase size={18} aria-hidden="true" />
              <span>{t('nav.jobs')}</span>
            </Link>
            <Link
              to={`/${lang}/videos`}
              className={`aa-mobile-link ${isVideosActive ? 'is-active' : ''}`}
            >
              <PlayCircle size={18} aria-hidden="true" />
              <span>{t('nav.videos')}</span>
            </Link>
            <a
              href={`/${lang}#circulars`}
              onClick={(e) => handleSectionLink(e, 'circulars')}
              className="aa-mobile-link"
            >
              <FileText size={18} aria-hidden="true" />
              <span>{t('nav.circulars')}</span>
            </a>
            <a
              href={`/${lang}#announcements`}
              onClick={(e) => handleSectionLink(e, 'announcements')}
              className="aa-mobile-link"
            >
              <Megaphone size={18} aria-hidden="true" />
              <span>{t('nav.announcements')}</span>
            </a>

            <div className="aa-mobile-divider" />

            <div className="aa-mobile-lang-row">
              <Globe size={16} aria-hidden="true" />
              <select
                value={lang}
                onChange={handleLanguageChange}
                aria-label="Select language"
                className="aa-mobile-lang-select"
              >
                {LANGUAGES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label} ({item.short})
                  </option>
                ))}
              </select>
            </div>

            {currentUser ? (
              <div className="aa-mobile-auth">
                <div className="aa-user-pill">
                  <User size={15} aria-hidden="true" />
                  <span>{currentUser.fullName}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="aa-btn-outline-pill"
                >
                  <LogOut size={15} aria-hidden="true" />
                  <span>{t('nav.logout')}</span>
                </button>
              </div>
            ) : (
              <div className="aa-mobile-auth">
                <Link to={`/${lang}/login`} className="aa-btn-login-pill">
                  <User size={15} aria-hidden="true" />
                  <span>{t('nav.login')}</span>
                </Link>
                <Link to={`/${lang}/register`} className="aa-btn-register-pill">
                  <UserPlus size={15} aria-hidden="true" />
                  <span>{t('nav.register')}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
