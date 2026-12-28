import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Search,
  ArrowRight,
  Heart,
  Briefcase,
  Play,
  PlayCircle,
  Star,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download,
  CheckCircle,
  X,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import heroBannerImg from '../../../assets/hero-anganwadi.jpg';

const SAMPLE_JOBS = [
  {
    id: 1,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Anganwadi Sevika Bharti 2026',
      mr: 'अंगणवाडी सेविका भरती २०२६',
      hi: 'आंगनवाड़ी सेविका भर्ती 2026',
    },
    org: {
      en: 'ICDS Department · Maharashtra',
      mr: 'एकात्मिक बाल विकास विभाग · महाराष्ट्र',
      hi: 'आईसीडीएस विभाग · महाराष्ट्र',
    },
    date: '10 Nov 2026',
  },
  {
    id: 2,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Anganwadi Helper Recruitment 2026',
      mr: 'अंगणवाडी मदतनीस भरती २०२६',
      hi: 'आंगनवाड़ी सहायिका भर्ती 2026',
    },
    org: {
      en: 'Women & Child Development',
      mr: 'महिला व बाल विकास विभाग',
      hi: 'महिला एवं बाल विकास विभाग',
    },
    date: '12 Nov 2026',
  },
  {
    id: 3,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Primary Anganwadi Teacher',
      mr: 'प्राथमिक अंगणवाडी शिक्षिका',
      hi: 'प्राथमिक आंगनवाड़ी शिक्षिका',
    },
    org: {
      en: 'ICDS Education Trust',
      mr: 'आयसीडीएस शिक्षण ट्रस्ट',
      hi: 'आईसीडीएस शिक्षण ट्रस्ट',
    },
    date: '10 Nov 2026',
  },
  {
    id: 4,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Data Entry & Nutrition Tracker Operator',
      mr: 'डेटा एन्ट्री व पोषण ट्रॅकर ऑपरेटर',
      hi: 'डेटा एंट्री एवं पोषण ट्रैकर ऑपरेटर',
    },
    org: {
      en: 'Pune · Maharashtra',
      mr: 'पुणे · महाराष्ट्र',
      hi: 'पुणे · महाराष्ट्र',
    },
    date: '10 Nov 2026',
  },
  {
    id: 5,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Integrated Child Development Supervisor',
      mr: 'पर्यवेक्षिका (सुपरवायझर) सरळसेवा भरती',
      hi: 'एकीकृत बाल विकास पर्यवेक्षिका',
    },
    org: {
      en: 'Nashik Division · Maharashtra',
      mr: 'नाशिक विभाग · महाराष्ट्र',
      hi: 'नासिक संभाग · महाराष्ट्र',
    },
    date: '18 Nov 2026',
  },
  {
    id: 6,
    badge: { en: 'NEW', mr: 'नवीन', hi: 'नया' },
    title: {
      en: 'Mini Anganwadi Worker Recruitment',
      mr: 'मिनी अंगणवाडी सेविका भरती २०२६',
      hi: 'मिनी आंगनवाड़ी कार्यकर्ता भर्ती 2026',
    },
    org: {
      en: 'Chh. Sambhajinagar · Maharashtra',
      mr: 'छत्रपती संभाजीनगर · महाराष्ट्र',
      hi: 'छत्रपति संभाजीनगर · महाराष्ट्र',
    },
    date: '22 Nov 2026',
  },
];

