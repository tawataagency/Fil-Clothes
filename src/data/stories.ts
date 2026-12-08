import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'hoodie'
  | 'tshirt'
  | 'pants'
  | 'jacket'
  | 'set'
  | 'cap'
  | 'bag'
  | 'trend';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-hoodie',
    title: 'هودی ترند',
    icon: 'hoodie',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'هودی اورسایز Wash Charcoal',
        caption: 'فرم آزاد با سرشانه افتاده و دورس سه‌نخ ضخیم، ایده‌آل برای استایل کژوال روزمره.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'fil-oversized-hoodie',
        gradientClass: 'from-[#121215] via-[#27272a] to-[#3f1521]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب دقیق سایز و رنگ',
        caption: 'در صفحه محصول می‌توانید راهنمای قد و سایزبندی M و L و XL را با موجودی نمونه بررسی کنید.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'fil-oversized-hoodie',
        gradientClass: 'from-[#18181b] via-[#1f2937] to-[#121215]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'بمبر جکت',
    icon: 'jacket',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ترکیب مشکی و زرشکی Urban',
        caption: 'بمبر جکت سبک با کشباف دورنگ و جیب بازو برای تکمیل استایل پاییزی و اسپرت.',
        accentLabel: 'کالکشن بیرون‌تن',
        targetProductId: 'fil-bomber-jacket',
        gradientClass: 'from-[#121215] via-[#4c0519] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-cargo',
    title: 'شلوار کارگو',
    icon: 'pants',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شلوار کارگو جاگر Utility',
        caption: 'پارچه کتان کج‌راه کشی با جیب‌های بغل پاکتی و دمپای کشباف راحت.',
        accentLabel: 'استایل شهری',
        targetProductId: 'fil-cargo-jogger',
        gradientClass: 'from-[#121215] via-[#1e293b] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-boxy',
    title: 'تیشرت باکسی',
    icon: 'tshirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تیشرت سنگین‌وزن با یقه ضخیم',
        caption: 'پارچه سوپرپنبه ۲۶۰ گرم با برش باکسی فیت برای ایستایی مرتب در تمام طول روز.',
        accentLabel: 'آیتم پایه کژوال',
        targetProductId: 'fil-boxy-tshirt',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#0f766e]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'ست اسپرت',
    icon: 'set',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست هماهنگ دورس و جاگر',
        caption: 'ست طوسی ملانژ راحت برای پیاده‌روی، سفر و استفاده روزانه بدون دغدغه ست‌کردن.',
        accentLabel: 'ست کژوال',
        targetProductId: 'fil-sport-set',
        gradientClass: 'from-[#121215] via-[#3f3f46] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'اورشرت جین',
    icon: 'trend',
    slides: [
      {
        id: 'st-6-1',
        headline: 'اورشرت جین شست‌وشو شده',
        caption: 'بهترین انتخاب برای لایه‌پوشی روی تیشرت کرم یا سفید در استایل دانشگاهی و کژوال.',
        accentLabel: 'استایل لایه‌ای',
        targetProductId: 'fil-denim-overshirt',
        gradientClass: 'from-[#0f172a] via-[#1e293b] to-[#121215]',
      },
    ],
  },
  {
    id: 'story-cap',
    title: 'کلاه کپ',
    icon: 'cap',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کلاه کپ کتان Daily Cap',
        caption: 'طراحی شش‌پنل مینیمال با سگک تنظیم فلزی برای تکمیل استایل اسپرت روزانه.',
        accentLabel: 'اکسسوری',
        targetProductId: 'fil-baseball-cap',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#121215]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف دوشی',
    icon: 'bag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف کراس‌بادی جمع‌وجور',
        caption: 'سبک و مقاوم با دو محفظه زیپ‌دار برای وسایل ضروری روزمره.',
        accentLabel: 'همراه روزانه',
        targetProductId: 'fil-crossbody-bag',
        gradientClass: 'from-[#121215] via-[#27272a] to-[#3f1521]',
      },
    ],
  },
];
