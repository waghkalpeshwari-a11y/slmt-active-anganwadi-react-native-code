import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, Briefcase, FolderTree, Activity, LogOut, CheckCircle } from 'lucide-react';
import { supabase } from '../../../utils/supabase';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [adminSession, setAdminSession] = useState(null);
  const [stats, setStats] = useState({
    usersCount: 0,
    jobsCount: 0,
    categoriesCount: 0,
  });
  const [recentLogs, setRecentLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verify Admin Session
    const saved = localStorage.getItem('active_anganwadi_admin');
    if (!saved) {
      navigate('/admin/login');
      return;
    }
    const session = JSON.parse(saved);
    setAdminSession(session);

    // Fetch live statistics from Supabase
    async function fetchStats() {
      try {
        const { count: usersCount } = await supabase
          .from('users')
          .select('*', { count: 'exact', head: true });

        const { count: jobsCount } = await supabase
          .from('jobs')
          .select('*', { count: 'exact', head: true });

        const { count: categoriesCount } = await supabase
          .from('categories')
          .select('*', { count: 'exact', head: true });

        const { data: logs } = await supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        setStats({
          usersCount: usersCount || 0,
          jobsCount: jobsCount || 0,
          categoriesCount: categoriesCount || 0,
        });
        setRecentLogs(logs || []);
      } catch (err) {
        console.error('Error fetching admin dashboard stats:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('active_anganwadi_admin');
    navigate('/admin/login');
  };

  if (!adminSession) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f8fafc' }}>
      {/* Admin Topbar */}
      <header
        style={{
          background: '#1e293b',
          borderBottom: '1px solid #334155',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              background: '#d94e00',
              padding: '0.5rem',
              borderRadius: '8px',
              color: '#fff',
              display: 'flex',
            }}
          >
            <Shield size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              Active Anganwadi CMS Dashboard
            </h1>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              अधिकृत प्रशासकीय व्यवस्थापन प्रणाली
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>
              {adminSession.fullName}
            </div>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                background: '#d94e00',
                color: '#fff',
                padding: '0.15rem 0.5rem',
                borderRadius: '9999px',
                textTransform: 'uppercase',
              }}
            >
              {adminSession.roles?.[0] || 'Super Admin'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'transparent',
              border: '1px solid #475569',
              color: '#cbd5e1',
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            <LogOut size={16} />
            <span>लॉगआउट</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div
          style={{
            background: 'rgba(30, 41, 59, 0.7)',
            border: '1px solid #334155',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div style={{ color: '#22c55e' }}>
            <CheckCircle size={32} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', margin: 0 }}>
              सुरक्षित सत्र सक्रिय आहे (Secure Session Live)
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', margin: '0.2rem 0 0' }}>
              डेटाबेस: Supabase PostgreSQL (shywcgcbdrjiqtczlfcm) शी थेट जोडणी यशस्वी.
            </p>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div
            style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600 }}>नोंदणीकृत उमेदवार</span>
              <Users size={22} color="#38bdf8" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
              {isLoading ? '...' : stats.usersCount}
            </div>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Supabase `users` table मधून</span>
          </div>

          <div
            style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600 }}>उपलब्ध नोकरी भरती</span>
              <Briefcase size={22} color="#fb923c" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
              {isLoading ? '...' : stats.jobsCount}
            </div>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Supabase `jobs` table मधून</span>
          </div>

          <div
            style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 600 }}>पद श्रेणी (Categories)</span>
              <FolderTree size={22} color="#4ade80" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
              {isLoading ? '...' : stats.categoriesCount}
            </div>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>अंगणवाडी सेविका, मदतनीस, इ.</span>
          </div>
        </div>

        {/* Recent Audit Activity Logs */}
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <Activity size={20} color="#f59e0b" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', margin: 0 }}>
              प्रशासकीय क्रियाकलाप लॉग (Recent Activity Logs)
            </h3>
          </div>

          {recentLogs.length === 0 ? (
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>कोणतेही लॉग उपलब्ध नाहीत.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  style={{
                    background: '#0f172a',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid #334155',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 700, color: '#fb923c' }}>{log.action}</span>
                    <span style={{ color: '#94a3b8', marginLeft: '0.5rem' }}>
                      ({log.entity_type} #{log.entity_id})
                    </span>
                  </div>
                  <span style={{ color: '#64748b', fontSize: '0.75rem' }}>
                    {new Date(log.created_at).toLocaleString('mr-IN')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
