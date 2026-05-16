export type Locale = "he" | "ar" | "en" | "ru";

export type NavDict = {
  about: string;
  benefits: string;
  services: string;
  testimonials: string;
  faq: string;
  contact: string;
  book: string;
};

export type HeroCard = { title: string; desc: string };

export type Pillar = { title: string; text: string };
export type ServiceItem = { title: string; desc: string };
export type TestimonialItem = { name: string; quote: string };
export type FaqItem = { q: string; a: string };

export type Dictionary = {
  brandName: string;
  nav: NavDict;
  bottomNav: {
    whatsapp: string;
    call: string;
    book: string;
  };
  a11y: {
    openMenu: string;
    whatsappFloat: string;
    languageSelect: string;
  };
  lang: {
    he: string;
    ar: string;
    en: string;
    ru: string;
  };
  hero: {
    badgePrivate: string;
    titleA: string;
    titleB: string;
    lead: string;
    ctaBook: string;
    ctaWhatsapp: string;
    cards: [HeroCard, HeroCard, HeroCard];
  };
  about: {
    kicker: string;
    h2: string;
    imageCaption: string;
    imageNote: string;
    p1: string;
    p2: string;
    p3: string;
    bullets: [string, string, string, string];
  };
  benefits: {
    kicker: string;
    h2: string;
    lead: string;
    pillars: [Pillar, Pillar, Pillar, Pillar];
  };
  services: {
    kicker: string;
    h2: string;
    lead: string;
    items: [ServiceItem, ServiceItem, ServiceItem, ServiceItem];
  };
  wave: {
    tagline: string;
    caption: string;
  };
  testimonials: {
    kicker: string;
    h2: string;
    disclaimer: string;
    items: [TestimonialItem, TestimonialItem, TestimonialItem];
  };
  faq: {
    kicker: string;
    h2: string;
    items: [FaqItem, FaqItem, FaqItem, FaqItem, FaqItem];
  };
  contact: {
    kicker: string;
    h2: string;
    p1: string;
    locationLabel: string;
    formTitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    errorGeneric: string;
    errorConfig: string;
    orDirect: string;
    waLabel: string;
    waAction: string;
    disclaimer: string;
    whatsappIntro: string;
    whatsappBooking: string;
  };
  footer: {
    tagline: string;
    contactHeading: string;
    legal: string;
    rights: string;
  };
};
