
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "hi" | "es" | "fr" | "ar";

type Translations = {
  [key: string]: {
    [language in Language]?: string;
  };
};

const translations: Translations = {
  "welcome": {
    "en": "Welcome",
    "hi": "स्वागत है",
    "es": "Bienvenido",
    "fr": "Bienvenue",
    "ar": "مرحبًا"
  },
  "dashboard": {
    "en": "Dashboard",
    "hi": "डैशबोर्ड",
    "es": "Panel",
    "fr": "Tableau de bord",
    "ar": "لوحة القيادة"
  },
  "appointments": {
    "en": "Appointments",
    "hi": "अपॉइंटमेंट",
    "es": "Citas",
    "fr": "Rendez-vous",
    "ar": "المواعيد"
  }
  // More translations would be added here
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  availableLanguages: { code: Language; name: string }[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const availableLanguages = [
  { code: "en" as Language, name: "English" },
  { code: "hi" as Language, name: "हिंदी" },
  { code: "es" as Language, name: "Español" },
  { code: "fr" as Language, name: "Français" },
  { code: "ar" as Language, name: "العربية" }
];

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    // Try to load language preference from local storage
    const savedLanguage = localStorage.getItem("preferredLanguage");
    if (savedLanguage && availableLanguages.some(lang => lang.code === savedLanguage)) {
      setLanguage(savedLanguage as Language);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("preferredLanguage", lang);
    // In a real app, we might also want to update the HTML lang attribute
    document.documentElement.lang = lang;
  };

  const translate = (key: string): string => {
    if (!translations[key]) {
      console.warn(`Translation key "${key}" not found.`);
      return key;
    }

    return translations[key][language] || translations[key]["en"] || key;
  };

  return (
    <LanguageContext.Provider 
      value={{ 
        language, 
        setLanguage: changeLanguage, 
        t: translate,
        availableLanguages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
