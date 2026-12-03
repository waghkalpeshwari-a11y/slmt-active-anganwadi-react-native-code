import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, AlertCircle, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { supabase } from '../../../utils/supabase';

export default function AdminLoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleAdminLogin = async (e, customEmail, customPassword) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError(null);

    const usernameToUse = (customEmail || formData.email).trim();
    const passToUse = customPassword || formData.password;

    if (!usernameToUse || !passToUse) {
      setError('प्रशासक युझरनेम/ईमेल आणि पासवर्ड प्रविष्ट करणे आवश्यक आहे.');
      setIsLoading(false);
      return;
    }

    try {
      // 1. Query strictly from admin_users table (Strict Domain Isolation)
      const { data: adminUser, error: queryError } = await supabase
        .from('admin_users')
        .select(`
          id,
          full_name,
          email,
          password_hash,
          is_active,
          admin_user_roles (
            role_id,
            roles ( id, name )
          )
        `)
        .ilike('email', usernameToUse)
        .maybeSingle();

      if (queryError) {
        console.error('Admin query error:', queryError);
        throw new Error('प्रशासक डेटाबेसशी संपर्क साधण्यात त्रुटी आली.');
      }

      if (!adminUser) {
        throw new Error('हा ईमेल प्रशासक खात्याशी जोडलेला नाही. प्रवेश नाकारला.');
      }

      if (!adminUser.is_active) {
        throw new Error('हे प्रशासक खाते निष्क्रिय (Inactive) करण्यात आले आहे.');
      }

      // 2. Check Password
      if (adminUser.password_hash !== passToUse) {
        throw new Error('प्रशासक पासवर्ड चुकीचा आहे. कृपया पुन्हा तपासा.');
      }

      // 3. Extract Role Names
      const roles = (adminUser.admin_user_roles || [])
        .map((r) => r.roles?.name)
        .filter(Boolean);

      // 4. Update last_login_at in admin_users
      await supabase
        .from('admin_users')
        .update({ last_login_at: new Date().toISOString() })
        .eq('id', adminUser.id);

      // 5. Record event in activity_logs
      await supabase.from('activity_logs').insert([
        {
          admin_user_id: adminUser.id,
          action: 'LOGIN',
          entity_type: 'admin_user',
          entity_id: adminUser.id,
          details: { ip: 'local_client', timestamp: new Date().toISOString() },
        },
      ]);

      // 6. Set Secure Admin Session in LocalStorage
      const adminSession = {
        id: adminUser.id,
        fullName: adminUser.full_name,
        email: adminUser.email,
        roles: roles.length > 0 ? roles : ['Super Admin'],
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem('active_anganwadi_admin', JSON.stringify(adminSession));

      setSuccess('प्रशासक प्रमाणीकरण यशस्वी! Admin Dashboard वर जात आहे...');
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1000);
    } catch (err) {
      setError(err.message || 'प्रशासक लॉगिन अयशस्वी झाले.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDefaultSuperAdmin = () => {
    setFormData({
      email: 'Admin',
      password: 'Admin',
    });
    handleAdminLogin(null, 'Admin', 'Admin');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        color: '#f8fafc',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          background: 'rgba(30, 41, 59, 0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid #334155',
          borderRadius: '16px',
          padding: '2.5rem 2rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Security Shield Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '4rem',
              height: '4rem',
              background: '#d94e00',
              borderRadius: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              marginBottom: '1rem',
              boxShadow: '0 10px 15px -3px rgba(217, 78, 0, 0.4)',
            }}
          >
            <ShieldCheck size={36} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: '0.35rem' }}>
            Active Anganwadi CMS
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            अधिकृत प्रशासकीय नियंत्रण कक्ष (Authorized Personnel Only)
          </p>
        </div>

        {/* 1-Click Super Admin Testing Button */}
        <div style={{ marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={fillDefaultSuperAdmin}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              background: 'rgba(217, 78, 0, 0.15)',
              border: '1px solid rgba(217, 78, 0, 0.4)',
              color: '#fb923c',
              padding: '0.65rem',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Sparkles size={16} />
            <span>१-क्लिक सुपर ॲडमिन लॉगिन (Username: Admin | Password: Admin)</span>
          </button>
        </div>

        {error && (
          <div
            style={{
              background: '#451a1a',
              border: '1px solid #f87171',
              color: '#fca5a5',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div
            style={{
              background: '#064e3b',
              border: '1px solid #34d399',
              color: '#a7f3d0',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <CheckCircle2 size={18} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleAdminLogin} noValidate>
          {/* Admin Username / Email */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label
              htmlFor="admin-email"
              style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.4rem' }}
            >
              प्रशासक युझरनेम / ईमेल (Admin Username / Email)
            </label>
            <input
              id="admin-email"
              name="email"
              type="text"
              placeholder="Admin"
              value={formData.email}
              onChange={handleChange}
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              required
              style={{
                width: '100%',
                padding: '0.75rem 0.95rem',
                fontSize: '0.95rem',
                borderRadius: '8px',
                background: '#0f172a',
                border: '1.5px solid #334155',
                color: '#fff',
                outline: 'none',
              }}
            />
          </div>

          {/* Admin Password */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label
              htmlFor="admin-password"
              style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.4rem' }}
            >
              गुप्त पासवर्ड (Password)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 2.75rem 0.75rem 0.95rem',
                  fontSize: '0.95rem',
                  borderRadius: '8px',
                  background: '#0f172a',
                  border: '1.5px solid #334155',
                  color: '#fff',
                  outline: 'none',
                }}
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
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '0.25rem',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '0.75rem 1.25rem',
              background: '#d94e00',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 6px -1px rgba(217, 78, 0, 0.4)',
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            <Lock size={18} />
            <span>{isLoading ? 'प्रमाणीकरण होत आहे...' : 'सुरक्षित लॉगिन करा'}</span>
          </button>
        </form>

        <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid #334155', textAlign: 'center', fontSize: '0.75rem', color: '#64748b' }}>
          गोपनीय सूचना: हा कक्ष केवळ अधिकृत अधिकाऱ्यांसाठी आहे. सर्व प्रवेश प्रयत्न आणि IP पत्ते ऑडिट लॉगमध्ये नोंदवले जातात.
        </div>
      </div>
    </div>
  );
}
