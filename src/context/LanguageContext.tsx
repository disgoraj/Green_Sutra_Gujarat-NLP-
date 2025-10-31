"use client";

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import translations from '@/lib/translations';

type Language = 'en' | 'gu';

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const storedLanguage = localStorage.getItem('language') as Language;
    if (storedLanguage && (storedLanguage === 'en' || storedLanguage === 'gu')) {
      setLanguageState(storedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if(isMounted) {
      localStorage.setItem('language', lang);
    }
  };

  const t = useCallback((key: string): string => {
    if (!isMounted) return key; // return key during SSR or before mount
    return translations[language][key] || key;
  }, [language, isMounted]);


  const value = { language, setLanguage, t };

  if (!isMounted) {
    // During SSR, we can render a version of the app that doesn't depend on the language
    // or just return the children. We'll return children wrapped in a provider with default (en) values
    // to prevent downstream errors.
     const ssrValue = {
      language: 'en' as Language,
      setLanguage: () => {},
      t: (key: string) => translations['en'][key] || key,
    };
    return (
      <LanguageContext.Provider value={ssrValue}>
        {children}
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
