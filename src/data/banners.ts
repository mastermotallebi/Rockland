import type { CategoryId } from './categories';

import heroCookwareImg from '../assets/images/hero_rockland_cookware_1797253275341.jpg';
import graniteCookwareImg from '../assets/images/product_granite_cookware_1797253276163.jpg';
import steelCookwareImg from '../assets/images/product_steel_cookware_1797253276440.jpg';
import rectChafingImg from '../assets/images/product_rect_chafing_1797253276414.jpg';
import ovalChafingImg from '../assets/images/product_oval_chafing_1797253278683.jpg';
import kettleTeapotImg from '../assets/images/product_kettle_teapot_1797253278315.jpg';
import wokPanSvg from '../assets/images/product_wok_pan.svg';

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
    id: 'slide-rockland-cookware',
    eyebrow: 'عرضه رسمی محصولات راکلند',
    title: 'اصالت، کیفیت و زیبایی در آشپزخانه',
    subtitle:
      'سرویس‌های پخت‌وپز گرانیتی و استیل ۱۸/۱۰ راکلند با طراحی مدرن و دوام بالا برای خانواده‌ها و جهیزیه',
    ctaLabel: 'مشاهده سرویس GrandChef',
    targetProductId: 'rockland-granite-10pc',
    image: heroCookwareImg,
    gradientBg: 'from-[#141518] via-[#1f2024] to-[#2a2b30]',
  },
  {
    id: 'slide-rockland-chafing',
    eyebrow: 'میز پذیرایی و مهمانی با شکوه',
    title: 'ظروف سوفله‌خوری و سرو گرم راکلند',
    subtitle:
      'سوفله‌خوری‌های مستطیل و بیضی با استند استیل آینه‌ای، درب شیشه‌ای و گرم‌کن شمعی برای میهمانی‌های ماندگار',
    ctaLabel: 'مشاهده ظروف پذیرایی',
    targetCategory: 'chafing-serving',
    image: rectChafingImg,
    gradientBg: 'from-[#141518] via-[#27272a] to-[#3a1416]',
  },
  {
    id: 'slide-rockland-steel',
    eyebrow: 'پخت‌وپز ماندگار و بهداشتی',
    title: 'سرویس‌های استیل و چدن لعاب‌دار',
    subtitle:
      'توزیع یکنواخت حرارت با کفی چندلایه و دسته‌های پرچ‌شده، همراه با پشتیبانی و خدمات پس از فروش راکلند',
    ctaLabel: 'بررسی سرویس استیل Milano',
    targetProductId: 'rockland-steel-8pc',
    image: steelCookwareImg,
    gradientBg: 'from-[#18181b] via-[#1f2024] to-[#2e1415]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره و جهیزیه',
    title: 'سرویس‌های قابلمه',
    subtitle: 'مدل‌های گرانیتی و استیل ۱۸/۱۰',
    categoryId: 'cookware-sets',
    image: graniteCookwareImg,
    surfaceGradient: 'from-[#1f2024] via-[#27272a] to-[#3f1415]',
  },
  {
    id: 'quad-chafing',
    tag: 'میزبانی و پذیرایی',
    title: 'سوفله‌خوری و سرو گرم',
    subtitle: 'مدل‌های مستطیل، بیضی و دوقلو',
    categoryId: 'chafing-serving',
    image: ovalChafingImg,
    surfaceGradient: 'from-[#27272a] via-[#1f2024] to-[#2a2b30]',
  },
  {
    id: 'quad-pots',
    tag: 'پخت تخصصی',
    title: 'قابلمه چدنی و تابه وک',
    subtitle: 'حفظ طولانی حرارت و پخت یکنواخت',
    categoryId: 'pots-pans',
    image: wokPanSvg,
    surfaceGradient: 'from-[#18181b] via-[#2a2b30] to-[#451416]',
  },
  {
    id: 'quad-kettles',
    tag: 'نوشیدنی گرم',
    title: 'کتری و قوری استیل',
    subtitle: 'سوت‌دار با قوری سرامیکی',
    categoryId: 'kettles',
    image: kettleTeapotImg,
    surfaceGradient: 'from-[#242429] via-[#1f2024] to-[#18181b]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'rk-grandchef', name: 'GrandChef', subtitle: 'سرویس‌های گرانیتی چندپارچه' },
  { id: 'rk-milano', name: 'Milano Steel', subtitle: 'سرویس قابلمه استیل ۱۸/۱۰' },
  { id: 'rk-royal', name: 'Royal Buffet', subtitle: 'سوفله‌خوری مستطیل آینه‌ای' },
  { id: 'rk-heritage', name: 'Heritage Cast', subtitle: 'ظروف چدنی لعاب‌دار' },
  { id: 'rk-teatime', name: 'TeaTime', subtitle: 'ست کتری سوت‌دار و قوری' },
  { id: 'rk-twin', name: 'Twin Serve', subtitle: 'سوفله‌خوری دو مخزن' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'rk-classic-oval', name: 'Classic Oval', subtitle: 'سوفله‌خوری چینی و استیل' },
  { id: 'rk-hospitality', name: 'Hospitality', subtitle: 'سینی و ظروف سرو مهمانی' },
  { id: 'rk-cheftools', name: 'ChefTools', subtitle: 'ابزار سیلیکونی نسوز' },
  { id: 'rk-deepwok', name: 'Deep Wok', subtitle: 'تابه‌های عمیق نچسب' },
  { id: 'rk-classicboil', name: 'Classic Boil', subtitle: 'کتری استیل کفی کپسولی' },
  { id: 'rk-rockland', name: 'Rockland 1998', subtitle: 'اصالت، کیفیت و دوام' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cookware',
    title: 'سرویس‌های قابلمه راکلند',
    subtitle: 'چیدمان کامل پخت‌وپز از مدل‌های گرانیتی تا استیل ضدزنگ',
    categoryId: 'cookware-sets',
    image: steelCookwareImg,
  },
  {
    id: 'spot-chafing',
    title: 'دنیای سوفله‌خوری و پذیرایی',
    subtitle: 'سرو گرم و آراسته غذا در میهمانی‌ها و دورهمی‌ها',
    categoryId: 'chafing-serving',
    image: rectChafingImg,
  },
];
