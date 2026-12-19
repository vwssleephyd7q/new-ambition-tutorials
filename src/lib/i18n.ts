export type Lang = 'en' | 'hi';

export interface NavItem {
  href: string;
  label: string;
}

export function getNavItems(lang: Lang): NavItem[] {
  if (lang === 'hi') {
    return [
      { href: '/hi/', label: 'होम' },
      { href: '/hi/courses', label: 'कोर्स और फीस' },
      { href: '/hi/results', label: 'रिजल्ट और गैलरी' },
      { href: '/hi/about', label: 'हमारे बारे में और टीचर्स' },
      { href: '/hi/blog', label: 'ब्लॉग' },
      { href: '/hi/admissions', label: 'एडमिशन' },
    ];
  }

  return [
    { href: '/', label: 'Home' },
    { href: '/courses', label: 'Courses & Fees' },
    { href: '/results', label: 'Results & Gallery' },
    { href: '/about', label: 'About & Teachers' },
    { href: '/blog', label: 'Blog' },
    { href: '/admissions', label: 'Admissions' },
  ];
}

export const UI_COPY = {
  en: {
    establishedLabel: 'Est.',
    langSwitchLabel: 'हिंदी',
    langSwitchAria: 'Switch to Hindi',
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    callLabel: 'Call',
    whatsappLabel: 'WhatsApp',
    quickGuideLabel: 'Quick Guide',
    addressLabel: 'Centre Address',
    hoursLabel: 'Office & Class Hours',
    quickLinksLabel: 'Quick Links',
    contactLabel: 'Contact & Visit',
    directionsLabel: 'Google Maps',
    linksPendingNote: 'Map & social links will be updated after founder verification.',
  },
  hi: {
    establishedLabel: 'स्थापना',
    langSwitchLabel: 'English',
    langSwitchAria: 'Switch to English',
    menuOpenAria: 'मेनू खोलें',
    menuCloseAria: 'मेनू बंद करें',
    callLabel: 'कॉल करें',
    whatsappLabel: 'व्हाट्सएप',
    quickGuideLabel: 'क्विक गाइड',
    addressLabel: 'सेंटर का पता',
    hoursLabel: 'ऑफिस और क्लास का समय',
    quickLinksLabel: 'जरूरी लिंक',
    contactLabel: 'संपर्क और पता',
    directionsLabel: 'गूगल मैप',
    linksPendingNote: 'मैप और सोशल लिंक जल्द अपडेट किए जाएंगे।',
  },
} as const;
