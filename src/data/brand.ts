import rocklandLogo from '../assets/images/rockland_logo.png';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'rockland',
  persianName: 'راکلند',
  latinName: 'Rockland',
  domainTitle: 'لوازم آشپزخانه، قابلمه و ظروف پذیرایی',
  slogan: 'اصالت، کیفیت و زیبایی در آشپزخانه',
  description:
    'پیش‌نمایش فروشگاه تخصصی راکلند برای عرضه لوازم آشپزخانه، سرویس‌های قابلمه و پخت‌وپز، ظروف سوفله‌خوری و پذیرایی با تمرکز بر طراحی مدرن، اصالت کالا و خدمات پس از فروش.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه راکلند؛ محصولات، قیمت‌ها و موجودی برای نمایش ساختار فروشگاه نمونه هستند.',
  logoUrl: rocklandLogo,
  palette: {
    primary: '#e51213',
    primaryHover: '#c80e0f',
    primarySoft: 'rgba(229, 18, 19, 0.1)',
    secondary: '#15803d',
    background: '#f8f9fa',
    surface: '#ffffff',
    surfaceAlt: '#f1f2f4',
    text: '#18181b',
    muted: '#52525b',
    border: '#e4e4e7',
    dark: '#1f2024',
    darkElevated: '#2a2b30',
  },
  searchKeywords: [
    'سرویس قابلمه گرانیتی',
    'سوفله‌خوری استیل',
    'قابلمه چدنی',
    'کتری و قوری',
    'تابه وک نچسب',
    'ست کفگیر و ملاقه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
