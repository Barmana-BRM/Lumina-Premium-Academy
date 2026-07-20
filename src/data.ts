/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Course,
  SubscriptionPlan,
  LeaderboardEntry,
  WalletTransaction,
  Badge,
  LiveClass,
  DiscussionComment,
  Assignment,
  Quiz,
  GamificationState,
  SystemLog,
  Certificate
} from "./types";

export const CATEGORIES = [
  { id: "code", name: "برنامه‌نویسی و وب", nameEn: "Coding & Web", count: 18, icon: "Code2" },
  { id: "ai", name: "هوش مصنوعی و داده", nameEn: "AI & Data Science", count: 12, icon: "Cpu" },
  { id: "design", name: "طراحی محصول و UI/UX", nameEn: "Product Design", count: 15, icon: "Palette" },
  { id: "biz", name: "کسب‌وکار و دیجیتال مارکتینگ", nameEn: "Business & Marketing", count: 9, icon: "TrendingUp" },
  { id: "lang", name: "آموزش زبان‌های خارجه", nameEn: "Languages", count: 24, icon: "Globe2" },
];

export const COURSES: Course[] = [
  {
    id: "course-1",
    categoryId: "design",
    title: "مسترکلاس جامع طراحی رابط و تجربه کاربری (UI/UX)",
    titleFa: "مسترکلاس جامع طراحی رابط و تجربه کاربری (UI/UX)",
    description: "یادگیری عمیق اصول طراحی دیجیتال، فیگما، تفکر طراحی و تحقیقات کاربر در سطح بین‌المللی با پروژه‌های واقعی استرایپ و اپل.",
    descriptionFa: "یادگیری عمیق اصول طراحی دیجیتال، فیگما، تفکر طراحی و تحقیقات کاربر در سطح بین‌المللی با پروژه‌های واقعی استرایپ و اپل.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 1420,
    duration: "۲۴ ساعت و ۱۵ دقیقه",
    level: "Intermediate",
    progress: 65,
    price: 49,
    originalPrice: 120,
    instructor: {
      name: "سارا احمدی",
      nameFa: "سارا احمدی",
      role: "طراح ارشد محصول در گوگل",
      roleFa: "طراح ارشد محصول در گوگل",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      bioFa: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      rating: 4.9,
      studentsCount: 24500
    },
    requirements: [
      "آشنایی مقدماتی با ابزارهای طراحی عمومی",
      "سیستم کامپیوتری مناسب و اینترنت پرسرعت",
      "انگیزه و اشتیاق برای حل مسئله"
    ],
    requirementsFa: [
      "آشنایی مقدماتی با ابزارهای طراحی عمومی",
      "سیستم کامپیوتری مناسب و اینترنت پرسرعت",
      "انگیزه و اشتیاق برای حل مسئله"
    ],
    certificateAvailable: true,
    faq: [
      {
        q: "آیا این دوره مدرک معتبر دارد؟",
        qFa: "آیا این دوره مدرک معتبر دارد؟",
        a: "بله، پس از پایان موفقیت‌آمیز تمام جلسات و کوییزها، گواهینامه دیجیتال Lumina با کد رهگیری اختصاصی برای شما صادر می‌شود.",
        aFa: "بله، پس از پایان موفقیت‌آمیز تمام جلسات و کوییزها، گواهینامه دیجیتال Lumina با کد رهگیری اختصاصی برای شما صادر می‌شود."
      },
      {
        q: "آیا پشتیبانی برای تمرین‌ها وجود دارد؟",
        qFa: "آیا پشتیبانی برای تمرین‌ها وجود دارد؟",
        a: "بله، منتورهای دوره به صورت هفتگی تمرین‌های ارسالی شما را بررسی کرده و بازخوردهای اختصاصی و ویدیویی ارسال می‌کنند.",
        aFa: "بله، منتورهای دوره به صورت هفتگی تمرین‌های ارسالی شما را بررسی کرده و بازخوردهای اختصاصی و ویدیویی ارسال می‌کنند."
      }
    ],
    curriculum: [
      {
        id: "sec-1",
        title: "فصل اول: ذهنیت طراح و اصول اولیه",
        titleFa: "فصل اول: ذهنیت طراح و اصول اولیه",
        lessons: [
          {
            id: "l-1",
            title: "مقدمه‌ای بر دنیای طراحی دیجیتال",
            titleFa: "مقدمه‌ای بر دنیای طراحی دیجیتال",
            duration: "۱۲:۳۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            isCompleted: true,
            isLocked: false,
            notes: "در این جلسه با مفهوم اولیه UI/UX و تفاوت‌های آن آشنا می‌شویم.",
            transcript: "به مسترکلاس طراحی Lumina خوش آمدید. ما در این مسیر یادگیری به اصول پایه طراحی و چگونگی ایجاد ارزش می‌پردازیم..."
          },
          {
            id: "l-2",
            title: "تئوری رنگ‌ها و تایپوگرافی در رابط کاربری",
            titleFa: "تئوری رنگ‌ها و تایپوگرافی در رابط کاربری",
            duration: "۱۸:۴۵",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            isCompleted: true,
            isLocked: false,
            notes: "بررسی کنتراست، سیستم‌های ۸ پیکسلی، و ایجاد پالت رنگی حرفه‌ای.",
            transcript: "رنگ‌ها صرفاً جنبه زیبایی ندارند، بلکه هدایت‌کننده چشم کاربر و پیام‌رسان برند هستند..."
          }
        ]
      },
      {
        id: "sec-2",
        title: "فصل دوم: ابزارشناسی و کار با فیگما",
        titleFa: "فصل دوم: ابزارشناسی و کار با فیگما",
        lessons: [
          {
            id: "l-3",
            title: "آشنایی با محیط Figma و ابزارهای ترسیم",
            titleFa: "آشنایی با محیط Figma و ابزارهای ترسیم",
            duration: "۲۲:۱۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
            isCompleted: false,
            isLocked: false,
            notes: "راهنمای کاربری پنل‌های Figma و پیاده‌سازی اولین وایرفریم‌ها.",
            transcript: "فیگما امروزه استاندارد طلایی صنعت طراحی است. در این جلسه تمام گوشه و کنار این ابزار قدرتمند را فرا می‌گیریم..."
          },
          {
            id: "l-4",
            title: "کامپوننت‌ها و اتولایوت پیشرفته (Auto Layout 5.0)",
            titleFa: "کامپوننت‌ها و اتولایوت پیشرفته (Auto Layout 5.0)",
            duration: "۳۰:۱۵",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
            isCompleted: false,
            isLocked: true
          }
        ]
      }
    ]
  },
  {
    id: "course-2",
    categoryId: "code",
    title: "مسترکلاس توسعه فرانت‌اند مدرن با React 19 و Tailwind v4",
    titleFa: "مسترکلاس توسعه فرانت‌اند مدرن با React 19 و Tailwind v4",
    description: "برنامه‌نویسی وب را از صفر تا سطح جاب‌آفر بین‌المللی یاد بگیرید. تسلط کامل بر کامپوننت‌های مدرن، سیستم رندرینگ و انیمیشن‌های روان.",
    descriptionFa: "برنامه‌نویسی وب را از صفر تا سطح جاب‌آفر بین‌المللی یاد بگیرید. تسلط کامل بر کامپوننت‌های مدرن، سیستم رندرینگ و انیمیشن‌های روان.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 980,
    duration: "۳۲ ساعت",
    level: "Intermediate",
    progress: 10,
    price: 39,
    originalPrice: 99,
    instructor: {
      name: "دکتر امیر علوی",
      nameFa: "دکتر امیر علوی",
      role: "توسعه‌دهنده ارشد فرانت‌اند در Vercel",
      roleFa: "توسعه‌دهنده ارشد فرانت‌اند در Vercel",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "امیر از برنامه‌نویسان باسابقه و خالق چندین کتابخانه متن‌باز است که تخصص بالایی در ساده‌سازی مفاهیم سخت وب دارد.",
      bioFa: "امیر از برنامه‌نویسان باسابقه و خالق چندین کتابخانه متن‌باز است که تخصص بالایی در ساده‌سازی مفاهیم سخت وب دارد.",
      rating: 4.8,
      studentsCount: 18400
    },
    requirements: ["تسلط بر HTML و CSS مقدماتی", "آشنایی متوسط با مفاهیم جاوااسکریپت مدرن (ES6)"],
    requirementsFa: ["تسلط بر HTML و CSS مقدماتی", "آشنایی متوسط با مفاهیم جاوااسکریپت مدرن (ES6)"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c2-sec-1",
        title: "فصل اول: مبانی React 19 و اکوسیستم آن",
        titleFa: "فصل اول: مبانی React 19 و اکوسیستم آن",
        lessons: [
          {
            id: "l-201",
            title: "چرا React 19؟ بررسی قابلیت‌های جدید",
            titleFa: "چرا React 19؟ بررسی قابلیت‌های جدید",
            duration: "۱۵:۴۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
            isCompleted: true,
            isLocked: false
          },
          {
            id: "l-202",
            title: "آشنایی با State و Props به زبانی ساده",
            titleFa: "آشنایی با State و Props به زبانی ساده",
            duration: "۲۵:۱۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-3",
    categoryId: "ai",
    title: "مبانی و برنامه‌نویسی کاربردی هوش مصنوعی با Python",
    titleFa: "مبانی و برنامه‌نویسی کاربردی هوش مصنوعی با Python",
    description: "ورود به دنیای داغ هوش مصنوعی، یادگیری ماشین، و کار با مدل‌های زبانی بزرگ نظیر Gemini از طریق وب‌سرویس‌ها.",
    descriptionFa: "ورود به دنیای داغ هوش مصنوعی، یادگیری ماشین، و کار با مدل‌های زبانی بزرگ نظیر Gemini از طریق وب‌سرویس‌ها.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
    rating: 4.95,
    reviewsCount: 620,
    duration: "۱۸ ساعت",
    level: "Beginner",
    progress: 0,
    price: 59,
    originalPrice: 150,
    instructor: {
      name: "دکتر نیما راد",
      nameFa: "دکتر نیما راد",
      role: "دانشمند داده در DeepMind",
      roleFa: "دانشمند داده در DeepMind",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "نیما راد محقق حوزه یادگیری عمیق در تیم‌های کلاس جهانی است و تجربه فراوانی در پردازش زبان طبیعی دارد.",
      bioFa: "نیما راد محقق حوزه یادگیری عمیق در تیم‌های کلاس جهانی است و تجربه فراوانی در پردازش زبان طبیعی دارد.",
      rating: 5.0,
      studentsCount: 9200
    },
    requirements: ["دانش ریاضی متوسطه دبیرستان", "بدون نیاز به پیش‌زمینه برنامه‌نویسی"],
    requirementsFa: ["دانش ریاضی متوسطه دبیرستان", "بدون نیاز به پیش‌زمینه برنامه‌نویسی"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c3-sec-1",
        title: "فصل اول: معرفی هوش مصنوعی و راه‌اندازی پایتون",
        titleFa: "فصل اول: معرفی هوش مصنوعی و راه‌اندازی پایتون",
        lessons: [
          {
            id: "l-301",
            title: "آشنایی با تاریخچه و آینده هوش مصنوعی",
            titleFa: "آشنایی با تاریخچه و آینده هوش مصنوعی",
            duration: "۱۴:۲۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-4",
    categoryId: "code",
    title: "دوره جامع برنامه‌نویسی فلاتر (Flutter) از صفر تا صد",
    titleFa: "دوره جامع برنامه‌نویسی فلاتر (Flutter) از صفر تا صد",
    description: "توسعه اپلیکیشن‌های موبایل چندسکویی با فریم‌ورک قدرتمند فلاتر و زبان برنامه نویسی دارت.",
    descriptionFa: "توسعه اپلیکیشن‌های موبایل چندسکویی با فریم‌ورک قدرتمند فلاتر و زبان برنامه نویسی دارت.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 740,
    duration: "۴۵ ساعت",
    level: "Intermediate",
    progress: 0,
    price: 45,
    originalPrice: 110,
    instructor: {
      name: "مهندس رضا محمدی",
      nameFa: "مهندس رضا محمدی",
      role: "برنامه‌نویس ارشد فلاتر در دیجی‌کالا",
      roleFa: "برنامه‌نویس ارشد فلاتر در دیجی‌کالا",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "رضا عاشق فلاتر و معماری تمیز در کدهای موبایل است و سال‌هاست در پروژه‌های بزرگ صنعتی کد می‌زند.",
      bioFa: "رضا عاشق فلاتر و معماری تمیز در کدهای موبایل است و سال‌هاست در پروژه‌های بزرگ صنعتی کد می‌زند.",
      rating: 4.85,
      studentsCount: 11200
    },
    requirements: ["آشنایی با یکی از زبان‌های برنامه‌نویسی شی‌گرا", "آشنایی مقدماتی با مفاهیم وب"],
    requirementsFa: ["آشنایی با یکی از زبان‌های برنامه‌نویسی شی‌گرا", "آشنایی مقدماتی با مفاهیم وب"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c4-sec-1",
        title: "فصل اول: مقدمات زبان Dart و شی‌گرایی",
        titleFa: "فصل اول: مقدمات زبان Dart و شی‌گرایی",
        lessons: [
          {
            id: "l-401",
            title: "آشنایی با سینتکس زبان دارت و متغیرها",
            titleFa: "آشنایی با سینتکس زبان دارت و متغیرها",
            duration: "۱۸:۲۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-5",
    categoryId: "code",
    title: "مسترکلاس توسعه بک‌اند با Node.js و PostgreSQL",
    titleFa: "مسترکلاس توسعه بک‌اند با Node.js و PostgreSQL",
    description: "طراحی و توسعه سرورهای قدرتمند، APIهای مقیاس‌پذیر و پایگاه‌های داده رابطه‌ای پیشرفته.",
    descriptionFa: "طراحی و توسعه سرورهای قدرتمند، APIهای مقیاس‌پذیر و پایگاه‌های داده رابطه‌ای پیشرفته.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    rating: 4.85,
    reviewsCount: 520,
    duration: "۲۸ ساعت",
    level: "Advanced",
    progress: 0,
    price: 49,
    originalPrice: 130,
    instructor: {
      name: "مهندس ارسلان مرادی",
      nameFa: "مهندس ارسلان مرادی",
      role: "بک‌اند لید در اسنپ",
      roleFa: "بک‌اند لید در اسنپ",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "ارسلان در زمینه زیرساخت، توزیع بار، و پایگاه‌های داده ترافیک بالا تخصص دارد.",
      bioFa: "ارسلان در زمینه زیرساخت، توزیع بار، و پایگاه‌های داده ترافیک بالا تخصص دارد.",
      rating: 4.9,
      studentsCount: 7800
    },
    requirements: ["آشنایی متوسط با جاوااسکریپت و مفاهیم وب"],
    requirementsFa: ["آشنایی متوسط با جاوااسکریپت و مفاهیم وب"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c5-sec-1",
        title: "فصل اول: آشنایی با Node.js و فریم‌ورک Express",
        titleFa: "فصل اول: آشنایی با Node.js و فریم‌ورک Express",
        lessons: [
          {
            id: "l-501",
            title: "راه‌اندازی سرور وب با اکسپرس",
            titleFa: "راه‌اندازی سرور وب با اکسپرس",
            duration: "۱۴:۵۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-6",
    categoryId: "ai",
    title: "یادگیری ماشین و یادگیری عمیق کاربردی با TensorFlow",
    titleFa: "یادگیری ماشین و یادگیری عمیق کاربردی با TensorFlow",
    description: "پیاده‌سازی الگوریتم‌های هوش مصنوعی، بینایی ماشین، و پردازش زبان طبیعی روی پروژه‌های واقعی.",
    descriptionFa: "پیاده‌سازی الگوریتم‌های هوش مصنوعی، بینایی ماشین، و پردازش زبان طبیعی روی پروژه‌های واقعی.",
    image: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80",
    rating: 4.92,
    reviewsCount: 390,
    duration: "۳۵ ساعت",
    level: "Advanced",
    progress: 0,
    price: 69,
    originalPrice: 180,
    instructor: {
      name: "دکتر نیما راد",
      nameFa: "دکتر نیما راد",
      role: "دانشمند داده در DeepMind",
      roleFa: "دانشمند داده در DeepMind",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "نیما راد محقق حوزه یادگیری عمیق در تیم‌های کلاس جهانی است و تجربه فراوانی در پردازش زبان طبیعی دارد.",
      bioFa: "نیما راد محقق حوزه یادگیری عمیق در تیم‌های کلاس جهانی است و تجربه فراوانی در پردازش زبان طبیعی دارد.",
      rating: 5.0,
      studentsCount: 9200
    },
    requirements: ["تسلط بر پایتون مقدماتی", "ریاضیات جبر خطی مقدماتی"],
    requirementsFa: ["تسلط بر پایتون مقدماتی", "ریاضیات جبر خطی مقدماتی"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c6-sec-1",
        title: "فصل اول: شبکه‌های عصبی مصنوعی (ANN)",
        titleFa: "فصل اول: شبکه‌های عصبی مصنوعی (ANN)",
        lessons: [
          {
            id: "l-601",
            title: "ساخت اولین پرسپترون چند لایه در پایتون",
            titleFa: "ساخت اولین پرسپترون چند لایه در پایتون",
            duration: "۲۵:۰۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-7",
    categoryId: "design",
    title: "طراحی هویت بصری و دیزاین سیستم پیشرفته",
    titleFa: "طراحی هویت بصری و دیزاین سیستم پیشرفته",
    description: "یادگیری فرآیند اصولی ساخت برند بوک، دیزاین سیستم‌های مقیاس‌پذیر و استانداردهای طراحی محصول.",
    descriptionFa: "یادگیری فرآیند اصولی ساخت برند بوک، دیزاین سیستم‌های مقیاس‌پذیر و استانداردهای طراحی محصول.",
    image: "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80",
    rating: 4.96,
    reviewsCount: 460,
    duration: "۱۶ ساعت",
    level: "Advanced",
    progress: 0,
    price: 39,
    originalPrice: 99,
    instructor: {
      name: "سارا احمدی",
      nameFa: "سارا احمدی",
      role: "طراح ارشد محصول در گوگل",
      roleFa: "طراح ارشد محصول در گوگل",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      bioFa: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      rating: 4.9,
      studentsCount: 24500
    },
    requirements: ["آشنایی متوسط با ابزار فیگما (Figma)"],
    requirementsFa: ["آشنایی متوسط با ابزار فیگما (Figma)"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c7-sec-1",
        title: "فصل اول: مفاهیم بنیادی دیزاین سیستم",
        titleFa: "فصل اول: مفاهیم بنیادی دیزاین سیستم",
        lessons: [
          {
            id: "l-701",
            title: "تفاوت دیزاین سیستم، برندبوک و استایل گاید",
            titleFa: "تفاوت دیزاین سیستم، برندبوک و استایل گاید",
            duration: "۱۲:۱۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-8",
    categoryId: "biz",
    title: "استراتژی بازاریابی دیجیتال و رشد استارتاپ‌ها (Growth Hacking)",
    titleFa: "استراتژی بازاریابی دیجیتال و رشد استارتاپ‌ها (Growth Hacking)",
    description: "آموزش جامع کانال‌های بازاریابی، بهینه‌سازی نرخ تبدیل (CRO)، قیف فروش و تکنیک‌های خلق رشد جهشی.",
    descriptionFa: "آموزش جامع کانال‌های بازاریابی، بهینه‌سازی نرخ تبدیل (CRO)، قیف فروش و تکنیک‌های خلق رشد جهشی.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    rating: 4.75,
    reviewsCount: 310,
    duration: "۲۰ ساعت",
    level: "Beginner",
    progress: 0,
    price: 29,
    originalPrice: 89,
    instructor: {
      name: "دکتر مریم شریفی",
      nameFa: "دکتر مریم شریفی",
      role: "مدیر مارکتینگ در دیجیکالا کلاود",
      roleFa: "مدیر مارکتینگ در دیجیکالا کلاود",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "مریم فارغ‌التحصیل دانشگاه تهران و متخصص حوزه هک رشد و سئو است که ده‌ها استارتاپ را مشاوره داده است.",
      bioFa: "مریم فارغ‌التحصیل دانشگاه تهران و متخصص حوزه هک رشد و سئو است که ده‌ها استارتاپ را مشاوره داده است.",
      rating: 4.8,
      studentsCount: 4500
    },
    requirements: ["بدون نیاز به پیش‌زمینه فنی و مارکتینگ"],
    requirementsFa: ["بدون نیاز به پیش‌زمینه فنی و مارکتینگ"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c8-sec-1",
        title: "فصل اول: قیف فروش و مفاهیم هک رشد",
        titleFa: "فصل اول: قیف فروش و مفاهیم هک رشد",
        lessons: [
          {
            id: "l-801",
            title: "آشنایی با مدل قیف AARRR",
            titleFa: "آشنایی با مدل قیف AARRR",
            duration: "۱۶:۳۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-9",
    categoryId: "lang",
    title: "دوره پیشرفته زبان انگلیسی برای اهداف کاری (Business English)",
    titleFa: "دوره پیشرفته زبان انگلیسی برای اهداف کاری (Business English)",
    description: "تقویت مهارت‌های کلامی، نگارش ایمیل‌های رسمی، فن بیان در جلسات بین‌المللی و مصاحبه‌های شغلی.",
    descriptionFa: "تقویت مهارت‌های کلامی، نگارش ایمیل‌های رسمی، فن بیان در جلسات بین‌المللی و مصاحبه‌های شغلی.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    rating: 4.88,
    reviewsCount: 680,
    duration: "۲۲ ساعت",
    level: "Intermediate",
    progress: 0,
    price: 34,
    originalPrice: 79,
    instructor: {
      name: "استاد علی کریمی",
      nameFa: "استاد علی کریمی",
      role: "مدرس بین‌المللی آیلتس و تافل",
      roleFa: "مدرس بین‌المللی آیلتس و تافل",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "علی سال‌ها در کانادا به تدریس زبان مشغول بوده و متدهای نوینی در آموزش مکالمه شرکتی دارد.",
      bioFa: "علی سال‌ها در کانادا به تدریس زبان مشغول بوده و متدهای نوینی در آموزش مکالمه شرکتی دارد.",
      rating: 4.9,
      studentsCount: 15600
    },
    requirements: ["تسلط بر زبان انگلیسی در سطح متوسط (B1)"],
    requirementsFa: ["تسلط بر زبان انگلیسی در سطح متوسط (B1)"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c9-sec-1",
        title: "فصل اول: اصول مکاتبات رسمی کاری",
        titleFa: "فصل اول: اصول مکاتبات رسمی کاری",
        lessons: [
          {
            id: "l-901",
            title: "چگونه یک ایمیل رسمی تاثیرگذار بنویسیم؟",
            titleFa: "چگونه یک ایمیل رسمی تاثیرگذار بنویسیم؟",
            duration: "۱۸:۱۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-10",
    categoryId: "lang",
    title: "دوره مقدماتی زبان آلمانی - سطح A1 از صفر",
    titleFa: "دوره مقدماتی زبان آلمانی - سطح A1 از صفر",
    description: "شروع قدرتمند یادگیری آلمانی، تسلط بر تلفظ حروف، اعداد، گرامرهای اولیه و مکالمات روزمره ساده.",
    descriptionFa: "شروع قدرتمند یادگیری آلمانی، تسلط بر تلفظ حروف، اعداد، گرامرهای اولیه و مکالمات روزمره ساده.",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 250,
    duration: "۱۵ ساعت",
    level: "Beginner",
    progress: 0,
    price: 25,
    originalPrice: 69,
    instructor: {
      name: "سرکار خانم مینا عباسی",
      nameFa: "سرکار خانم مینا عباسی",
      role: "فارغ‌التحصیل از دانشگاه مونیخ",
      roleFa: "فارغ‌التحصیل از دانشگاه مونیخ",
      avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "مینا عباسی با ۸ سال اقامت تحصیلی و کاری در آلمان، گرامر را به ساده‌ترین شکل با زبان‌آموزان به اشتراک می‌گذارد.",
      bioFa: "مینا عباسی با ۸ سال اقامت تحصیلی و کاری در آلمان، گرامر را به ساده‌ترین شکل با زبان‌آموزان به اشتراک می‌گذارد.",
      rating: 4.85,
      studentsCount: 3200
    },
    requirements: ["بدون نیاز به پیش‌زمینه"],
    requirementsFa: ["بدون نیاز به پیش‌زمینه"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c10-sec-1",
        title: "فصل اول: الفبا، تلفظ‌ها و معرفی خود",
        titleFa: "فصل اول: الفبا، تلفظ‌ها و معرفی خود",
        lessons: [
          {
            id: "l-1001",
            title: "حروف الفبای آلمانی و تفاوت تلفظ‌ها",
            titleFa: "حروف الفبای آلمانی و تفاوت تلفظ‌ها",
            duration: "۱۵:۵۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-11",
    categoryId: "design",
    title: "طراحی تجربه کاربری موبایل و اصول ارگونومی نرم‌افزار",
    titleFa: "طراحی تجربه کاربری موبایل و اصول ارگونومی نرم‌افزار",
    description: "مطالعه ارگونومی دست انسان هنگام گرفتن موبایل، الگوهای تعاملی (Gestures) و معماری اطلاعات در صفحات لمسی.",
    descriptionFa: "مطالعه ارگونومی دست انسان هنگام گرفتن موبایل، الگوهای تعاملی (Gestures) و معماری اطلاعات در صفحات لمسی.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    rating: 4.95,
    reviewsCount: 330,
    duration: "۱۴ ساعت",
    level: "Intermediate",
    progress: 0,
    price: 35,
    originalPrice: 85,
    instructor: {
      name: "سارا احمدی",
      nameFa: "سارا احمدی",
      role: "طراح ارشد محصول در گوگل",
      roleFa: "طراح ارشد محصول در گوگل",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      bioFa: "سارا با بیش از ۱۰ سال سابقه طراحی در سیلیکون ولی، به شما کمک می‌کند تا وارد دنیای حرفه‌ای طراحی دیجیتال شوید.",
      rating: 4.9,
      studentsCount: 24500
    },
    requirements: ["آشنایی مقدماتی با مفاهیم طراحی رابط کاربری"],
    requirementsFa: ["آشنایی مقدماتی با مفاهیم طراحی رابط کاربری"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c11-sec-1",
        title: "فصل اول: نظریه Thumb Zone در گوشی‌های بزرگ",
        titleFa: "فصل اول: نظریه Thumb Zone در گوشی‌های بزرگ",
        lessons: [
          {
            id: "l-1101",
            title: "بررسی الگوهای گرفتن موبایل و منطقه در دسترس انگشت شست",
            titleFa: "بررسی الگوهای گرفتن موبایل و منطقه در دسترس انگشت شست",
            duration: "۱۸:۳۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  },
  {
    id: "course-12",
    categoryId: "code",
    title: "توسعه اپلیکیشن‌های اندروید با کاتلین (Kotlin) و جت‌پک کامپوز",
    titleFa: "توسعه اپلیکیشن‌های اندروید با کاتلین (Kotlin) و جت‌پک کامپوز",
    description: "کدنویسی بومی اندروید با مدرن‌ترین ابزارها، معماری‌های MVVM و رابط‌های کاربری واکنشی با Jetpack Compose.",
    descriptionFa: "کدنویسی بومی اندروید با مدرن‌ترین ابزارها، معماری‌های MVVM و رابط‌های کاربری واکنشی با Jetpack Compose.",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
    rating: 4.91,
    reviewsCount: 420,
    duration: "۳۸ ساعت",
    level: "Intermediate",
    progress: 0,
    price: 49,
    originalPrice: 120,
    instructor: {
      name: "دکتر امیر علوی",
      nameFa: "دکتر امیر علوی",
      role: "توسعه‌دهنده ارشد فرانت‌اند در Vercel",
      roleFa: "توسعه‌دهنده ارشد فرانت‌اند در Vercel",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "امیر از برنامه‌نویسان باسابقه و خالق چندین کتابخانه متن‌باز است که تخصص بالایی در ساده‌سازی مفاهیم سخت وب دارد.",
      bioFa: "امیر از برنامه‌نویسان باسابقه و خالق چندین کتابخانه متن‌باز است که تخصص بالایی در ساده‌سازی مفاهیم سخت وب دارد.",
      rating: 4.8,
      studentsCount: 18400
    },
    requirements: ["آشنایی مقدماتی با شی‌گرایی و منطق برنامه‌نویسی"],
    requirementsFa: ["آشنایی مقدماتی با شی‌گرایی و منطق برنامه‌نویسی"],
    certificateAvailable: true,
    faq: [],
    curriculum: [
      {
        id: "c12-sec-1",
        title: "فصل اول: آشنایی با قواعد زبان کاتلین",
        titleFa: "فصل اول: آشنایی با قواعد زبان کاتلین",
        lessons: [
          {
            id: "l-1201",
            title: "ویژگی‌های کلیدی Kotlin و ایمنی Null Safety",
            titleFa: "ویژگی‌های کلیدی Kotlin و ایمنی Null Safety",
            duration: "۲۰:۴۰",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
            isCompleted: false,
            isLocked: false
          }
        ]
      }
    ]
  }
];

export const QUIZ_DATA: Quiz[] = [
  {
    id: "quiz-1",
    title: "آزمون فصل اول: اصول اولیه UI/UX",
    titleFa: "آزمون فصل اول: اصول اولیه UI/UX",
    durationMinutes: 10,
    questions: [
      {
        id: "q-1-1",
        type: "multiple_choice",
        question: "کدام گزینه تعریف صحیح‌تری برای 'تجربه کاربری' (UX) است؟",
        questionFa: "کدام گزینه تعریف صحیح‌تری برای 'تجربه کاربری' (UX) است؟",
        options: [
          "احساسات، ادراک و پاسخ‌های کاربر هنگام تعامل با یک محصول دیجیتال",
          "نحوه چیدمان رنگ‌ها و ظاهر بصری دکمه‌ها و منوها",
          "سرعت لود شدن سرورها و بهینه‌سازی دیتابیس نرم‌افزار",
          "ایجاد کدهای فرانت‌اند با فریم‌ورک‌های مدرن"
        ],
        optionsFa: [
          "احساسات، ادراک و پاسخ‌های کاربر هنگام تعامل با یک محصول دیجیتال",
          "نحوه چیدمان رنگ‌ها و ظاهر بصری دکمه‌ها و منوها",
          "سرعت لود شدن سرورها و بهینه‌سازی دیتابیس نرم‌افزار",
          "ایجاد کدهای فرانت‌اند با فریم‌ورک‌های مدرن"
        ],
        correctAnswer: "احساسات، ادراک و پاسخ‌های کاربر هنگام تعامل با یک محصول دیجیتال"
      },
      {
        id: "q-1-2",
        type: "matching",
        question: "رابطه‌ها و مفاهیم زیر را به یکدیگر وصل کنید.",
        questionFa: "رابطه‌ها و مفاهیم زیر را به یکدیگر وصل کنید.",
        correctAnswer: "Wireframe -> Low Fidelity, Figma -> Design Tool, Contrast -> Accessibility",
        matchingPairs: [
          { left: "Wireframe", right: "Low Fidelity", leftFa: "وایرفریم", rightFa: "طراحی کلی و کم‌جزئیات" },
          { left: "Figma", right: "Design Tool", leftFa: "فیگما", rightFa: "ابزار طراحی رابط کاربری" },
          { left: "Contrast", right: "Accessibility", leftFa: "کنتراست رنگی", rightFa: "دسترسی‌پذیری افراد کم‌بینا" }
        ]
      },
      {
        id: "q-1-3",
        type: "fill_blank",
        question: "برای طراحی بر اساس سیستم استاندارد ۸ پیکسلی، اندازه دکمه‌ها باید مضربی از عدد ___ باشد.",
        questionFa: "برای طراحی بر اساس سیستم استاندارد ۸ پیکسلی، اندازه دکمه‌ها باید مضربی از عدد ___ باشد.",
        correctAnswer: "8"
      }
    ]
  }
];

export const ASSIGNMENTS: Assignment[] = [
  {
    id: "assign-1",
    title: "پروژه تمرینی اول: طراحی وایرفریم اپلیکیشن سفارش غذا",
    titleFa: "پروژه تمرینی اول: طراحی وایرفریم اپلیکیشن سفارش غذا",
    description: "لطفاً یک وایرفریم با جزئیات پایین (Low-Fi) برای صفحه اصلی یک برنامه سفارش غذا طراحی کرده و فایل خروجی PDF یا عکس آن را آپلود کنید.",
    descriptionFa: "لطفاً یک وایرفریم با جزئیات پایین (Low-Fi) برای صفحه اصلی یک برنامه سفارش غذا طراحی کرده و فایل خروجی PDF یا عکس آن را آپلود کنید.",
    dueDate: "۳ روز مانده",
    status: "Pending"
  },
  {
    id: "assign-2",
    title: "طراحی پالت رنگی و پکیج دکمه‌های دیزاین سیستم",
    titleFa: "طراحی پالت رنگی و پکیج دکمه‌های دیزاین سیستم",
    description: "یک دیزاین سیستم کوچک با رنگ‌های اصلی، فرعی، دکمه‌های فعال، هاور و غیرفعال طراحی و لینک فیگمای خود را قرار دهید.",
    descriptionFa: "یک دیزاین سیستم کوچک با رنگ‌های اصلی، فرعی، دکمه‌های فعال، هاور و غیرفعال طراحی و لینک فیگمای خود را قرار دهید.",
    dueDate: "تحویل داده شده",
    status: "Graded",
    grade: "۱۹.۵ از ۲۰",
    feedback: "عالی بود! کنتراست دکمه‌های ثانویه بسیار دقیق رعایت شده است. فقط سایه دکمه‌های معلق را کمی نرم‌تر کنید."
  }
];

export const DISCUSSIONS: DiscussionComment[] = [
  {
    id: "comment-1",
    userName: "مهران راد",
    userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80",
    role: "Student",
    content: "سلام وقت بخیر، آیا در طراحی اتولایوت نسخه جدید فیگما، امکان Wrap کردن خودکار آیتم‌ها هم وجود دارد؟ یا باید به صورت دستی جابجا کنیم؟",
    date: "۲ ساعت پیش",
    likes: 8,
    likedByMe: false,
    replies: [
      {
        id: "comment-1-1",
        userName: "سارا احمدی",
        userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80",
        role: "Mentor",
        content: "سلام مهران جان! بله، خوشبختانه از نسخه Auto Layout 4.0 به بعد قابلیت Wrap اضافه شده است. کافیست در تنظیمات جهت چینش، روی آیکون فلش خمیده (Wrap) کلیک کنی تا با تغییر عرض کانتینر، آیتم‌ها خودکار به ردیف بعد منتقل شوند.",
        date: "۱ ساعت پیش",
        likes: 12,
        likedByMe: true,
        replies: []
      }
    ]
  },
  {
    id: "comment-2",
    userName: "آرزو کریمی",
    userAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&h=80&q=80",
    role: "Student",
    content: "من این فصل را تازه شروع کردم و کیفیت تدریس فوق‌العاده است. پروژه‌های عملی واقعاً کمک‌کننده هستند.",
    date: "دیروز",
    likes: 4,
    replies: []
  }
];

export const LIVE_CLASSES: LiveClass[] = [
  {
    id: "live-1",
    title: "کارگاه پرسش و پاسخ رفع اشکال و کریتیک وایرفریم‌ها",
    titleFa: "کارگاه پرسش و پاسخ رفع اشکال و کریتیک وایرفریم‌ها",
    instructorName: "سارا احمدی",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80",
    date: "امروز",
    startTime: "۱۹:۳۰",
    duration: "۱ ساعت و نیم",
    countdownSeconds: 5400, // 1.5 hours left
    isLive: true
  },
  {
    id: "live-2",
    title: "معرفی هوش مصنوعی در فیگما و پلاگین‌های مدرن سال ۲۰۲۶",
    titleFa: "معرفی هوش مصنوعی در فیگما و پلاگین‌های مدرن سال ۲۰۲۶",
    instructorName: "دکتر نیما راد",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80",
    date: "فردا",
    startTime: "۱۸:۰۰",
    duration: "۱ ساعت",
    countdownSeconds: 90000,
    isLive: false
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    courseTitle: "دوره جامع طراحی رابط و تجربه کاربری (UI/UX)",
    courseTitleFa: "دوره جامع طراحی رابط و تجربه کاربری (UI/UX)",
    recipientName: "کاربر لومینا",
    recipientNameFa: "کاربر لومینا",
    issuedDate: "۱۴۰۵/۰۴/۱۸ (July 2026)",
    credentialId: "LMA-9831-UX9",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://lumina.academy/verify/LMA-9831-UX9"
  }
];

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { id: "lead-1", name: "امیرحسین رضایی", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&h=80&q=80", xp: 4850, level: 24, rank: 1, isFriend: false },
  { id: "lead-2", name: "نازنین باقری", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&h=80&q=80", xp: 4200, level: 21, rank: 2, isFriend: true },
  { id: "lead-3", name: "شما (کاربر)", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80", xp: 3950, level: 18, rank: 3, isFriend: false },
  { id: "lead-4", name: "سینا مهدوی", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80", xp: 3710, level: 17, rank: 4, isFriend: true },
  { id: "lead-5", name: "زهرا حسینی", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80", xp: 3500, level: 16, rank: 5, isFriend: false }
];

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
  { id: "tx-1", type: "purchase", amount: 49, date: "۱۴۰۵/۰۴/۱۰", title: "خرید مسترکلاس جامع طراحی رابط و تجربه کاربری UI/UX", titleFa: "خرید مسترکلاس جامع طراحی رابط و تجربه کاربری UI/UX", status: "Success" },
  { id: "tx-2", type: "subscription", amount: 15, date: "۱۴۰۵/۰۳/۱۵", title: "اشتراک ویژه ماهیانه Lumina Premium", titleFa: "اشتراک ویژه ماهیانه Lumina Premium", status: "Success" },
  { id: "tx-3", type: "refund", amount: 29, date: "۱۴۰۵/۰۲/۲۰", title: "استرداد وجه دوره عکاسی مقدماتی دیجیتال", titleFa: "استرداد وجه دوره عکاسی مقدماتی دیجیتال", status: "Success" }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "plan-monthly",
    name: "اشتراک طلایی ماهیانه",
    nameFa: "اشتراک طلایی ماهیانه",
    priceMonthly: 15,
    priceYearly: 180,
    features: [
      "دسترسی کامل به آرشیو تمام دوره‌ها",
      "امکان حضور در وبینارهای زنده هفتگی",
      "پشتیبانی و کریتیک تمرین‌ها توسط اساتید",
      "دریافت گواهینامه رسمی به نام خودتان"
    ],
    featuresFa: [
      "دسترسی کامل به آرشیو تمام دوره‌ها",
      "امکان حضور در وبینارهای زنده هفتگی",
      "پشتیبانی و کریتیک تمرین‌ها توسط اساتید",
      "دریافت گواهینامه رسمی به نام خودتان"
    ]
  },
  {
    id: "plan-yearly",
    name: "اشتراک الماس سالانه (به صرفه ترین)",
    nameFa: "اشتراک الماس سالانه (به صرفه ترین)",
    priceMonthly: 9,
    priceYearly: 108,
    popular: true,
    features: [
      "۴۰٪ تخفیف نسبت به اشتراک ماهیانه",
      "دسترسی نامحدود به بیش از ۱۰۰ دوره تخصصی",
      "منتورینگ اختصاصی در طول دوره‌ها",
      "عضویت در کانال دیسکورد ویژه نخبگان",
      "گواهینامه‌های فیزیکی ارسالی به آدرس شما"
    ],
    featuresFa: [
      "۴۰٪ تخفیف نسبت به اشتراک ماهیانه",
      "دسترسی نامحدود به بیش از ۱۰۰ دوره تخصصی",
      "منتورینگ اختصاصی در طول دوره‌ها",
      "عضویت در کانال دیسکورد ویژه نخبگان",
      "گواهینامه‌های فیزیکی ارسالی به آدرس شما"
    ]
  }
];

export const BADGES: Badge[] = [
  { id: "badge-1", name: "پیشتاز یادگیری", nameFa: "پیشتاز یادگیری", description: "به مدت ۷ روز متوالی مطالعه داشته‌اید.", descriptionFa: "به مدت ۷ روز متوالی مطالعه داشته‌اید.", icon: "Flame", unlockedAt: "۱۴۰۵/۰۴/۰۱" },
  { id: "badge-2", name: "کد نویس متبحر", nameFa: "کد نویس متبحر", description: "اولین پروژه تمرینی کدنویسی خود را با موفقیت ارسال کردید.", descriptionFa: "اولین پروژه تمرینی کدنویسی خود را با موفقیت ارسال کردید.", icon: "Cpu", unlockedAt: "۱۴۰۵/۰۴/۰۵" },
  { id: "badge-3", name: "قهرمان کوییز", nameFa: "قهرمان کوییز", description: "در یک کوییز نمره کامل ۱۰۰٪ کسب کرده‌اید.", descriptionFa: "در یک کوییز نمره کامل ۱۰۰٪ کسب کرده‌اید.", icon: "Trophy", unlockedAt: "۱۴۰۵/۰۴/۰۸" },
  { id: "badge-4", name: "سخنگوی برتر", nameFa: "سخنگوی برتر", description: "بیش از ۵ پاسخ مفید در بخش گفتگوها ثبت کرده‌اید.", descriptionFa: "بیش از ۵ پاسخ مفید در بخش گفتگوها ثبت کرده‌اید.", icon: "MessageSquare" }
];

export const INITIAL_GAMIFICATION: GamificationState = {
  xp: 3950,
  coins: 450,
  level: 18,
  streak: 9,
  dailyGoalProgress: 80,
  missionsCompleted: ["miss-1"]
};

export const MISSIONS = [
  { id: "miss-1", title: "قهرمان پایداری", titleFa: "قهرمان پایداری", desc: "۹ روز پی‌در‌پی ورود به برنامه برای مطالعه", xp: 150, progress: 100 },
  { id: "miss-2", title: "آزمون‌گر شجاع", titleFa: "آزمون‌گر شجاع", desc: "کامل کردن اولین آزمون یا مینی کوییز فصل", xp: 50, progress: 33 },
  { id: "miss-3", title: "تعامل اجتماعی", titleFa: "تعامل اجتماعی", desc: "ثبت دیدگاه یا پاسخ در تالار گفتگو", xp: 40, progress: 0 }
];

export const SYSTEM_LOGS: SystemLog[] = [
  { id: "log-1", timestamp: "10:24:15", level: "info", message: "User azmpayalife@gmail.com logged in successfully. Token refreshed." },
  { id: "log-2", timestamp: "10:25:30", level: "info", message: "Course 'UI/UX Masterclass' progress updated to 65% for student." },
  { id: "log-3", timestamp: "10:28:12", level: "info", message: "Certificate LMA-9831-UX9 dynamically signed and rendered in PDF." },
  { id: "log-4", timestamp: "10:30:05", level: "warning", message: "API Latency threshold exceeded on /api/discuss/comment (420ms)." }
];

export const STORIES = [
  { id: "story-1", name: "موفقیت آیدا", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80", title: "چگونه طراح گوگل شدم؟", duration: "۱۵ ثانیه", media: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=400&q=80" },
  { id: "story-2", name: "کدنویسی فردا", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80", title: "تحول با React 19", duration: "۱۲ ثانیه", media: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80" },
  { id: "story-3", name: "رویداد زنده", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80", title: "جلسه کریتیک وایرفریم", duration: "۲۰ ثانیه", media: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=400&q=80" }
];
