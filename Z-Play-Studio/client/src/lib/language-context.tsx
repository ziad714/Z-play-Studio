import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple translation dictionary
const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.games': { en: 'Games', ar: 'ألعابنا' },
  'nav.about': { en: 'About', ar: 'عن الاستوديو' },
  'nav.contact': { en: 'Contact', ar: 'تواصل معنا' },
  'nav.dashboard': { en: 'Dashboard', ar: 'لوحة التحكم' },
  'nav.login': { en: 'Login', ar: 'تسجيل دخول' },
  'nav.logout': { en: 'Logout', ar: 'خروج' },

  // Home Hero
  'hero.slogan': { en: 'Forging Future Worlds', ar: 'نصنع عوالم المستقبل' },
  'hero.founder': { en: 'Founder: Ziad Mohamed', ar: 'المؤسس: زياد محمد' },
  'hero.cta': { en: 'Explore Games', ar: 'استكشف الألعاب' },

  // Games Section
  'games.title': { en: 'Our Creations', ar: 'إبداعاتنا' },
  'games.featured': { en: 'Featured', ar: 'مميز' },
  'games.download': { en: 'Download', ar: 'تحميل' },
  'games.rating': { en: 'Rating', ar: 'التقييم' },
  'games.genre': { en: 'Genre', ar: 'النوع' },
  'games.releaseDate': { en: 'Release Date', ar: 'تاريخ الإصدار' },

  // About Section
  'about.title': { en: 'About Z-PLAY', ar: 'عن Z-PLAY' },
  'about.desc1': { 
    en: 'Z-PLAY STUDIO is a cutting-edge game development studio founded by Ziad Mohamed. We specialize in creating immersive, cinematic experiences that push the boundaries of storytelling and visual fidelity.', 
    ar: 'استوديو Z-PLAY هو استوديو متطور لتطوير الألعاب أسسه زياد محمد. نحن متخصصون في إنشاء تجارب سينمائية غامرة تدفع حدود السرد القصصي والجودة البصرية.' 
  },
  'about.vision': { en: 'Our Vision', ar: 'رؤيتنا' },
  'about.visionDesc': { 
    en: 'To build digital universes where players don\'t just play—they exist.', 
    ar: 'بناء عوالم رقمية حيث لا يلعب اللاعبون فحسب - بل يعيشون فيها.' 
  },

  // Contact Section
  'contact.title': { en: 'Get In Touch', ar: 'تواصل معنا' },
  'contact.name': { en: 'Your Name', ar: 'الاسم' },
  'contact.email': { en: 'Email Address', ar: 'البريد الإلكتروني' },
  'contact.subject': { en: 'Subject', ar: 'الموضوع' },
  'contact.message': { en: 'Message', ar: 'الرسالة' },
  'contact.submit': { en: 'Send Message', ar: 'إرسال الرسالة' },
  'contact.sending': { en: 'Transmitting...', ar: 'جاري الإرسال...' },
  'contact.success': { en: 'Message Transmitted', ar: 'تم إرسال الرسالة' },

  // Dashboard
  'dash.title': { en: 'Command Center', ar: 'مركز القيادة' },
  'dash.addGame': { en: 'Add New Game', ar: 'إضافة لعبة جديدة' },
  'dash.editGame': { en: 'Edit Game', ar: 'تعديل اللعبة' },
  'dash.deleteGame': { en: 'Delete', ar: 'حذف' },
  'dash.confirmDelete': { en: 'Are you sure?', ar: 'هل أنت متأكد؟' },
  'dash.cancel': { en: 'Cancel', ar: 'إلغاء' },
  'dash.save': { en: 'Save Protocol', ar: 'حفظ' },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  const isRTL = language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