const SAMPLE_VIDEOS = [
  {
    id: 1,
    title: {
      en: 'Anganwadi Sevika - Roles, Responsibilities & Daily Routine',
      mr: 'अंगणवाडी सेविका - जबाबदाऱ्या, भूमिका व दैनंदिन कामकाज',
      hi: 'आंगनवाड़ी सेविका - भूमिका, जिम्मेदारियां एवं दैनिक कार्य',
    },
    duration: '16:20',
    views: '12.5K views',
    ago: '3 days ago',
    gradient: 'linear-gradient(145deg, #27a967 0%, #0d7a43 58%, #074f2b 100%)',
  },
  {
    id: 2,
    title: {
      en: 'How to Fill the Sevika Recruitment Form Step-by-Step',
      mr: 'अंगणवाडी सेविका भरती फॉर्म कसा भरावा? (संपूर्ण माहिती)',
      hi: 'सेविका भर्ती फॉर्म स्टेप-बाय-स्टेप कैसे भरें?',
    },
    duration: '06:40',
    views: '10.2K views',
    ago: '1 week ago',
    gradient: 'linear-gradient(145deg, #2cb26f 0%, #0e7c44 60%, #08512c 100%)',
  },
  {
    id: 3,
    title: {
      en: 'Early Childhood Education: Fun Learning Activities for Kids',
      mr: 'पूर्व प्राथमिक शिक्षण: मुलांसाठी मजेदार खेळ व उपक्रम',
      hi: 'प्रारंभिक बाल शिक्षा: बच्चों के लिए रोचक गतिविधियां',
    },
    duration: '16:15',
    views: '8.1K views',
    ago: '2 weeks ago',
    gradient: 'linear-gradient(145deg, #25a765 0%, #0c7540 58%, #064927 100%)',
  },
  {
    id: 4,
    title: {
      en: 'Poshan Tracker Mobile App Complete Guide for Workers',
      mr: 'पोषण ट्रॅकर मोबाईल ॲप कर्मचाऱ्यांसाठी संपूर्ण मार्गदर्शक',
      hi: 'पोषण ट्रैकर मोबाइल ऐप कार्यकर्ताओं के लिए संपूर्ण गाइड',
    },
    duration: '19:00',
    views: '22.1K views',
    ago: '3 weeks ago',
    gradient: 'linear-gradient(145deg, #2eb672 0%, #0d7d44 58%, #074e2a 100%)',
  },
  {
    id: 5,
    title: {
      en: 'Monthly Growth Monitoring & Record Keeping Training',
      mr: 'मासिक वाढ निरीक्षण व नोंदवही ठेवण्याचे प्रशिक्षण',
      hi: 'मासिक वृद्धि निगरानी एवं रिकॉर्ड रखरखाव प्रशिक्षण',
    },
    duration: '14:05',
    views: '9.4K views',
    ago: '1 month ago',
    gradient: 'linear-gradient(145deg, #229e5f 0%, #0a6e3b 60%, #064424 100%)',
  },
];

const SAMPLE_CIRCULARS = [
  {
    id: 1,
    title: {
      en: 'Anganwadi Recruitment Official Notice 2026',
      mr: 'अंगणवाडी भरती अधिकृत शासकीय सूचना २०२६',
      hi: 'आंगनवाड़ी भर्ती आधिकारिक सूचना 2026',
    },
    size: '298 KB',
    date: '12 Nov 2026',
  },
  {
    id: 2,
    title: {
      en: 'Revised Honorarium and Benefit Guidelines 2026',
      mr: 'सुधारित मानधन व लाभ मार्गदर्शक तत्त्वे २०२६',
      hi: 'संशोधित मानदेय एवं लाभ दिशानिर्देश 2026',
    },
    size: '410 KB',
    date: '08 Nov 2026',
  },
  {
    id: 3,
    title: {
      en: 'Annual Training Schedule & Leave Rules',
      mr: 'वार्षिक प्रशिक्षण वेळापत्रक व रजा नियम',
      hi: 'वार्षिक प्रशिक्षण अनुसूची एवं अवकाश नियम',
    },
    size: '180 KB',
    date: '09 Nov 2026',
  },
  {
    id: 4,
    title: {
      en: 'Supplementary Nutrition Program Order',
      mr: 'पूरक पोषण आहार कार्यक्रम शासन आदेश',
      hi: 'पूरक पोषण कार्यक्रम आदेश',
    },
    size: '320 KB',
    date: '05 Nov 2026',
  },
];

