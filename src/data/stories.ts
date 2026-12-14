import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'cookware'
  | 'chafing'
  | 'steel'
  | 'oval'
  | 'kettle'
  | 'castiron'
  | 'wok'
  | 'utensils';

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
    id: 'story-granite',
    title: 'سرویس گرانیتی',
    icon: 'cookware',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس ۱۰ و ۱۲ پارچه گرانیتی راکلند',
        caption: 'بدنه دایکاست با پوشش نچسب چندلایه، مناسب پخت روزمره و چیدمان جهیزیه.',
        accentLabel: 'پخت‌وپز مدرن',
        targetProductId: 'rockland-granite-10pc',
        gradientClass: 'from-[#18181b] via-[#3f1517] to-[#18181b]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ ذغالی، طوسی و مشکی مات',
        caption: 'انتخاب رنگ و تعداد پارچه در صفحه محصول با نمایش دقیق موجودی نمونه.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'rockland-granite-10pc',
        gradientClass: 'from-[#27272a] via-[#7f1d1d] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-chafing-rect',
    title: 'سوفله مستطیل',
    icon: 'chafing',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سوفله‌خوری استیل آینه‌ای Royal Buffet',
        caption: 'درب شیشه‌ای، پایه مقاوم و جایگاه وارمر برای حفظ دمای غذا روی میز مهمانی.',
        accentLabel: 'پذیرایی و بوفه',
        targetProductId: 'rockland-chafing-rect',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#450a0a]',
      },
    ],
  },
  {
    id: 'story-steel',
    title: 'سرویس استیل',
    icon: 'steel',
    slides: [
      {
        id: 'st-3-1',
        headline: 'سرویس قابلمه استیل ۱۸/۱۰ راکلند',
        caption: 'کفی چندلایه کپسولی برای توزیع یکنواخت حرارت و دوام مادام‌العمر در آشپزخانه.',
        accentLabel: 'مدل Milano Steel',
        targetProductId: 'rockland-steel-8pc',
        gradientClass: 'from-[#18181b] via-[#334155] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-chafing-oval',
    title: 'سوفله بیضی',
    icon: 'oval',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سوفله‌خوری چینی و استیل Classic Oval',
        caption: 'کاسه چینی جداشونده با دو جایگاه شمع وارمر، زیبا برای سرو خوراک و سوپ.',
        accentLabel: 'میزبانی آراسته',
        targetProductId: 'rockland-chafing-oval',
        gradientClass: 'from-[#27272a] via-[#450a0a] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-kettle',
    title: 'کتری و قوری',
    icon: 'kettle',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست کتری سوت‌دار و قوری سرامیکی راکلند',
        caption: 'طراحی هماهنگ استیل مات و قوری چینی با دسته‌های نسوز عایق حرارت.',
        accentLabel: 'لحظه‌های چای',
        targetProductId: 'rockland-kettle-set',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#3f1517]',
      },
    ],
  },
  {
    id: 'story-cast-iron',
    title: 'چدن لعاب‌دار',
    icon: 'castiron',
    slides: [
      {
        id: 'st-6-1',
        headline: 'قابلمه چدنی لعاب‌دار Heritage',
        caption: 'حفظ یکنواخت گرما برای جاافتادن خورشت‌ها، با رنگ قرمز اناری و سرمه‌ای.',
        accentLabel: 'پخت آرام و اصیل',
        targetProductId: 'rockland-cast-iron-24',
        gradientClass: 'from-[#450a0a] via-[#7f1d1d] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-wok',
    title: 'تابه وک عمیق',
    icon: 'wok',
    slides: [
      {
        id: 'st-7-1',
        headline: 'تابه وک نچسب ۲۸ و ۳۲ سانتی‌متر',
        caption: 'دیواره بلند ضدپاشش همراه با درب شیشه‌ای پیرکس و دسته طرح چوب.',
        accentLabel: 'آشپزی سریع',
        targetProductId: 'rockland-wok-28',
        gradientClass: 'from-[#18181b] via-[#27272a] to-[#18181b]',
      },
    ],
  },
  {
    id: 'story-utensils',
    title: 'ابزار آشپزی',
    icon: 'utensils',
    slides: [
      {
        id: 'st-8-1',
        headline: 'سرویس کفگیر و ملاقه ۷ پارچه پایه‌دار',
        caption: 'سیلیکون بهداشتی مقاوم در برابر حرارت، بدون ایجاد خط‌وخش روی ظروف گرانیتی.',
        accentLabel: 'مراقبت از قابلمه',
        targetProductId: 'rockland-utensils-7pc',
        gradientClass: 'from-[#27272a] via-[#7f1d1d] to-[#18181b]',
      },
    ],
  },
];
