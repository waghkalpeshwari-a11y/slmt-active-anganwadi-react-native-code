import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Users,
  PlayCircle,
  ThumbsUp,
  Star,
  Compass,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import FooterCard from './FooterCard';
import logoAvatar from '../../assets/logo-avatar.jpg';

/* Crisp Social Brand SVG Icons */
const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V5a21.4 21.4 0 0 0-2.34-.12c-2.31 0-3.9 1.41-3.9 4v2.12H7.75v3h2.61v8h3.14Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.54l-5.12-6.7L5.22 22H1.96l7.6-8.69L1.5 2h6.7l4.63 6.12L18.244 2Zm-1.14 18h1.8L7.22 3.9H5.29L17.104 20Z" />
  </svg>
);

export default function Footer() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();

  const quickLinks = [
    { label: t('nav.home'), to: `/${lang}` },
    { label: t('nav.jobs'), to: `/${lang}/jobs` },
    { label: t('nav.videos'), to: `/${lang}/videos` },
    { label: t('nav.circulars'), href: `/${lang}#circulars` },
  ];

  const supportLinks = [
    { label: t('footer.aboutUs'), href: '#about' },
    { label: t('footer.contactUs'), href: '#contact' },
    { label: t('footer.privacyPolicy'), href: '#privacy' },
    { label: t('footer.terms'), href: '#terms' },
    { label: t('footer.helpCenter'), href: '#help' },
  ];

  const youtubeStats = [
    { icon: Users, value: '2M+', label: t('footer.ytSubscribers') },
    { icon: PlayCircle, value: '500K+', label: t('footer.ytVideos') },
    { icon: ThumbsUp, value: '25M+', label: t('footer.ytViews') },
    { icon: Star, value: '100%', label: t('footer.ytTrusted') },
  ];

  return (
    <footer className="aa-footer" role="contentinfo">
      {/* Organic Top Wave */}
      <div className="aa-footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 76" preserveAspectRatio="none">
          <path
            d="M0,38 C240,78 480,4 760,36 C1040,68 1240,10 1440,34 L1440,76 L0,76 Z"
            fill="#0d7a43"
          />
          <path
            d="M0,52 C280,14 540,76 880,42 C1160,14 1320,54 1440,42 L1440,76 L0,76 Z"
            fill="#0a6d3c"
          />
        </svg>
      </div>

      <div className="aa-footer-surface">
        {/* Decorative Subtle Leaf Silhouettes */}
        <svg
          className="aa-footer-leaf aa-footer-leaf--left"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M60 110 C60 70 30 40 10 20 C45 25 65 45 72 80"
            fill="rgba(255,255,255,0.08)"
          />
          <path
            d="M62 96 C78 65 95 45 112 32 C100 62 85 84 62 96 Z"
            fill="rgba(255,255,255,0.06)"
          />
        </svg>
        <svg
          className="aa-footer-leaf aa-footer-leaf--right"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M15 95 C45 70 72 40 105 15 C95 55 70 85 35 102 Z"
            fill="rgba(255,255,255,0.08)"
          />
          <circle cx="96" cy="82" r="4" fill="rgba(255,255,255,0.12)" />
        </svg>

        <div className="aa-container aa-footer-content">
          {/* Top Grid: Brand + Reusable FooterCard Components */}
          <div className="aa-footer-grid">
            {/* Brand & Mission Column */}
            <div className="aa-footer-brand">
              <div className="aa-footer-brand-row">
                <span className="aa-footer-logo-ring">
                  <img src={logoAvatar} alt={t('appName')} className="aa-footer-logo-img" />
                </span>
                <div>
                  <h2 className="aa-footer-brand-title">{t('appName')}</h2>
                  <p className="aa-footer-tagline">{t('footer.tagline')}</p>
                </div>
              </div>

              <p className="aa-footer-mission">{t('footer.about')}</p>

              <p className="aa-footer-copyright">{t('footer.copyright')}</p>
            </div>

            {/* Reusable FooterCard 1: Quick Links */}
            <FooterCard
              icon={<Compass size={16} />}
              title={t('footer.quickLinks')}
              description={t('footer.quickLinksDesc')}
              links={quickLinks}
              variant="glass"
            />

            {/* Reusable FooterCard 2: Support & Legal */}
            <FooterCard
              icon={<ShieldCheck size={16} />}
              title={t('footer.supportTitle')}
              description={t('footer.supportDesc')}
              links={supportLinks}
              variant="glass"
            />

            {/* Reusable FooterCard 3: Follow Us / Social */}
            <FooterCard
              icon={<Share2 size={16} />}
              title={t('footer.followUs')}
              description={t('footer.disclaimer')}
              variant="glass"
            >
              <div className="aa-social-row">
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aa-social-circle"
                  aria-label="YouTube"
                >
                  <YouTubeIcon />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aa-social-circle"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aa-social-circle"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aa-social-circle"
                  aria-label="X (Twitter)"
                >
                  <XIcon />
                </a>
              </div>
            </FooterCard>
          </div>

          {/* Bottom White Highlight Banner using Reusable FooterCard */}
          <FooterCard variant="highlight" className="aa-yt-banner-card">
            <div className="aa-yt-banner">
              <div className="aa-yt-left">
                <span className="aa-yt-badge" aria-hidden="true">
                  <YouTubeIcon />
                </span>
                <div>
                  <h3 className="aa-yt-title">{t('footer.youtubeTitle')}</h3>
                  <p className="aa-yt-desc">{t('footer.youtubeDesc')}</p>
                </div>
              </div>

              <div className="aa-yt-divider" aria-hidden="true" />

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="aa-yt-subscribe-btn"
              >
                <span>{t('footer.subscribeBtn')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <div className="aa-yt-divider" aria-hidden="true" />

              <div className="aa-yt-stats">
                {youtubeStats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="aa-yt-stat-item">
                      <div className="aa-yt-stat-top">
                        <Icon size={16} className="aa-yt-stat-icon" aria-hidden="true" />
                        <span className="aa-yt-stat-value">{stat.value}</span>
                      </div>
                      <span className="aa-yt-stat-label">{stat.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </FooterCard>
        </div>
      </div>
    </footer>
  );
}
