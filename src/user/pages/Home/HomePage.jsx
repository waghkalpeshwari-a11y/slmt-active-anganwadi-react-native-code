import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  ChevronRight,
  GraduationCap,
  PlayCircle,
  Briefcase,
  Award,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export default function HomePage() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data conforming to backend API schema (Rule 1 & DB schema)
  const categories = [
    {
      id: 1,
      slug: 'anganwadi-worker',
      title: t('categories.worker'),
      count: '४५०+ जागा',
      icon: Users,
    },
    {
      id: 2,
      slug: 'anganwadi-helper',
      title: t('categories.helper'),
      count: '६२०+ जागा',
      icon: Briefcase,
    },
    {
      id: 3,
      slug: 'supervisor',
      title: t('categories.supervisor'),
      count: '११०+ जागा',
      icon: Award,
    },
    {
      id: 4,
      slug: 'cdpo',
      title: t('categories.cdpo'),
      count: '२५+ जागा',
      icon: GraduationCap,
    },
  ];

  const sampleJobs = [
    {
      id: 1,
      title: lang === 'en' ? 'Anganwadi Worker Recruitment 2026' : (lang === 'hi' ? 'आंगनवाड़ी कार्यकर्ता भर्ती 2026' : 'अंगणवाडी सेविका भरती २०२६'),
      organisation: 'एकात्मिक बाल विकास सेवा योजना (ICDS)',
      location: 'पुणे जिल्हा (हवेली / शिरूर)',
      vacancies: 65,
      lastDate: '१५ मार्च २०२६',
      badge: 'नवीन जाहिरात',
      canApply: true,
    },
    {
      id: 2,
      title: lang === 'en' ? 'Anganwadi Helper Recruitment 2026' : (lang === 'hi' ? 'आंगनवाड़ी सहायिका भर्ती 2026' : 'अंगणवाडी मदतनीस भरती २०२६'),
      organisation: 'महिला व बाल विकास विभाग',
      location: 'नाशिक जिल्हा (मालेगाव / निफाड)',
      vacancies: 120,
      lastDate: '२० मार्च २०२६',
      badge: 'तातडीची भरती',
      canApply: true,
    },
    {
      id: 3,
      title: lang === 'en' ? 'Integrated Child Development Supervisor' : (lang === 'hi' ? 'एकीकृत बाल विकास पर्यवेक्षिका' : 'पर्यवेक्षिका (सुपरवायझर) सरळसेवा भरती'),
      organisation: 'महाराष्ट्र शासन महिला व बाल विकास',
      location: 'छत्रपती संभाजीनगर व जालना',
      vacancies: 28,
      lastDate: '२५ मार्च २०२६',
      badge: 'अनुभवी पात्र',
      canApply: true,
    },
  ];

  const sampleVideos = [
    {
      id: 1,
      title: 'अंगणवाडी सेविका ऑनलाइन अर्ज कसा भरावा? (संपूर्ण मार्गदर्शन)',
      duration: '१२:४५',
      views: '१५,०००+ पाहिले',
    },
    {
      id: 2,
      title: 'अंगणवाडी पूर्व प्राथमिक शिक्षण अभ्यासक्रम व खेळ',
      duration: '०८:२०',
      views: '९,२००+ पाहिले',
    },
    {
      id: 3,
      title: 'पोषण ट्रॅकर (Poshan Tracker) ॲप नवीन अपडेट्स व वापर कसा करावा?',
      duration: '१५:१०',
      views: '२२,५००+ पाहिले',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          {currentUser && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                color: '#15803d',
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.9rem',
                marginBottom: '1rem',
              }}
            >
              <CheckCircle size={16} />
              <span>स्वागत आहे, {currentUser.fullName}! आपले सत्र सक्रिय आहे (Logged In).</span>
            </div>
          )}

          <div className="hero-tagline">
            <Award size={16} aria-hidden="true" />
            <span>महाराष्ट्र शासन अंगणवाडी भरती माहिती पोर्टल</span>
          </div>

          <h1 className="hero-title">{t('home.heroTitle')}</h1>
          <p className="hero-subtitle">{t('home.heroSubtitle')}</p>

          <form
            className="search-box"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              alert(`Searching for: ${searchQuery}`);
            }}
          >
            <label htmlFor="home-search" className="sr-only" style={{ display: 'none' }}>
              Search jobs
            </label>
            <input
              id="home-search"
              type="search"
              className="search-input"
              placeholder={t('home.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              enterKeyHint="search"
            />
            <button type="submit" className="btn btn-primary" aria-label="Search">
              <Search size={18} aria-hidden="true" />
              <span>{t('home.searchButton')}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.categoriesTitle')}</h2>
          </div>

          <div className="category-grid">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.id} className="category-card" tabIndex={0} role="button">
                  <div className="category-icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3 className="category-name">{cat.title}</h3>
                  <p className="category-count">{cat.count}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section className="section-padding" style={{ background: '#fff', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.latestJobsTitle')}</h2>
            <Link to={`/${lang}/jobs`} className="link-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span>{t('home.viewAllJobs')}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="jobs-grid">
            {sampleJobs.map((job) => (
              <article key={job.id} className="job-card">
                <div>
                  <span className="job-badge">{job.badge}</span>
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-org">{job.organisation}</p>
                </div>

                <div>
                  <div className="job-meta">
                    <div className="job-meta-item">
                      <MapPin size={16} style={{ color: 'var(--primary)' }} aria-hidden="true" />
                      <span>{job.location}</span>
                    </div>
                    <div className="job-meta-item">
                      <Users size={16} style={{ color: 'var(--primary)' }} aria-hidden="true" />
                      <span>{job.vacancies} {t('home.vacancies')}</span>
                    </div>
                    <div className="job-meta-item">
                      <Calendar size={16} style={{ color: 'var(--primary)' }} aria-hidden="true" />
                      <span>{t('home.lastDate')}: {job.lastDate}</span>
                    </div>
                  </div>

                  <Link
                    to={`/${lang}/jobs/${job.id}`}
                    className="btn btn-primary btn-block"
                    aria-label={`Apply for ${job.title}`}
                  >
                    <span>{t('home.applyNow')}</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Learning Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.videosTitle')}</h2>
            <Link to={`/${lang}/videos`} className="link-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span>{t('home.viewAllVideos')}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="jobs-grid">
            {sampleVideos.map((video) => (
              <div key={video.id} className="category-card" style={{ padding: '1.25rem' }}>
                <div
                  style={{
                    height: '140px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    marginBottom: '1rem',
                  }}
                  aria-hidden="true"
                >
                  <PlayCircle size={44} style={{ color: 'var(--primary)' }} />
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--secondary)', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                  {video.title}
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', color: 'var(--text-light)' }}>
                  <span>कालावधी: {video.duration}</span>
                  <span>{video.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

