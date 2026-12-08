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
  id: 'filclothes',
  persianName: 'فروشگاه فیل',
  latinName: 'Fil Clothes',
  domainTitle: 'پوشاک روزمره، اسپرت و استایل کژوال',
  slogan: 'استایل روزمره، راحت و به‌روز',
  description:
    'پیش‌نمایش فروشگاه اینترنتی فروشگاه فیل (Fil Clothes) برای عرضه پوشاک روزمره، اسپرت و استایل کژوال مطابق با ترندهای روز ویژه نوجوانان، جوانان و علاقه‌مندان به مد.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/419012921_25049703704628255_3798832181699064366_n_80cc55fd.jpg`,
  palette: {
    primary: '#be123c',
    primaryHover: '#9f1239',
    primarySoft: 'rgba(190, 18, 60, 0.1)',
    secondary: '#0f766e',
    background: '#f6f6f8',
    surface: '#ffffff',
    surfaceAlt: '#efeff2',
    text: '#111113',
    muted: '#5f6068',
    border: '#e4e4e7',
    dark: '#121215',
    darkElevated: '#1d1d21',
  },
  searchKeywords: [
    'هودی اورسایز',
    'تیشرت باکسی',
    'شلوار کارگو',
    'بمبر جکت',
    'ست اسپرت',
    'دورس کژوال',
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
