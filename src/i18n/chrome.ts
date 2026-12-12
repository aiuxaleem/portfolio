/* Header and footer strings. English and Arabic are copied from legacy/i18n.js (chrome block), same keys in both.
   The Arabic navigation keeps the legacy items until the new labels have been translated and reviewed by a native reader. */
import type { NavItem } from '../content/site';

export const chrome = {
  en: {
    skip: 'Skip to content', homeAria: 'Aleem AIUX, home', display: 'Display settings', menu: 'Menu', openMenu: 'Open menu', closeMenu: 'Close menu',
    toDark: 'Switch to dark theme', toLight: 'Switch to light theme', darkTip: 'Dark theme', lightTip: 'Light theme',
    langLabel: 'العربية', langLabelLang: 'ar', langHint: 'read this page in Arabic', langHintFallback: 'this page is English only, so this opens the closest Arabic page',
    langTip: 'Arabic', langTipFallback: 'English only. Opens the closest Arabic page.',
    resumeMenu: 'Download resume (PDF)', resume: 'Download resume', resumeView: 'View resume', copyEmail: 'Copy email address', mailHint: ' (opens your email app)', copied: 'Copied', pressCopy: 'Selected. Press Ctrl+C or Cmd+C to copy.',
    footerOverline: 'Hiring or building?', footerTitle: "Let's make it trustworthy", call: 'Book a 15-\u2060min call', newTab: '(opens in a new tab)', subject: 'subject',
    bio: 'Mohammad Abdul Aleem, Lead AI Product Designer: AI products, agents and design systems for enterprise teams. In Hyderabad on GCC hours, open to KSA and the UAE.',
    rights: '© 2026 Mohammad Abdul Aleem · Hyderabad, India', privacy: 'Visits are counted without cookies. No address or personal detail is stored.', footerNav: 'Footer', sitemap: 'Sitemap', talk: "Let's talk",
  },
  ar: {
    skip: 'تخطَّ إلى المحتوى', homeAria: 'Aleem AIUX، الصفحة الرئيسية', display: 'إعدادات العرض', menu: 'القائمة', openMenu: 'افتح القائمة', closeMenu: 'أغلق القائمة',
    toDark: 'التبديل إلى الوضع الداكن', toLight: 'التبديل إلى الوضع الفاتح', darkTip: 'الوضع الداكن', lightTip: 'الوضع الفاتح',
    langLabel: 'English', langLabelLang: 'en', langHint: 'اقرأ هذه الصفحة بالإنجليزية', langHintFallback: 'اقرأ هذه الصفحة بالإنجليزية',
    langTip: 'English', langTipFallback: 'English',
    resumeMenu: 'تحميل السيرة الذاتية (PDF)', resume: 'تحميل السيرة الذاتية', resumeView: 'عرض السيرة الذاتية', copyEmail: 'نسخ عنوان البريد', mailHint: ' (يفتح تطبيق البريد)', copied: 'تم النسخ', pressCopy: 'تم التحديد. اضغط Ctrl+C أو Cmd+C للنسخ.',
    footerOverline: 'توظيف أم بناء؟', footerTitle: 'لنجعله جديرًا بالثقة.', call: 'احجز مكالمة لمدة 15 دقيقة', newTab: '(يفتح في علامة تبويب جديدة)', subject: 'الموضوع',
    bio: 'محمد عبد العليم، مصمّم منتجات قائد يضع الذكاء الاصطناعي أولًا. تجربة مستخدم للمؤسسات وأنظمة تصميم وتصميم منتجات ذكاء اصطناعي، من حيدر آباد، بتوقيت الخليج، لفرق في السعودية والإمارات وأي مكان.',
    rights: '© 2026 محمد عبد العليم · حيدر آباد، الهند', privacy: 'تُحصى الزيارات دون ملفات تعريف الارتباط، ولا يُخزَّن أي عنوان أو بيانات شخصية.', footerNav: 'تذييل الموقع', sitemap: 'خريطة الموقع', talk: 'لنتحدّث',
  },
} as const;

/** Arabic navigation from the legacy site: only Home and case studies exist in Arabic, so the rest point at Home sections. */
export const arNav: NavItem[] = [
  { key: 'work', label: 'الأعمال', href: '/ar#projects', icon: 'briefcase' }, /* in Arabic, as the other items and the case study's breadcrumb; the English list is offered, marked as English, in the hero (L-100) */
  { key: 'content', label: 'المحتوى', href: '/ar#content', icon: 'message-square-text' },
  { key: 'guides', label: 'الأدلة', href: '/ar#guides', icon: 'pencil-line' },
  { key: 'services', label: 'الخدمات', href: '/ar#services', icon: 'handshake' },
  { key: 'about', label: 'نبذة عني', href: '/ar#about', icon: 'user-round' },
];