export default function HomePage() {
  const { t } = useTranslation();
  const { lang = 'mr' } = useParams();
  const { currentUser } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [jobsOffset, setJobsOffset] = useState(0);
  const [videosOffset, setVideosOffset] = useState(0);
  const [downloadToast, setDownloadToast] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const loc = (obj) => obj?.[lang] || obj?.en || '';

  const filteredJobs = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return SAMPLE_JOBS;
    return SAMPLE_JOBS.filter(
      (job) =>
        loc(job.title).toLowerCase().includes(q) ||
        loc(job.org).toLowerCase().includes(q)
    );
  }, [appliedSearch, lang]);

  const filteredVideos = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return SAMPLE_VIDEOS;
    return SAMPLE_VIDEOS.filter((video) =>
      loc(video.title).toLowerCase().includes(q)
    );
  }, [appliedSearch, lang]);

  const filteredCirculars = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();
    if (!q) return SAMPLE_CIRCULARS;
    return SAMPLE_CIRCULARS.filter((item) =>
      loc(item.title).toLowerCase().includes(q)
    );
  }, [appliedSearch, lang]);

  const visibleJobsCount = 4;
  const maxJobsOffset = Math.max(0, filteredJobs.length - visibleJobsCount);
  const safeJobsOffset = Math.min(jobsOffset, maxJobsOffset);
  const visibleJobs = filteredJobs.slice(
    safeJobsOffset,
    safeJobsOffset + visibleJobsCount
  );

  const visibleVideosCount = 4;
  const maxVideosOffset = Math.max(0, filteredVideos.length - visibleVideosCount);
  const safeVideosOffset = Math.min(videosOffset, maxVideosOffset);
  const visibleVideos = filteredVideos.slice(
    safeVideosOffset,
    safeVideosOffset + visibleVideosCount
  );

  const stats = [
    {
      icon: Briefcase,
      value: '1,234',
      label: t('home.statsTotalJobs'),
      colorClass: 'is-green',
    },
    {
      icon: PlayCircle,
      value: '56',
      label: t('home.statsTotalVideos'),
      colorClass: 'is-green',
    },
    {
      icon: Star,
      value: '45K+',
      label: t('home.statsBeneficiaries'),
      colorClass: 'is-amber',
    },
    {
      icon: Eye,
      value: '1.2K+',
      label: t('home.statsTotalViews'),
      colorClass: 'is-green',
    },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearch(searchQuery);
    setJobsOffset(0);
    setVideosOffset(0);
    const jobsSection = document.getElementById('latest-jobs');
    if (searchQuery.trim() && jobsSection) {
      jobsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setAppliedSearch('');
    setJobsOffset(0);
    setVideosOffset(0);
  };

  const handleDownloadClick = (circular) => {
    setDownloadToast(loc(circular.title));
    setTimeout(() => {
      setDownloadToast((prev) => (prev === loc(circular.title) ? null : prev));
    }, 3500);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="aa-home">
      {/* Top Search Bar Band */}
      <div className="aa-search-band">
        <div className="aa-container">
          <form
            className="aa-top-search"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <Search size={19} className="aa-top-search-icon" aria-hidden="true" />
            <label htmlFor="aa-global-search" className="aa-sr-only">
              {t('home.searchBarPlaceholder')}
            </label>
            <input
              id="aa-global-search"
              type="search"
              className="aa-top-search-input"
              placeholder={t('home.searchBarPlaceholder')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!e.target.value) setAppliedSearch('');
              }}
              enterKeyHint="search"
            />
            {searchQuery && (
              <button
                type="button"
                className="aa-search-clear-icon"
                onClick={handleClearSearch}
                aria-label={t('home.clearSearch')}
              >
                <X size={16} />
              </button>
            )}
            <button type="submit" className="aa-top-search-btn">
              <span>{t('home.searchButton')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      {/* Hero Banner Section */}
      <section className="aa-hero" id="announcements">
        {/* Background Photo on Right */}
        <div className="aa-hero-bg" aria-hidden="true">
          <img
            src={heroBannerImg}
            alt=""
            className="aa-hero-bg-img"
          />
          <div className="aa-hero-bg-overlay" />
        </div>

        {/* Left Decorative Leaf Accent */}
        <svg
          className="aa-hero-leaf-left"
          viewBox="0 0 110 140"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 130 C15 80 42 40 92 16 C82 65 55 104 10 130 Z"
            fill="rgba(22, 163, 74, 0.14)"
          />
          <path
            d="M28 118 C48 80 65 52 80 28"
            stroke="rgba(13, 122, 67, 0.22)"
            strokeWidth="2"
          />
        </svg>

        <div className="aa-container aa-hero-container">
          <div className="aa-hero-content">
            {currentUser && (
              <div className="aa-welcome-user-pill">
                <CheckCircle size={15} aria-hidden="true" />
                <span>
                  स्वागत आहे, {currentUser.fullName}!
                </span>
              </div>
            )}

            <div className="aa-hero-badge">
              <Heart size={14} className="aa-hero-badge-icon" aria-hidden="true" />
              <span>{t('home.heroBadge')}</span>
            </div>

            <h1 className="aa-hero-title">
              <span className="aa-hero-title-line">{t('home.heroWelcomeLine1')}</span>
              <span className="aa-hero-title-line">{t('home.heroWelcomeLine2')}</span>
            </h1>

            <p className="aa-hero-subtitle">{t('home.heroSubtitle')}</p>

            <div className="aa-hero-actions">
              <Link to={`/${lang}/jobs`} className="aa-hero-btn-primary">
                <Briefcase size={17} aria-hidden="true" />
                <span>{t('home.exploreJobs')}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <button
                type="button"
                className="aa-hero-btn-secondary"
                onClick={() => scrollToSection('latest-jobs')}
              >
                <Search size={17} aria-hidden="true" />
                <span>{t('home.findJobs')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Organic Layered Waves */}
        <div className="aa-hero-waves" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <path
              d="M0,26 C260,82 540,4 820,42 C1080,76 1280,22 1440,36 L1440,86 L0,86 Z"
              fill="#6bc48e"
              fillOpacity="0.45"
            />
            <path
              d="M0,48 C280,14 580,82 880,46 C1150,14 1310,60 1440,38 L1440,86 L0,86 Z"
              fill="#12924e"
              fillOpacity="0.88"
            />
            <path
              d="M0,62 C320,88 640,42 960,64 C1180,78 1340,56 1440,52 L1440,86 L0,86 Z"
              fill="#f4f8f5"
            />
          </svg>
        </div>
      </section>

      {/* Main Content Wrapper */}
      <div className="aa-container aa-main-stack">
        {/* Statistics Bar */}
        <section className="aa-stats-card" aria-label="Portal Statistics">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="aa-stat-item">
                <span className={`aa-stat-icon-wrap ${item.colorClass}`} aria-hidden="true">
                  <Icon size={28} strokeWidth={2.2} />
                </span>
                <div className="aa-stat-text">
                  <span className="aa-stat-value">{item.value}</span>
                  <span className="aa-stat-label">{item.label}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Active Search Filter Pill */}
        {appliedSearch && (
          <div className="aa-filter-notice" role="status">
            <span>
              Showing results for <strong>“{appliedSearch}”</strong>
            </span>
            <button
              type="button"
              onClick={handleClearSearch}
              className="aa-filter-clear-btn"
            >
              {t('home.clearSearch')}
            </button>
          </div>
        )}

        {/* Latest Jobs Section */}
        <section className="aa-section-card" id="latest-jobs">
          <div className="aa-section-head">
            <div className="aa-section-head-left">
              <span className="aa-section-icon-badge" aria-hidden="true">
                <Briefcase size={22} />
              </span>
              <div>
                <h2 className="aa-section-title">{t('home.latestJobsTitle')}</h2>
                <p className="aa-section-subtitle">{t('home.latestJobsSubtitle')}</p>
              </div>
            </div>

            <Link to={`/${lang}/jobs`} className="aa-view-all-link">
              <span>{t('home.viewAll')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="aa-carousel-wrap">
            <button
              type="button"
              className="aa-carousel-arrow aa-carousel-arrow--left"
              onClick={() => setJobsOffset((o) => Math.max(0, o - 1))}
              disabled={safeJobsOffset === 0}
              aria-label="Previous jobs"
            >
              <ChevronLeft size={19} />
            </button>

            {visibleJobs.length > 0 ? (
              <div className="aa-cards-grid-4">
                {visibleJobs.map((job) => (
                  <article key={job.id} className="aa-job-card">
                    <div>
                      <span className="aa-new-badge">{loc(job.badge)}</span>
                      <h3 className="aa-job-card-title">{loc(job.title)}</h3>
                      <p className="aa-job-card-org">{loc(job.org)}</p>
                      <div className="aa-job-card-date">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{job.date}</span>
                      </div>
                    </div>

                    <div className="aa-job-card-footer">
                      <Link
                        to={`/${lang}/jobs`}
                        className="aa-apply-pill-btn"
                      >
                        {t('home.applyNow')}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="aa-empty-state">{t('home.noResults')}</div>
            )}

            <button
              type="button"
              className="aa-carousel-arrow aa-carousel-arrow--right"
              onClick={() =>
                setJobsOffset((o) => Math.min(maxJobsOffset, o + 1))
              }
              disabled={safeJobsOffset >= maxJobsOffset}
              aria-label="Next jobs"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </section>

        {/* Latest Videos Section */}
        <section className="aa-section-card" id="latest-videos">
          <div className="aa-section-head">
            <div className="aa-section-head-left">
              <span className="aa-section-icon-badge" aria-hidden="true">
                <PlayCircle size={22} />
              </span>
              <div>
                <h2 className="aa-section-title">{t('home.videosTitle')}</h2>
                <p className="aa-section-subtitle">{t('home.latestVideosSubtitle')}</p>
              </div>
            </div>

            <Link to={`/${lang}/videos`} className="aa-view-all-link">
              <span>{t('home.viewAll')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="aa-carousel-wrap">
            <button
              type="button"
              className="aa-carousel-arrow aa-carousel-arrow--left"
              onClick={() => setVideosOffset((o) => Math.max(0, o - 1))}
              disabled={safeVideosOffset === 0}
              aria-label="Previous videos"
            >
              <ChevronLeft size={19} />
            </button>

            {visibleVideos.length > 0 ? (
              <div className="aa-cards-grid-4">
                {visibleVideos.map((video) => (
                  <article
                    key={video.id}
                    className="aa-video-card"
                    onClick={() => setSelectedVideo(video)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedVideo(video);
                      }
                    }}
                  >
                    <div
                      className="aa-video-thumb"
                      style={{ background: video.gradient }}
                    >
                      <span className="aa-video-play-circle" aria-hidden="true">
                        <Play size={22} fill="#ffffff" stroke="#ffffff" />
                      </span>
                      <span className="aa-video-duration">{video.duration}</span>
                    </div>

                    <div className="aa-video-body">
                      <h3 className="aa-video-title">{loc(video.title)}</h3>
                      <p className="aa-video-meta">
                        {video.views} · {video.ago}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="aa-empty-state">{t('home.noResults')}</div>
            )}

            <button
              type="button"
              className="aa-carousel-arrow aa-carousel-arrow--right"
              onClick={() =>
                setVideosOffset((o) => Math.min(maxVideosOffset, o + 1))
              }
              disabled={safeVideosOffset >= maxVideosOffset}
              aria-label="Next videos"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </section>

        {/* Latest Circulars Section */}
        <section className="aa-section-card" id="circulars">
          <div className="aa-section-head">
            <div className="aa-section-head-left">
              <span className="aa-section-icon-badge" aria-hidden="true">
                <FileText size={22} />
              </span>
              <div>
                <h2 className="aa-section-title">{t('home.circularsTitle')}</h2>
                <p className="aa-section-subtitle">
                  {t('home.latestCircularsSubtitle')}
                </p>
              </div>
            </div>

            <a
              href="#circulars"
              className="aa-view-all-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('circulars');
              }}
            >
              <span>{t('home.viewAll')}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          {filteredCirculars.length > 0 ? (
            <div className="aa-circulars-grid">
              {filteredCirculars.map((item) => (
                <article key={item.id} className="aa-circular-card">
                  <span className="aa-pdf-badge" aria-hidden="true">
                    PDF
                  </span>
                  <div className="aa-circular-info">
                    <h3 className="aa-circular-title">{loc(item.title)}</h3>
                    <p className="aa-circular-meta">
                      PDF · {item.size} · {item.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="aa-download-pill-btn"
                    onClick={() => handleDownloadClick(item)}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{t('home.downloadBtn')}</span>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="aa-empty-state">{t('home.noResults')}</div>
          )}

          {downloadToast && (
            <div className="aa-inline-toast" role="status">
              <FileText size={16} aria-hidden="true" />
              <span>
                <strong>{downloadToast}</strong> — {t('home.downloadNotice')}
              </span>
            </div>
          )}
        </section>
      </div>

      {/* Simple Video Preview Modal (View-only placeholder) */}
      {selectedVideo && (
        <div
          className="aa-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={loc(selectedVideo.title)}
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="aa-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aa-modal-head">
              <h3>{loc(selectedVideo.title)}</h3>
              <button
                type="button"
                className="aa-modal-close"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <div
              className="aa-modal-video-preview"
              style={{ background: selectedVideo.gradient }}
            >
              <span className="aa-video-play-circle is-lg">
                <Play size={30} fill="#ffffff" stroke="#ffffff" />
              </span>
              <span className="aa-modal-video-meta">
                {selectedVideo.duration} · {selectedVideo.views} · {selectedVideo.ago}
              </span>
            </div>
            <div className="aa-modal-foot">
              <Link
                to={`/${lang}/videos`}
                className="aa-hero-btn-primary"
                onClick={() => setSelectedVideo(null)}
              >
                <span>{t('home.viewAllVideos')}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
