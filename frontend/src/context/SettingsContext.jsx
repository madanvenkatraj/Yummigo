import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const SettingsContext = createContext();

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    logoImage: 'logo.png',
    companyName: 'Yummigo',
    phoneNumber: '+91-96295 96721',
    email: 'contact@yummigo.com',
    address: '123 Food Street, Cuisine City',
    facebookUrl: 'https://facebook.com/yummigo',
    twitterUrl: 'https://twitter.com/yummigo',
    linkedinUrl: 'https://linkedin.com/company/yummigo',
    aboutDescription: 'Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise.',
    copyrightText: 'Copyright 2025 @ Yummigo.com - All Right Reserved.'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSettings = async () => {
    try {
      const base = import.meta.env.VITE_API_BASE || 'http://localhost:8081';
      const response = await axios.get(`${base}/api/settings`);
      if (response.data.success) {
        setSettings(response.data.data);
      } else {
        console.warn('Failed to fetch settings, using defaults');
      }
    } catch (error) {
      console.warn('Error fetching settings, using defaults:', error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const refreshSettings = () => {
    fetchSettings();
  };

  const value = {
    settings,
    loading,
    error,
    refreshSettings
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};
