import type { CategoryId } from './categories';

import graniteCookwareImg from '../assets/images/product_granite_cookware_1797253276163.jpg';
import steelCookwareImg from '../assets/images/product_steel_cookware_1797253276440.jpg';
import rectChafingImg from '../assets/images/product_rect_chafing_1797253276414.jpg';
import ovalChafingImg from '../assets/images/product_oval_chafing_1797253278683.jpg';
import kettleTeapotImg from '../assets/images/product_kettle_teapot_1797253278315.jpg';

import castIronPotSvg from '../assets/images/product_cast_iron_pot.svg';
import wokPanSvg from '../assets/images/product_wok_pan.svg';
import doubleChafingSvg from '../assets/images/product_double_chafing.svg';
import servingTraySetSvg from '../assets/images/product_serving_tray_set.svg';
import utensilSetSvg from '../assets/images/product_utensil_set.svg';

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
    id: 'rockland-granite-10pc',
    title: 'سرویس قابلمه گرانیتی ۱۰ پارچه راکلند مدل GrandChef',
    englishModel: 'Rockland GrandChef 10-Piece Set',
    brandName: 'Rockland',
    categoryId: 'cookware-sets',
    categoryLabel: 'سرویس قابلمه و پخت‌وپز',
    image: graniteCookwareImg,
    gallery: [graniteCookwareImg, wokPanSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'منتخب جهیزیه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس پخت‌وپز ۱۰ پارچه با پوشش نچسب گرانیتی چندلایه، درب شیشه‌ای پیرکس و دسته‌های ارگونومیک استیل.',
    fullDescription:
      'مدل نمونه GrandChef برای نمایش تنوع رنگ و تعداد پارچه سرویس‌های گرانیتی راکلند طراحی شده است. بدنه آلومینیوم دایکاست با توزیع یکنواخت حرارت، درب‌های شیشه‌ای سوپاپ‌دار و دسته‌های پرچ‌شده مقاوم، آشپزی روزمره و مهمانی‌ها را ساده‌تر و دلپذیرتر می‌کند. مشخصات و موجودی درج‌شده در این صفحه جنبه نمایشی دارد.',
    variants: [
      {
        id: 'gc-charcoal-10pc',
        label: 'ذغالی گرانیتی · ۱۰ پارچه',
        colorName: 'ذغالی گرانیتی',
        colorHex: '#3f3f46',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '10 پارچه (سایز ۲۰، ۲۴، ۲۸ + تابه)',
        price: 12800000,
        originalPrice: 14500000,
        stock: 9,
        image: graniteCookwareImg,
      },
      {
        id: 'gc-graphite-12pc',
        label: 'طوسی دودی · ۱۲ پارچه',
        colorName: 'طوسی دودی',
        colorHex: '#64748b',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '12 پارچه کامل جهیزیه',
        price: 15400000,
        originalPrice: 17200000,
        stock: 5,
        image: graniteCookwareImg,
      },
      {
        id: 'gc-obsidian-10pc',
        label: 'مشکی مات · ۱۰ پارچه',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '10 پارچه (سایز ۲۰، ۲۴، ۲۸ + تابه)',
        price: 13100000,
        stock: 0,
        image: graniteCookwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'آلومینیوم دایکاست با پوشش نچسب گرانیتی چندلایه' },
      { label: 'جنس درب', value: 'شیشه پیرکس حرارت‌دیده با سوپاپ خروج بخار و حلقه استیل' },
      { label: 'سایز قابلمه‌ها', value: 'قطر ۲۰، ۲۴ و ۲۸ سانتی‌متر به همراه شیرجوش و تابه دو دسته' },
      { label: 'سازگاری حرارتی', value: 'اجاق گاز، برقی، سرامیکی و القایی (Induction)' },
      { label: 'شست‌وشو', value: 'قابلیت شست‌وشوی آسان با دست و ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'چه اقلامی در نسخه ۱۰ پارچه نمونه قرار دارد؟',
        answer:
          'در این چیدمان نمونه، سه قابلمه در سایزهای ۲۰، ۲۴ و ۲۸، یک تابه دیواره بلند و یک تابه تک‌دسته به همراه درب‌های شیشه‌ای متناظر در نظر گرفته شده است.',
      },
      {
        question: 'آیا دسته‌ها هنگام پخت طولانی روی شعله داغ می‌شوند؟',
        answer:
          'طراحی ارگونومیک دسته‌ها به گونه‌ای است که انتقال حرارت از بدنه به محل گرفتن دست به حداقل برسد؛ با این حال استفاده از دستگیره در حرارت بالا توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'rockland-steel-8pc',
    title: 'سرویس قابلمه استیل ۱۸/۱۰ راکلند ۸ پارچه مدل Milano',
    englishModel: 'Rockland Milano Steel 8-Piece',
    brandName: 'Rockland',
    categoryId: 'cookware-sets',
    categoryLabel: 'سرویس قابلمه و پخت‌وپز',
    image: steelCookwareImg,
    gallery: [steelCookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس پخت‌وپز استیل ضدزنگ مات با کفی چندلایه چدنی‌استیل و درب‌های شیشه‌ای شفاف.',
    fullDescription:
      'سرویس Milano Steel با بدنه استیل برس‌خورده و کفی ضخیم کپسولی برای پخت یکنواخت خورشت، سوپ و برنج بدون تغییر طعم غذا طراحی شده است. ظاهر کلاسیک استیل برای استفاده طولانی‌مدت در آشپزخانه‌های خانگی کاملاً ماندگار است. اطلاعات این کالا جهت پیش‌نمایش نمونه تنظیم شده است.',
    variants: [
      {
        id: 'milano-matte-8pc',
        label: 'استیل مات · ۸ پارچه',
        colorName: 'استیل مات',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '8 پارچه (۳ قابلمه + شیرجوش)',
        price: 11200000,
        originalPrice: 12600000,
        stock: 11,
        image: steelCookwareImg,
      },
      {
        id: 'milano-mirror-10pc',
        label: 'استیل آینه‌ای · ۱۰ پارچه',
        colorName: 'استیل آینه‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '10 پارچه کامل + تابه استیل',
        price: 13900000,
        stock: 4,
        image: steelCookwareImg,
      },
    ],
    specs: [
      { label: 'آلیاژ بدنه (نمونه)', value: 'استیل ضدزنگ گرید ۱۸/۱۰' },
      { label: 'ساختار کفی', value: 'کفی چندلایه کپسولی برای پخش سریع و یکنواخت گرما' },
      { label: 'اتصال دسته‌ها', value: 'دسته‌های استیل پرچ‌شده مقاوم در برابر حرارت فر' },
      { label: 'درجه‌بندی داخلی', value: 'دارای خط‌کش اندازه لیتر در دیواره داخلی' },
    ],
    faqs: [
      {
        question: 'مزیت سرویس استیل نسبت به مدل‌های نچسب چیست؟',
        answer:
          'ظروف استیل ۱۸/۱۰ بدون نگرانی از خط‌وخش قاشق فلزی، طول عمر بسیار بالایی دارند و برای پخت خورشت‌ها، آبگوشت و پاستا گزینه‌ای ماندگار محسوب می‌شوند.',
      },
    ],
  },
  {
    id: 'rockland-chafing-rect',
    title: 'سوفله‌خوری مستطیل استیل راکلند مدل Royal Buffet',
    englishModel: 'Rockland Royal Buffet Chafing Dish',
    brandName: 'Rockland',
    categoryId: 'chafing-serving',
    categoryLabel: 'سوفله‌خوری و پذیرایی',
    image: rectChafingImg,
    gallery: [rectChafingImg, doubleChafingSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پذیرایی ویژه',
    bestSellerRank: 3,
    shortDescription:
      'ظرف سوفله‌خوری مستطیل استیل آینه‌ای با درب شیشه‌ای، پایه مقاوم و جایگاه وارمر شمعی.',
    fullDescription:
      'ظرف سوفله‌خوری Royal Buffet برای گرم‌نگه‌داشتن غذاهای اصلی، برنج و خوراک‌ها روی میز پذیرایی و بوفه خانگی طراحی شده است. مخزن استیل جداشونده، درب شیشه‌ای برای مشاهده داخل ظرف بدون باز کردن درب و جایگاه شمع وارمر در زیر پایه از اجزای این محصول نمونه است.',
    variants: [
      {
        id: 'royal-steel-35',
        label: 'استیل آینه‌ای · ۳.۵ لیتر',
        colorName: 'استیل آینه‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'ظرفیت مخزن',
        optionValue: '3.5 لیتر (تک مخزن مستطیل)',
        price: 4950000,
        originalPrice: 5600000,
        stock: 14,
        image: rectChafingImg,
      },
      {
        id: 'royal-gold-45',
        label: 'استیل با پایه طلایی · ۴.۵ لیتر',
        colorName: 'استیل و طلایی',
        colorHex: '#d97706',
        optionGroupLabel: 'ظرفیت مخزن',
        optionValue: '4.5 لیتر (مجلسی بزرگ)',
        price: 5850000,
        stock: 6,
        image: rectChafingImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه و پایه (نمونه)', value: 'استیل ضدزنگ با پرداخت آینه‌ای' },
      { label: 'درب', value: 'شیشه پیرکس شفاف با دستگیره استیل' },
      { label: 'منبع گرمایش', value: 'جایگاه شمع وارمر / ژل آتش‌زا در بخش زیرین پایه' },
      { label: 'نوع کاربری', value: 'سرو و گرم‌نگه‌داشتن غذا در مهمانی و میز بوفه' },
    ],
    faqs: [
      {
        question: 'آیا مخزن داخلی برای شست‌وشو از پایه جدا می‌شود؟',
        answer:
          'بله، ظرف اصلی به‌راحتی از اسکلت پایه جدا شده و پس از مهمانی به‌صورت مستقل قابل شست‌وشو است.',
      },
    ],
  },
  {
    id: 'rockland-chafing-oval',
    title: 'سوفله‌خوری بیضی چینی و استیل راکلند مدل Classic Oval',
    englishModel: 'Rockland Classic Oval Warmer',
    brandName: 'Rockland',
    categoryId: 'chafing-serving',
    categoryLabel: 'سوفله‌خوری و پذیرایی',
    image: ovalChafingImg,
    gallery: [ovalChafingImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ظرف سوفله‌خوری بیضی با پیرکس چینی سفید، استند منحنی استیل و دو جایگاه شمع وارمر.',
    fullDescription:
      'مدل Classic Oval ترکیبی از ظرف چینی مقاوم در برابر حرارت و استند ظریف استیل است که جلوه‌ای کلاسیک به میز شام و پذیرایی می‌بخشد. مناسب برای سرو سوپ، لازانیا، خوراک مرغ و پیش‌غذاهای گرم. اطلاعات نمایش‌داده‌شده در این پیش‌نمایش نمونه است.',
    variants: [
      {
        id: 'oval-white-32',
        label: 'چینی سفید و استیل · ۳.۲ لیتر',
        colorName: 'سفید و استیل',
        colorHex: '#f1f5f9',
        optionGroupLabel: 'ظرفیت و ابعاد',
        optionValue: '3.2 لیتر · ۳۸ سانتی‌متر',
        price: 3950000,
        originalPrice: 4480000,
        stock: 16,
        image: ovalChafingImg,
      },
      {
        id: 'oval-cream-40',
        label: 'کرم صدفی و استیل · ۴ لیتر',
        colorName: 'کرم صدفی',
        colorHex: '#e7e5e4',
        optionGroupLabel: 'ظرفیت و ابعاد',
        optionValue: '4 لیتر · ۴۲ سانتی‌متر',
        price: 4550000,
        stock: 7,
        image: ovalChafingImg,
      },
    ],
    specs: [
      { label: 'جنس کاسه داخلی (نمونه)', value: 'چینی سفید مقاوم در برابر شوک حرارتی ملایم' },
      { label: 'جنس استند', value: 'استیل ضدزنگ با دو عدد جاشمعی تعبیه‌شده' },
      { label: 'قابلیت قرارگیری در فر', value: 'بخش چینی بدون استند قابل استفاده در فر' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان ظرف چینی را مستقیم از فر روی استند استیل قرار داد؟',
        answer:
          'در این طراحی نمونه، کاسه چینی جداشونده است و پس از آماده‌سازی غذا می‌توان آن را روی پایه گرم‌کن قرار داد.',
      },
    ],
  },
  {
    id: 'rockland-kettle-set',
    title: 'ست کتری سوت‌دار استیل و قوری سرامیکی راکلند مدل TeaTime',
    englishModel: 'Rockland TeaTime Kettle & Teapot',
    brandName: 'Rockland',
    categoryId: 'kettles',
    categoryLabel: 'کتری، قوری و دم‌نوش',
    image: kettleTeapotImg,
    gallery: [kettleTeapotImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کتری استیل مات ۳.۵ لیتری با سوت اعلام جوش و قوری سرامیکی با دسته نسوز عایق حرارت.',
    fullDescription:
      'ست کتری و قوری TeaTime با الهام از طراحی مدرن روی‌گازی ساخته شده است تا هم جوش‌آوردن آب سریع باشد و هم دم‌کشیدن چای در قوری سرامیکی طعم اصیل خود را حفظ کند. کفی چدنی کتری حرارت را یکنواخت منتقل می‌کند.',
    variants: [
      {
        id: 'teatime-white',
        label: 'استیل مات با قوری سفید · ۳.۵ لیتر',
        colorName: 'سفید و استیل',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'ظرفیت کتری',
        optionValue: 'کتری 3.5L + قوری 1.1L',
        price: 3650000,
        originalPrice: 4200000,
        stock: 15,
        image: kettleTeapotImg,
      },
      {
        id: 'teatime-charcoal',
        label: 'استیل مات با قوری مشکی · ۳.۵ لیتر',
        colorName: 'ذغالی و استیل',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت کتری',
        optionValue: 'کتری 3.5L + قوری 1.1L',
        price: 3780000,
        stock: 8,
        image: kettleTeapotImg,
      },
    ],
    specs: [
      { label: 'حجم کتری (نمونه)', value: '۳.۵ لیتر با نشانگر حداکثر آب' },
      { label: 'جنس قوری', value: 'چینی سرامیکی با صافی استیل داخلی' },
      { label: 'دسته و درب', value: 'باکالیت عایق حرارت با پوشش نرم ضدلغزش' },
      { label: 'ایمنی', value: 'مجهز به مکانیزم سوت در دهانه کتری' },
    ],
    faqs: [
      {
        question: 'آیا قوری به‌صورت جداگانه روی کتری محکم قرار می‌گیرد؟',
        answer:
          'بله، نشیمنگاه دهانه بالایی کتری متناسب با پایه قوری طراحی شده تا هنگام جابه‌جایی لق نزند.',
      },
    ],
  },
  {
    id: 'rockland-cast-iron-24',
    title: 'قابلمه چدنی لعاب‌دار راکلند سایز ۲۴ مدل Heritage',
    englishModel: 'Rockland Heritage Cast Iron 24cm',
    brandName: 'Rockland',
    categoryId: 'pots-pans',
    categoryLabel: 'قابلمه و تابه تک',
    image: castIronPotSvg,
    gallery: [castIronPotSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'قابلمه چدنی سنگین با روکش لعاب براق مقاوم، ایده‌آل برای پخت آرام، خورشت و نان خانگی.',
    fullDescription:
      'قابلمه چدنی Heritage به دلیل حفظ طولانی‌مدت حرارت و انتقال ملایم گرما از کف و دیواره‌ها، برای غذاهای اصیل ایرانی و پخت آرام گزینه‌ای بی‌رقیب است. رنگ لعاب قرمز و سرمه‌ای آن می‌تواند مستقیماً از اجاق به سفره منتقل شود.',
    variants: [
      {
        id: 'heritage-crimson-24',
        label: 'قرمز اناری · سایز ۲۴',
        colorName: 'قرمز اناری',
        colorHex: '#dc2626',
        optionGroupLabel: 'قطر دهانه',
        optionValue: '24 سانتی‌متر (۴.۲ لیتر)',
        price: 5400000,
        originalPrice: 6100000,
        stock: 7,
        image: castIronPotSvg,
      },
      {
        id: 'heritage-navy-28',
        label: 'سرمه‌ای تیره · سایز ۲۸',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'قطر دهانه',
        optionValue: '28 سانتی‌متر (۶.۱ لیتر)',
        price: 6850000,
        stock: 3,
        image: castIronPotSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'چدن ریخته‌گری با پوشش لعاب چندلایه' },
      { label: 'تحمل حرارتی در فر', value: 'تا ۲۴۰ درجه سانتی‌گراد همراه با دستگیره استیل درب' },
      { label: 'ساختار درب', value: 'درب سنگین با برجستگی‌های بازگشت رطوبت غذا' },
    ],
    faqs: [
      {
        question: 'چگونه از لعاب قابلمه چدنی مراقبت کنیم؟',
        answer:
          'پیش از شست‌وشو اجازه دهید قابلمه کاملاً هم‌دمای محیط شود و از اسکاچ نرم و قاشق چوبی یا سیلیکونی استفاده کنید.',
      },
    ],
  },
  {
    id: 'rockland-wok-28',
    title: 'تابه وک عمیق گرانیتی درب‌شیشه‌ای راکلند سایز ۲۸',
    englishModel: 'Rockland Deep Wok 28cm',
    brandName: 'Rockland',
    categoryId: 'pots-pans',
    categoryLabel: 'قابلمه و تابه تک',
    image: wokPanSvg,
    gallery: [wokPanSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'تابه وک دیواره بلند با پوشش نچسب گرانیتی، دسته طرح چوب نسوز و درب شیشه‌ای.',
    fullDescription:
      'تابه وک ۲۸ سانتی‌متری راکلند برای تفت‌دادن سریع، سرخ‌کردن با حداقل روغن و آماده‌سازی سس و غذاهای آسیایی و خاورمیانه‌ای طراحی شده است. دیواره عمیق آن از پاشش روغن به اطراف جلوگیری می‌کند.',
    variants: [
      {
        id: 'wok-black-28',
        label: 'ذغالی با دسته طرح چوب · ۲۸ سانتی‌متر',
        colorName: 'ذغالی',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '28 سانتی‌متر با درب شیشه‌ای',
        price: 2680000,
        originalPrice: 3150000,
        stock: 18,
        image: wokPanSvg,
      },
      {
        id: 'wok-gray-32',
        label: 'طوسی گرانیتی · ۳۲ سانتی‌متر',
        colorName: 'طوسی گرانیتی',
        colorHex: '#6b7280',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '32 سانتی‌متر خانوادگی',
        price: 3240000,
        stock: 9,
        image: wokPanSvg,
      },
    ],
    specs: [
      { label: 'پوشش داخلی (نمونه)', value: 'گرانیت نچسب فاقد مواد مضر PFOA' },
      { label: 'عمق تابه', value: '۹.۵ سانتی‌متر با لبه ضدچکه' },
      { label: 'دسته', value: 'دسته اصلی عایق حرارت + دسته کمکی روبه‌رو' },
    ],
    faqs: [
      {
        question: 'آیا تابه وک همراه با درب شیشه‌ای عرضه می‌شود؟',
        answer: 'بله، در این مدل نمونه درب پیرکس دارای سوپاپ بخار همراه تابه قرار دارد.',
      },
    ],
  },
  {
    id: 'rockland-chafing-twin',
    title: 'سوفله‌خوری دوقلو دو مخزن استیل راکلند مدل Twin Serve',
    englishModel: 'Rockland Twin Serve Dual Chafing',
    brandName: 'Rockland',
    categoryId: 'chafing-serving',
    categoryLabel: 'سوفله‌خوری و پذیرایی',
    image: doubleChafingSvg,
    gallery: [doubleChafingSvg, rectChafingImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'سوفله‌خوری دوقلو با دو مخزن مستقل ۲ لیتری، دستگیره‌های طلایی و استند یکپارچه.',
    fullDescription:
      'وقتی در مهمانی دو نوع خورشت یا دو مدل خوراک را هم‌زمان سرو می‌کنید، مدل Twin Serve با دو کاسه مجزا و دو شمع وارمر مجزا فضای میز را منظم نگه می‌دارد و گرمای هر بخش را جداگانه حفظ می‌کند.',
    variants: [
      {
        id: 'twin-serve-std',
        label: 'استیل با دستگیره طلایی · دو مخزن ۲ لیتری',
        colorName: 'استیل و طلایی',
        colorHex: '#d97706',
        optionGroupLabel: 'ساختار مخزن',
        optionValue: '2 عدد مخزن ۲ لیتری مستقل',
        price: 6450000,
        originalPrice: 7100000,
        stock: 10,
        image: doubleChafingSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت کلی (نمونه)', value: '۴ لیتر در دو مخزن جداگانه ۲ لیتری' },
      { label: 'جنس مخزن‌ها', value: 'چینی سفید با قابلیت جداسازی کامل' },
      { label: 'گرمایش', value: 'دو جایگاه شمع وارمر زیر هر مخزن' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان هر مخزن را به‌صورت تکی روشن نگه داشت؟',
        answer: 'بله، دو جاشمعی زیر هر ظرف مستقل از هم هستند.',
      },
    ],
  },
  {
    id: 'rockland-serving-tray',
    title: 'ست سینی و کاسه‌های پذیرایی راکلند ۴ پارچه مدل Hospitality',
    englishModel: 'Rockland Hospitality Tray Set',
    brandName: 'Rockland',
    categoryId: 'chafing-serving',
    categoryLabel: 'سوفله‌خوری و پذیرایی',
    image: servingTraySetSvg,
    gallery: [servingTraySetSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ست سینی بیضی استیل آینه‌ای همراه با سه ظرف چینی درب‌دار و روباز برای سرو دسر، ترشی و پیش‌غذا.',
    fullDescription:
      'مجموعه Hospitality برای تکمیل چیدمان میز پذیرایی و هماهنگی کامل با ظروف سوفله‌خوری راکلند طراحی شده است. سینی استیل با دسته‌های راحت و کاسه‌های چینی سفید، سرو مخلفات کنار غذا را آراسته و کاربردی می‌کند.',
    variants: [
      {
        id: 'hospitality-4pc',
        label: 'سینی استیل + ۳ کاسه چینی',
        colorName: 'نقره‌ای و سفید',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد اجزا',
        optionValue: '4 پارچه پذیرایی',
        price: 2890000,
        originalPrice: 3300000,
        stock: 14,
        image: servingTraySetSvg,
      },
    ],
    specs: [
      { label: 'اقلام مجموعه (نمونه)', value: '۱ عدد سینی استیل بیضی + ۳ عدد ظرف چینی' },
      { label: 'طول سینی', value: '۴۰ سانتی‌متر با لبه‌های بلند' },
      { label: 'شست‌وشو', value: 'کاسه‌های چینی قابل شست‌وشو در ماشین ظرفشویی' },
    ],
    faqs: [
      {
        question: 'آیا برای سرو آجیل و شیرینی نیز مناسب است؟',
        answer: 'بله، هم برای سرو کنار غذا (سالاد، ماست، ترشی) و هم برای پذیرایی عصرانه کاربرد دارد.',
      },
    ],
  },
  {
    id: 'rockland-utensils-7pc',
    title: 'سرویس کفگیر و ملاقه ۷ پارچه پایه‌دار راکلند مدل ChefTools',
    englishModel: 'Rockland ChefTools 7-Piece Stand',
    brandName: 'Rockland',
    categoryId: 'kitchen-tools',
    categoryLabel: 'ابزار و لوازم آشپزخانه',
    image: utensilSetSvg,
    gallery: [utensilSetSvg],
    hasVariants: false,
    shortDescription:
      'ست ۶ ابزار کاربردی پخت‌وپز سیلیکونی مقاوم به حرارت همراه با پایه گردان استیل رومیزی.',
    fullDescription:
      'برای محافظت از پوشش گرانیتی قابلمه‌ها و تابه‌ها، استفاده از ابزار سیلیکونی استاندارد ضروری است. ست ChefTools راکلند شامل کفگیر، ملاقه، ملاقه اسپاگتی، کفگیر شیاردار، قاشق سرو و هم‌زن روی یک پایه سنگین رومیزی است.',
    variants: [
      {
        id: 'cheftools-7pc',
        label: 'مشکی و قرمز راکلند · ۷ پارچه',
        colorName: 'مشکی و قرمز',
        colorHex: '#e51213',
        optionGroupLabel: 'مجموعه کامل',
        optionValue: '6 ابزار + پایه استیل گردان',
        price: 1950000,
        stock: 22,
        image: utensilSetSvg,
      },
    ],
    specs: [
      { label: 'متریال سری (نمونه)', value: 'سیلیکون بهداشتی مقاوم تا ۲۲۰ درجه سانتی‌گراد' },
      { label: 'محافظت از ظروف', value: 'عدم ایجاد خط‌وخش روی سطوح گرانیتی و تفلون' },
      { label: 'پایه نگهدارنده', value: 'پایه استیل ضدلغزش با چرخش ۳۶۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا ابزارها بوی غذا را به خود می‌گیرند؟',
        answer: 'سیلیکون یکپارچه بدون درز طراحی شده تا نظافت آسان باشد و بو و رنگ غذا باقی نماند.',
      },
    ],
  },
  {
    id: 'rockland-kettle-steel-classic',
    title: 'کتری سوت‌دار استیل تک راکلند مدل Classic Boil',
    englishModel: 'Rockland Classic Boil 3L',
    brandName: 'Rockland',
    categoryId: 'kettles',
    categoryLabel: 'کتری، قوری و دم‌نوش',
    image: kettleTeapotImg,
    gallery: [kettleTeapotImg],
    hasVariants: false,
    shortDescription:
      'کتری تک ۳ لیتری استیل ضدزنگ با کفی کپسولی سریع‌جوش و سوت هشدار روی دهانه.',
    fullDescription:
      'اگر به دنبال یک کتری خوش‌ساخت و بادوام برای استفاده روزمره روی اجاق گاز یا القایی هستید، مدل Classic Boil با حجم ۳ لیتر و دسته خوش‌دست، گزینه‌ای جمع‌وجور و کاربردی برای آشپزخانه است.',
    variants: [
      {
        id: 'classic-boil-3l',
        label: 'استیل برس‌خورده · ۳ لیتر',
        colorName: 'استیل برس‌خورده',
        colorHex: '#94a3b8',
        optionGroupLabel: 'حجم مخزن',
        optionValue: '3 لیتر تک',
        price: 2290000,
        stock: 13,
        image: kettleTeapotImg,
      },
    ],
    specs: [
      { label: 'حجم (نمونه)', value: '۳ لیتر' },
      { label: 'کفی', value: 'کفی ۳ لایه چسبیده جهت انتقال یکنواخت حرارت' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ با پرداخت مات' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
