import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('active_anganwadi_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Direct Supabase Database Registration
  const registerUser = async (userData) => {
    const cleanEmail = userData.email.trim().toLowerCase();

    // 1. Check if email already exists in Supabase users table
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('id, email')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (existingUser) {
      throw new Error('हा ईमेल पत्ता आधीच नोंदणीकृत आहे. कृपया लॉगिन करा.');
    }

    // 2. Insert into Supabase `users` table directly
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([
        {
          full_name: userData.fullName ? userData.fullName.trim().slice(0, 150) : '',
          email: cleanEmail.slice(0, 255),
          phone: userData.phone && userData.phone.trim() ? userData.phone.trim().slice(0, 20) : null,
          password_hash: userData.password,
          preferred_language: (userData.preferredLanguage || 'mr').slice(0, 2),
          profile_completed: false,
          is_active: true,
        },
      ])
      .select()
      .single();

    if (insertError) {
      console.error('Supabase registration error:', insertError);
      throw new Error(insertError.message || 'डेटाबेसमध्ये खाते तयार करण्यात त्रुटी आली.');
    }

    return newUser;
  };

  // Direct Supabase Database Login
  const loginUser = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    // Query user record from Supabase `users` table
    const { data: user, error } = await supabase
      .from('users')
      .select('id, full_name, email, phone, preferred_language, password_hash')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (error) {
      console.error('Supabase login query error:', error);
      throw new Error('डेटाबेसशी संपर्क साधण्यात त्रुटी आली.');
    }

    if (!user) {
      throw new Error('हा ईमेल पत्ता नोंदणीकृत नाही. कृपया आधी नवीन खाते तयार करा.');
    }

    if (user.password_hash !== password) {
      throw new Error('पासवर्ड चुकीचा आहे. कृपया पुन्हा तपासा.');
    }

    // Update last_login_at in Supabase
    supabase
      .from('users')
      .update({ last_login_at: new Date().toISOString() })
      .eq('id', user.id)
      .then(() => {});

    // Save login attempt to Supabase `user_login_history` table
    supabase
      .from('user_login_history')
      .insert([
        {
          user_id: user.id,
          method: 'email',
          success: true,
          user_agent: navigator.userAgent,
        },
      ])
      .then(() => {});

    const sessionData = {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      phone: user.phone,
      preferredLanguage: user.preferred_language || 'mr',
    };

    setCurrentUser(sessionData);
    localStorage.setItem('active_anganwadi_user', JSON.stringify(sessionData));
    return sessionData;
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('active_anganwadi_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, registerUser, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
