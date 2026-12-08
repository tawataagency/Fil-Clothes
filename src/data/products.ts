import type { CategoryId } from './categories';

import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796731335175.jpg';
import boxyTshirtImg from '../assets/images/product_boxy_tshirt_1796731334854.jpg';
import cargoJoggerImg from '../assets/images/product_cargo_jogger_1796731334231.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796731336115.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796731335574.jpg';
import crewneckSvg from '../assets/images/product_crewneck_sweatshirt.svg';
import denimOvershirtSvg from '../assets/images/product_denim_overshirt.svg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';
import baseballCapSvg from '../assets/images/product_baseball_cap.svg';
import crossbodyBagSvg from '../assets/images/product_crossbody_bag.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'fil-oversized-hoodie',
    title: 'هودی اورسایز نخ‌پنبه فروشگاه فیل مدل Wash Charcoal',
    englishModel: 'Fil Clothes Wash Hoodie',
    brandName: 'Fil Clothes',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: oversizedHoodieImg,
    gallery: [oversizedHoodieImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 1,
    shortDescription:
      'هودی آزاد (Oversized) با پارچه دورس سه‌نخ ضخیم، شست‌وشوی آنزیمی زغالی و کلاه دولایه راحت.',
    fullDescription:
      'این هودی نمونه با فرم آزاد و سرشانه‌های افتاده برای استایل روزمره و کژوال جوانان طراحی شده است. پارچه سه‌نخ پنبه‌ای با داخل کرکی نرم، گرمای متعادل و ایستایی مرتب در طول روز فراهم می‌کند. اطلاعات فنی و موجودی زیر برای نمایش تجربه انتخاب سایز و رنگ در پیش‌نمایش فروشگاه فیل درج شده است.',
    variants: [
      {
        id: 'hoodie-charcoal-m',
        label: 'زغالی شست‌وشو شده · سایز M',
        colorName: 'زغالی شست‌وشو شده',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M (مناسب قد ۱۶۵ تا ۱۷۵)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 9,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-charcoal-l',
        label: 'زغالی شست‌وشو شده · سایز L',
        colorName: 'زغالی شست‌وشو شده',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'L (مناسب قد ۱۷۵ تا ۱۸۲)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 6,
        image: oversizedHoodieImg,
      },
      {
        id: 'hoodie-obsidian-xl',
        label: 'مشکی پرکلاغی · سایز XL',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#111113',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'XL (قواره آزاد)',
        price: 1920000,
        stock: 0,
        image: oversizedHoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ ۸۵٪ پنبه، ۱۵٪ پلی‌استر با گرماژ ۴۰۰ گرم' },
      { label: 'فرم و تن‌خور', value: 'اورسایز (Oversized) با سرشانه افتاده' },
      { label: 'جزئیات دوخت', value: 'کلاه دولایه بدون آویز فلزی سنگین، جیب کانگورویی یک‌تکه' },
      { label: 'شرایط شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد ۳۰ درجه و پشت‌ورو' },
    ],
    faqs: [
      {
        question: 'آیا فرم هودی بعد از شست‌وشو تغییر می‌کند؟',
        answer: 'برای مدل‌های نمونه دورس سه‌نخ پنبه‌ای، شست‌وشو با آب سرد و خشک‌کردن روی سطح صاف برای حفظ ایستایی توصیه می‌شود.',
      },
      {
        question: 'قواره این مدل به چه صورت انتخاب شود؟',
        answer: 'برش این مدل آزاد است؛ اگر استایل استانداردتر می‌پسندید یک سایز کوچک‌تر از سایز همیشگی انتخاب کنید.',
      },
    ],
  },
  {
    id: 'fil-bomber-jacket',
    title: 'بمبر جکت دورنگ فروشگاه فیل مدل Urban Burgundy',
    englishModel: 'Fil Clothes Urban Bomber',
    brandName: 'Fil Clothes',
    categoryId: 'outerwear',
    categoryLabel: 'کاپشن و اورشرت',
    image: bomberJacketImg,
    gallery: [bomberJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'بمبر جکت ترکیب مشکی مات و زرشکی تیره با یقه و سرآستین کشباف و جیب زیپ‌دار روی بازو.',
    fullDescription:
      'بمبر جکت Urban Burgundy مناسب ست‌کردن روی هودی یا تیشرت در هوای خنک پاییز و بهار است. ترکیب رنگی مشکی و زرشکی تیره همراه با زیپ فلزی روان و آستر تنفس‌پذیر، استایل اسپرت شهری جذابی ایجاد می‌کند.',
    variants: [
      {
        id: 'bomber-burgundy-m',
        label: 'مشکی زرشکی · سایز M',
        colorName: 'مشکی / زرشکی',
        colorHex: '#881337',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M (عرض سینه ۵۶ سانتی‌متر)',
        price: 2950000,
        originalPrice: 3400000,
        stock: 7,
        image: bomberJacketImg,
      },
      {
        id: 'bomber-burgundy-l',
        label: 'مشکی زرشکی · سایز L',
        colorName: 'مشکی / زرشکی',
        colorHex: '#881337',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'L (عرض سینه ۵۹ سانتی‌متر)',
        price: 2950000,
        originalPrice: 3400000,
        stock: 5,
        image: bomberJacketImg,
      },
      {
        id: 'bomber-matte-xl',
        label: 'مشکی زرشکی · سایز XL',
        colorName: 'مشکی / زرشکی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'XL (عرض سینه ۶۲ سانتی‌متر)',
        price: 3050000,
        stock: 4,
        image: bomberJacketImg,
      },
    ],
    specs: [
      { label: 'رویه (نمونه)', value: 'پارچه کتان‌شمعی مات مقاوم در برابر باد سبک' },
      { label: 'آستر داخلی', value: 'آستر نرم تنفس‌پذیر مناسب استفاده روزمره' },
      { label: 'یقه و سرآستین', value: 'کشباف ضخیم دورنگ با دوخت تقویت‌شده' },
      { label: 'مناسب فصل', value: 'پاییز، اوایل زمستان و روزهای خنک بهار' },
    ],
    faqs: [
      {
        question: 'آیا برای پوشیدن روی هودی مناسب است؟',
        answer: 'بله، الگوی حلقه آستین این بمبر جکت طوری در نظر گرفته شده که به‌راحتی روی تیشرت یا هودی سبک قرار گیرد.',
      },
    ],
  },
  {
    id: 'fil-cargo-jogger',
    title: 'شلوار کارگو جاگر فروشگاه فیل مدل Utility Slate',
    englishModel: 'Fil Clothes Utility Cargo',
    brandName: 'Fil Clothes',
    categoryId: 'pants',
    categoryLabel: 'شلوار و جاگر',
    image: cargoJoggerImg,
    gallery: [cargoJoggerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شلوار کارگو کتان کج‌راه با جیب‌های بغل پاکتی، کمر کشی بنددار و دمپای کشباف خوش‌فرم.',
    fullDescription:
      'شلوار کارگو جاگر Utility Slate برای تحرک بالا در فعالیت‌های روزانه، دانشگاه و استایل اسپرت نوجوانان و جوانان طراحی شده است. پارچه کتان تنفس‌پذیر با مقدار کمی کشسانی، راحتی کامل در نشست‌وبرخاست ایجاد می‌کند.',
    variants: [
      {
        id: 'cargo-slate-30',
        label: 'طوسی دودی · سایز ۳۰ (M)',
        colorName: 'طوسی دودی',
        colorHex: '#475569',
        optionGroupLabel: 'سایز کمر',
        optionValue: '30 (M)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 11,
        image: cargoJoggerImg,
      },
      {
        id: 'cargo-slate-32',
        label: 'طوسی دودی · سایز ۳۲ (L)',
        colorName: 'طوسی دودی',
        colorHex: '#475569',
        optionGroupLabel: 'سایز کمر',
        optionValue: '32 (L)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 8,
        image: cargoJoggerImg,
      },
      {
        id: 'cargo-charcoal-34',
        label: 'ذغالی تیره · سایز ۳۴ (XL)',
        colorName: 'ذغالی تیره',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز کمر',
        optionValue: '34 (XL)',
        price: 1740000,
        stock: 4,
        image: cargoJoggerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان کج‌راه ۹۸٪ نخ و ۲٪ لاکرا (کشی)' },
      { label: 'مدل کمر و دمپا', value: 'کمر کشی همراه با بند تنظیم + دمپای کشباف' },
      { label: 'تعداد جیب', value: '۲ جیب جلو + ۲ جیب کارگو دکمه‌دار در طرفین' },
      { label: 'تن‌خور', value: 'راحت در ران و مخروطی در ساق (Tapered Fit)' },
    ],
    faqs: [
      {
        question: 'آیا کمر شلوار قابلیت تنظیم دارد؟',
        answer: 'بله، علاوه بر کش پهن داخلی، بند بافته‌شده برای تنظیم دقیق دور کمر تعبیه شده است.',
      },
    ],
  },
  {
    id: 'fil-boxy-tshirt',
    title: 'تیشرت باکسی سنگین‌وزن فروشگاه فیل مدل Cream Heavy',
    englishModel: 'Fil Clothes Boxy Tee',
    brandName: 'Fil Clothes',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت کژوال',
    image: boxyTshirtImg,
    gallery: [boxyTshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'تیشرت نخی باکسی فیت با یقه کشباف ضخیم ۳ سانتی‌متری و پارچه سوپرپنبه ایستاده.',
    fullDescription:
      'تیشرت باکسی Cream Heavy یکی از پایه‌های اصلی کمد لباس کژوال است. بافت متراکم و سنگین‌وزن پارچه مانع از بدن‌نمایی یا دفرمه‌شدن یقه می‌شود و با شلوارهای کارگو، جین بگ و جاگر به‌خوبی ست می‌شود.',
    variants: [
      {
        id: 'tee-cream-m',
        label: 'کرم استخوانی · سایز M',
        colorName: 'کرم استخوانی',
        colorHex: '#e7e2d8',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M (Boxy Fit)',
        price: 890000,
        originalPrice: 1050000,
        stock: 15,
        image: boxyTshirtImg,
      },
      {
        id: 'tee-cream-l',
        label: 'کرم استخوانی · سایز L',
        colorName: 'کرم استخوانی',
        colorHex: '#e7e2d8',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'L (Boxy Fit)',
        price: 890000,
        originalPrice: 1050000,
        stock: 12,
        image: boxyTshirtImg,
      },
      {
        id: 'tee-sand-xl',
        label: 'سفید شیری · سایز XL',
        colorName: 'سفید شیری',
        colorHex: '#f4f4f5',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'XL (Boxy Fit)',
        price: 890000,
        stock: 7,
        image: boxyTshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۱۰۰٪ نخ سوپرپنبه یک‌رو با گرماژ ۲۶۰ گرم' },
      { label: 'یقه', value: 'کشباف پهن ضدشل‌شدگی با دوخت زنجیره‌ای' },
      { label: 'برش و قد', value: 'باکسی فیت (قد متعادل و عرض آزاد)' },
    ],
    faqs: [
      {
        question: 'آیا این تیشرت آبرفت دارد؟',
        answer: 'در نمونه تولیدی تکمیل شده، شست‌وشوی اولیه انجام شده و با شست‌وشوی آب سرد تغییر سایز محسوس نخواهد داشت.',
      },
    ],
  },
  {
    id: 'fil-sport-set',
    title: 'ست دورس و شلوار اسپرت فروشگاه فیل مدل Heather Gray',
    englishModel: 'Fil Clothes Tracksuit Set',
    brandName: 'Fil Clothes',
    categoryId: 'sets',
    categoryLabel: 'ست اسپرت و کژوال',
    image: sportSetImg,
    gallery: [sportSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست دوتکه دورس یقه گرد و شلوار جاگر ملانژ طوسی روشن مناسب استایل راحت روزمره و ورزش.',
    fullDescription:
      'ست Heather Gray ترکیبی هماهنگ از بالاتنه یقه گرد و شلوار جاگر هم‌رنگ است که برای پیاده‌روی، باشگاه، سفر و استایل کژوال روزانه انتخابی سریع و شیک به حساب می‌آید.',
    variants: [
      {
        id: 'set-heather-m',
        label: 'طوسی ملانژ · سایز M',
        colorName: 'طوسی ملانژ',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'سایز ست',
        optionValue: 'M (ست بالاتنه و شلوار)',
        price: 2450000,
        originalPrice: 2890000,
        stock: 9,
        image: sportSetImg,
      },
      {
        id: 'set-heather-l',
        label: 'طوسی ملانژ · سایز L',
        colorName: 'طوسی ملانژ',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'سایز ست',
        optionValue: 'L (ست بالاتنه و شلوار)',
        price: 2450000,
        originalPrice: 2890000,
        stock: 6,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: 'دورس یقه گرد + شلوار جاگر هم‌جنس' },
      { label: 'جنس پارچه (نمونه)', value: 'دورس دونخ پنبه‌ای لطیف مناسب چهارفصل' },
      { label: 'دوخت و سرآستین', value: 'کشباف هماهنگ در مچ، کمر و دمپا' },
    ],
    faqs: [
      {
        question: 'آیا امکان پوشیدن بالاتنه و شلوار به‌صورت جداگانه هم هست؟',
        answer: 'بله، رنگ طوسی ملانژ به‌راحتی با تیشرت سفید، هودی مشکی یا کت جین ترکیب می‌شود.',
      },
    ],
  },
  {
    id: 'fil-crewneck-sweatshirt',
    title: 'دورس یقه گرد کژوال فروشگاه فیل مدل Carbon Knit',
    englishModel: 'Fil Clothes Carbon Crewneck',
    brandName: 'Fil Clothes',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: crewneckSvg,
    gallery: [crewneckSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'سوئیشرت یقه گرد مینیمال با جزئیات مثلثی زیر یقه و برچسب بافته‌شده زرشکی روی سینه.',
    fullDescription:
      'دورس یقه گرد Carbon Knit انتخابی مینیمال برای استفاده روزانه زیر کاپشن یا به‌تنهایی روی تیشرت سفید است. دوخت تمیز سرشانه و کشباف مقاوم در لبه پایین، ظاهر مرتب لباس را حفظ می‌کند.',
    variants: [
      {
        id: 'crew-carbon-m',
        label: 'ذغالی مات · سایز M',
        colorName: 'ذغالی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M (Relaxed Fit)',
        price: 1490000,
        originalPrice: 1720000,
        stock: 10,
        image: crewneckSvg,
      },
      {
        id: 'crew-carbon-l',
        label: 'مشکی · سایز L',
        colorName: 'مشکی',
        colorHex: '#121215',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'L (Relaxed Fit)',
        price: 1490000,
        stock: 7,
        image: crewneckSvg,
      },
    ],
    specs: [
      { label: 'یقه', value: 'یقه گرد کشباف با جزئیات V-Stitch کلاسیک' },
      { label: 'جنس (نمونه)', value: 'دورس نخ‌پنبه گرم بالا' },
      { label: 'استایل', value: 'کژوال روزمره و لایه‌پوشی (Layering)' },
    ],
    faqs: [
      {
        question: 'آیا برای پوشیدن روی تیشرت مناسب است؟',
        answer: 'بله، دهانه یقه گرد طوری طراحی شده که لبه تیشرت سفید زیر آن جلوه مرتبی داشته باشد.',
      },
    ],
  },
  {
    id: 'fil-denim-overshirt',
    title: 'اورشرت جین کژوال فروشگاه فیل مدل Slate Denim',
    englishModel: 'Fil Clothes Denim Overshirt',
    brandName: 'Fil Clothes',
    categoryId: 'outerwear',
    categoryLabel: 'کاپشن و اورشرت',
    image: denimOvershirtSvg,
    gallery: [denimOvershirtSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پیراهن ضخیم جین (اورشرت) با دکمه‌های فلزی، دو جیب سینه و برش آزاد مناسب لایه‌پوشی.',
    fullDescription:
      'اورشرت Slate Denim حد فاصل پیراهن و کت سبک است؛ می‌توانید آن را روی تیشرت سفید به‌صورت باز بپوشید یا با دکمه‌های بسته برای استایل کژوال دانشگاهی استفاده کنید.',
    variants: [
      {
        id: 'denim-slate-m',
        label: 'جین ذغالی · سایز M',
        colorName: 'جین ذغالی',
        colorHex: '#334155',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M',
        price: 1980000,
        stock: 8,
        image: denimOvershirtSvg,
      },
      {
        id: 'denim-slate-l',
        label: 'جین ذغالی · سایز L',
        colorName: 'جین ذغالی',
        colorHex: '#334155',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'L',
        price: 1980000,
        stock: 5,
        image: denimOvershirtSvg,
      },
    ],
    specs: [
      { label: 'پارچه (نمونه)', value: 'جین کتان ۱۰ انس نرم‌شده' },
      { label: 'بسته‌شدن', value: 'دکمه‌های فشاری فلزی مات' },
      { label: 'جیب‌ها', value: '۲ جیب پاکتی روی سینه' },
    ],
    faqs: [],
  },
  {
    id: 'fil-puffer-vest',
    title: 'جلیقه پافر سبک روزمره فروشگاه فیل مدل Street Vest',
    englishModel: 'Fil Clothes Puffer Vest',
    brandName: 'Fil Clothes',
    categoryId: 'outerwear',
    categoryLabel: 'کاپشن و اورشرت',
    image: pufferVestSvg,
    gallery: [pufferVestSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'جلیقه پافر یقه ایستاده با حجم متعادل و دوخت افقی، ایده‌آل برای ست‌کردن روی هودی.',
    fullDescription:
      'جلیقه پافر Street Vest گرمای بخش بالاتنه را بدون محدودکردن حرکت دست‌ها تأمین می‌کند و در روزهای سرد پاییز روی هودی و دورس استایلی جذاب می‌سازد.',
    variants: [
      {
        id: 'vest-black-m',
        label: 'مشکی مات · سایز M',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'M / L (قواره استاندارد)',
        price: 2150000,
        originalPrice: 2450000,
        stock: 6,
        image: pufferVestSvg,
      },
      {
        id: 'vest-black-xl',
        label: 'مشکی مات · سایز XL',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز پوشاک',
        optionValue: 'XL (قواره آزاد)',
        price: 2150000,
        stock: 4,
        image: pufferVestSvg,
      },
    ],
    specs: [
      { label: 'لایه عایق (نمونه)', value: 'الیاف سبک گرم با دوخت کانال‌دار' },
      { label: 'یقه', value: 'یقه ایستاده محافظ باد' },
      { label: 'جیب‌ها', value: '۲ جیب جانبی مورب' },
    ],
    faqs: [],
  },
  {
    id: 'fil-baseball-cap',
    title: 'کلاه کپ کتان شش‌پنل فروشگاه فیل مدل Daily Cap',
    englishModel: 'Fil Clothes Daily Cap',
    brandName: 'Fil Clothes',
    categoryId: 'accessories',
    categoryLabel: 'کلاه و اکسسوری',
    image: baseballCapSvg,
    gallery: [baseballCapSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کلاه بیسبالی کتان با نقاب خمیده استاندارد، گلدوزی ظریف و بند تنظیم پشت سر.',
    fullDescription:
      'کلاه کپ Daily Cap از پارچه کتان تنفس‌پذیر با فرم شش‌پنل طراحی شده و با قفل فلزی پشت سر برای سایزهای مختلف سر به‌راحتی تنظیم می‌شود.',
    variants: [
      {
        id: 'cap-black-free',
        label: 'مشکی زغالی · فری‌سایز',
        colorName: 'مشکی زغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز قابل تنظیم',
        price: 480000,
        originalPrice: 580000,
        stock: 22,
        image: baseballCapSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: '۱۰۰٪ کتان ضخیم تنفس‌پذیر' },
      { label: 'تنظیم سایز', value: 'سگک فلزی پشت سر (دور سر ۵۴ تا ۶۱ سانتی‌متر)' },
      { label: 'فرم نقاب', value: 'خمیده کلاسیک با دوخت تقویتی' },
    ],
    faqs: [],
  },
  {
    id: 'fil-crossbody-bag',
    title: 'کیف کراس‌بادی اسپرت شهری فروشگاه فیل مدل Daily Sling',
    englishModel: 'Fil Clothes Daily Sling',
    brandName: 'Fil Clothes',
    categoryId: 'accessories',
    categoryLabel: 'کلاه و اکسسوری',
    image: crossbodyBagSvg,
    gallery: [crossbodyBagSvg],
    hasVariants: false,
    shortDescription:
      'کیف دوشی جمع‌وجور و سبک برای حمل گوشی، کیف پول و وسایل روزمره در استایل کژوال.',
    fullDescription:
      'کیف کراس‌بادی Daily Sling با دو محفظه زیپ‌دار مجزا و بند پهن قابل تنظیم، همراهی سبک برای پیاده‌روی، دانشگاه و استفاده روزانه است.',
    variants: [
      {
        id: 'sling-black-std',
        label: 'مشکی · تک‌سایز',
        colorName: 'مشکی',
        colorHex: '#141416',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۲ × ۱۷ × ۶ سانتی‌متر',
        price: 760000,
        stock: 14,
        image: crossbodyBagSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'برزنت کتان مقاوم در برابر سایش روزمره' },
      { label: 'محفظه‌ها', value: '۱ محفظه اصلی زیپ‌دار + ۱ جیب جلو' },
      { label: 'بند دوشی', value: 'بند قابل تنظیم طول با قلاب مقاوم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
