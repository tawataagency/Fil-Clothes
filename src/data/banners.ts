import type { CategoryId } from './categories';

import heroStreetwearImg from '../assets/images/hero_streetwear_editorial_1796731333972.jpg';
import oversizedHoodieImg from '../assets/images/product_oversized_hoodie_1796731335175.jpg';
import boxyTshirtImg from '../assets/images/product_boxy_tshirt_1796731334854.jpg';
import cargoJoggerImg from '../assets/images/product_cargo_jogger_1796731334231.jpg';
import bomberJacketImg from '../assets/images/product_bomber_jacket_1796731336115.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796731335574.jpg';
import baseballCapSvg from '../assets/images/product_baseball_cap.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-streetwear',
    eyebrow: 'کالکشن جدید فروشگاه فیل · Fil Clothes',
    title: 'استایل روزمره، راحت و به‌روز',
    subtitle: 'هودی‌های اورسایز، شلوارهای کارگو و لباس‌های کژوال مطابق ترندهای روز برای نوجوانان و جوانان',
    ctaLabel: 'مشاهده هودی اورسایز',
    targetProductId: 'fil-oversized-hoodie',
    image: heroStreetwearImg,
    gradientBg: 'from-[#121215] via-[#1c1c21] to-[#27272a]',
  },
  {
    id: 'slide-bomber',
    eyebrow: 'ترکیب رنگی خاص پاییز و بهار',
    title: 'بمبر جکت Urban Burgundy',
    subtitle: 'طراحی دو رنگ مشکی مات و زرشکی تیره، مناسب ست‌کردن روی تیشرت یا هودی روزمره',
    ctaLabel: 'بررسی بمبر جکت',
    targetProductId: 'fil-bomber-jacket',
    image: bomberJacketImg,
    gradientBg: 'from-[#121215] via-[#2b1019] to-[#1d1d21]',
  },
  {
    id: 'slide-sets',
    eyebrow: 'راحتی تمام‌وقت در باشگاه و خیابان',
    title: 'ست‌های اسپرت و کژوال',
    subtitle: 'ست‌های هماهنگ دورس و شلوار جاگر پنبه‌ای با ایستایی مرتب و آزادی حرکت کامل',
    ctaLabel: 'مشاهده ست‌های اسپرت',
    targetCategory: 'sets',
    image: sportSetImg,
    gradientBg: 'from-[#121215] via-[#1f2428] to-[#121215]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-hoodies',
    tag: 'گرم و آزاد',
    title: 'هودی و دورس اورسایز',
    subtitle: 'مدل‌های ترند و روزمره',
    categoryId: 'hoodies',
    image: oversizedHoodieImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#3f1521]',
  },
  {
    id: 'quad-tshirts',
    tag: 'پایه استایل کژوال',
    title: 'تیشرت‌های باکسی نخ‌پنبه',
    subtitle: 'پارچه سنگین‌وزن و خوش‌فرم',
    categoryId: 'tshirts',
    image: boxyTshirtImg,
    surfaceGradient: 'from-[#18181b] via-[#26262a] to-[#115e59]',
  },
  {
    id: 'quad-pants',
    tag: 'استایل شهری',
    title: 'شلوار کارگو و جاگر',
    subtitle: 'راحت برای تحرک روزانه',
    categoryId: 'pants',
    image: cargoJoggerImg,
    surfaceGradient: 'from-[#121215] via-[#1e293b] to-[#18181b]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کلاه کپ و کیف کراس‌بادی',
    subtitle: 'اکسسوری‌های روزمره جوانان',
    categoryId: 'accessories',
    image: baseballCapSvg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#141416]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'style-street', name: 'Oversized Fit', subtitle: 'فرم آزاد و استریت‌استایل' },
  { id: 'style-casual', name: 'Daily Casual', subtitle: 'لباس‌های راحت روزمره' },
  { id: 'style-sport', name: 'Active Sport', subtitle: 'ست‌های اسپرت و جاگر' },
  { id: 'style-boxy', name: 'Boxy Cut', subtitle: 'تیشرت‌های سنگین‌وزن' },
  { id: 'style-cargo', name: 'Utility Cargo', subtitle: 'شلوارهای جیب‌دار شهری' },
  { id: 'style-layer', name: 'Layering', subtitle: 'بمبر جکت و اورشرت' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'style-cotton', name: 'Heavy Cotton', subtitle: 'نخ‌پنبه باکیفیت و تنفس‌پذیر' },
  { id: 'style-youth', name: 'Youth Trend', subtitle: 'مطابق ترندهای روز جوانان' },
  { id: 'style-wash', name: 'Washed Look', subtitle: 'رنگ‌های شست‌وشو شده زغالی' },
  { id: 'style-minimal', name: 'Minimal Basics', subtitle: 'آیتم‌های پایه هر کمد لباس' },
  { id: 'style-unisex', name: 'Unisex Cuts', subtitle: 'قواره‌های آزاد و منعطف' },
  { id: 'style-cap', name: 'Urban Gear', subtitle: 'کلاه کپ و کیف کراس‌بادی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-hoodies',
    title: 'هودی، دورس و استایل پاییزی',
    subtitle: 'تن‌خور آزاد و پارچه‌های نرم نخ‌پنبه',
    categoryId: 'hoodies',
    image: oversizedHoodieImg,
  },
  {
    id: 'spot-outerwear',
    title: 'بمبر جکت، اورشرت و پافر',
    subtitle: 'گزینه‌های جذاب برای استایل لایه‌ای روزانه',
    categoryId: 'outerwear',
    image: bomberJacketImg,
  },
];
