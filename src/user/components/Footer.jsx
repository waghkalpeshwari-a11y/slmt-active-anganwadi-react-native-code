import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Briefcase, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div className="logo-badge" style={{ width: '2rem', height: '2rem', fontSize: '0.9rem' }}>
                <Briefcase size={16} />
              </div>
              <h2 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700 }}>
                {t('appName')}
              </h2>
            </div>
            <p style={{ maxWidth: '380px', lineHeight: 1.6, fontSize: '0.9rem' }}>
              {t('footer.about')}
            </p>
          </div>

          <div>
            <h3 className="footer-title">{t('footer.quickLinks')}</h3>
            <ul className="footer-links">
              <li><Link to={`/${lang}`}>{t('nav.home')}</Link></li>
              <li><Link to={`/${lang}/jobs`}>{t('nav.jobs')}</Link></li>
              <li><Link to={`/${lang}/videos`}>{t('nav.videos')}</Link></li>
              <li><Link to={`/${lang}/login`}>{t('nav.login')}</Link></li>
              <li><Link to={`/${lang}/register`}>{t('nav.register')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">सुरक्षा आणि गोपनीयता</h3>
            <ul className="footer-links">
              <li><Link to={`/${lang}/privacy`}>{t('footer.privacyPolicy')}</Link></li>
              <li><a href="#disclaimer">नियम व अटी</a></li>
              <li><a href="#help">मदत केंद्र</a></li>
            </ul>
            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} />
              <span>सुरक्षित सत्र (HTTP-Only)</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ marginBottom: '0.35rem' }}>{t('footer.disclaimer')}</p>
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}

