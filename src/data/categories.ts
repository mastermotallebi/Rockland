export type CategoryId =
  | 'all'
  | 'cookware-sets'
  | 'pots-pans'
  | 'chafing-serving'
  | 'kettles'
  | 'kitchen-tools';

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
    description: 'نمایش تمام محصولات منتخب آشپزخانه، پخت‌وپز و پذیرایی راکلند',
  },
  {
    id: 'cookware-sets',
    title: 'سرویس قابلمه و پخت‌وپز',
    shortTitle: 'سرویس قابلمه',
    description: 'سرویس‌های چندپارچه گرانیتی و استیل ضدزنگ مناسب آشپزی روزمره و جهیزیه',
  },
  {
    id: 'pots-pans',
    title: 'قابلمه و تابه تک',
    shortTitle: 'قابلمه و تابه',
    description: 'قابلمه‌های چدنی لعاب‌دار، تابه‌های وک عمیق و ظروف پخت‌وپز تخصصی',
  },
  {
    id: 'chafing-serving',
    title: 'سوفله‌خوری و پذیرایی',
    shortTitle: 'سوفله‌خوری',
    description: 'ظروف سوفله‌خوری تک و دوقلو، سینی‌ها و ظروف سرو گرم برای میهمانی',
  },
  {
    id: 'kettles',
    title: 'کتری، قوری و دم‌نوش',
    shortTitle: 'کتری و قوری',
    description: 'کتری‌های سوت‌دار استیل و ست‌های کتری و قوری مدرن',
  },
  {
    id: 'kitchen-tools',
    title: 'ابزار و لوازم آشپزخانه',
    shortTitle: 'ابزار آشپزخانه',
    description: 'سرویس‌های کفگیر و ملاقه پایه‌دار و ملزومات کاربردی آشپزی',
  },
];
