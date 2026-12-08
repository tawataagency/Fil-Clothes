export type CategoryId =
  | 'all'
  | 'hoodies'
  | 'tshirts'
  | 'pants'
  | 'outerwear'
  | 'sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های نمونه در فروشگاه فیل',
  },
  {
    id: 'hoodies',
    title: 'هودی و دورس',
    shortTitle: 'هودی و دورس',
    description: 'هودی‌های اورسایز، دورس‌های پاییزی و سوئیشرت‌های کژوال روزمره',
  },
  {
    id: 'tshirts',
    title: 'تیشرت کژوال',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های نخ‌پنبه باکسی فیت و مدل‌های راحت روزمره',
  },
  {
    id: 'pants',
    title: 'شلوار و جاگر',
    shortTitle: 'شلوار',
    description: 'شلوارهای کارگو، جاگر اسپرت و اسلش‌های خوش‌فرم شهری',
  },
  {
    id: 'outerwear',
    title: 'کاپشن و اورشرت',
    shortTitle: 'روپوش',
    description: 'بمبر جکت، اورشرت جین و جلیقه‌های پافر مناسب استایل لایه‌ای',
  },
  {
    id: 'sets',
    title: 'ست اسپرت و کژوال',
    shortTitle: 'ست‌ها',
    description: 'ست‌های هماهنگ دورس و شلوار مناسب ورزش، سفر و استفاده روزانه',
  },
  {
    id: 'accessories',
    title: 'کلاه و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کلاه کپ کتان و کیف‌های دوشی روزمره برای تکمیل استایل',
  },
];
