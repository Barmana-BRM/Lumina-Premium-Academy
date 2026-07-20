/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import {
  Palette,
  Type,
  Maximize,
  Compass,
  Zap,
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles
} from "lucide-react";

interface DesignSystemDocsProps {
  darkMode: boolean;
  isRtl: boolean;
}

export default function DesignSystemDocs({ darkMode, isRtl }: DesignSystemDocsProps) {
  const [selectedColor, setSelectedColor] = React.useState<string | null>(null);

  const colors = [
    { name: "Primary (آبی اصلی)", hex: "#2563EB", desc: "رنگ اصلی برند، جهت دکمه‌های CTA و وضعیت‌های انتخابی اصلی.", tw: "bg-blue-600" },
    { name: "Secondary (بنفش)", hex: "#7C3AED", desc: "رنگ فرعی، نشان‌دهنده دستاوردها، مسیرهای پریمیوم و امتیازها.", tw: "bg-violet-600" },
    { name: "Accent (فیروزه‌ای)", hex: "#06B6D4", desc: "رنگ تأکیدی جهت پاداش‌ها، رتبه‌بندی‌ها و المان‌های گیمیفیکیشن.", tw: "bg-cyan-500" },
    { name: "Success (سبز موفقیت)", hex: "#22C55E", desc: "پایان کوییز، ارسال موفق تمرین، دریافت گواهینامه.", tw: "bg-green-500" },
    { name: "Warning (زرد هشدار)", hex: "#F59E0B", desc: "ضرب‌الاجل تکالیف، اشتراک رو به پایان.", tw: "bg-amber-500" },
    { name: "Danger (قرمز خطا)", hex: "#EF4444", desc: "آزمون ناموفق، خطای اعتبارسنجی ورودی‌ها.", tw: "bg-red-500" },
  ];

  const typography = [
    { level: "Display", size: "text-4xl", weight: "font-extrabold", desc: "سربرگ‌های بزرگ خوش‌آمدگویی یا اسپلش‌اسکرین", sample: "لومینا آکادمی" },
    { level: "Headline", size: "text-2xl", weight: "font-bold", desc: "عنوان‌های اصلی فصول و دسته‌بندی‌ها", sample: "مسترکلاس جامع رابط کاربری" },
    { level: "Title", size: "text-lg", weight: "font-semibold", desc: "کارت‌ها، دکمه‌ها و عناصر برجسته", sample: "شروع فصل جدید" },
    { level: "Body", size: "text-sm", weight: "font-normal", desc: "توضیحات دروس، دیدگاه‌ها و سوالات", sample: "فیگما استاندارد صنعتی امروز است." },
    { level: "Caption", size: "text-xs", weight: "font-medium text-gray-500", desc: "کپشن‌ها، زمان ویدیوها و آمار حاشیه‌ای", sample: "مدت زمان: ۱۲ دقیقه" },
  ];

  return (
    <div className={`space-y-10 ${isRtl ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div className="border-b border-gray-100 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 dark:bg-slate-800 text-blue-600 rounded-2xl">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {isRtl ? "دیزاین سیستم Lumina Pro" : "Lumina Pro Design System"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {isRtl 
                ? "کتابخانه اجزا، پالت رنگی، انیمیشن‌ها و کدهای توکن منطبق بر Flutter 2026"
                : "UI Components, color tokens, typography & animation presets compatible with Flutter"}
            </p>
          </div>
        </div>
      </div>

      {/* 1. Color System */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
          <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
          {isRtl ? "سیستم رنگ‌بندی (Color Tokens)" : "Color Tokens System"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colors.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedColor(c.hex)}
              className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 premium-shadow cursor-pointer flex gap-4 items-center"
            >
              <div className={`w-12 h-12 rounded-xl ${c.tw} shrink-0 shadow-inner`} />
              <div className="space-y-1">
                <div className="font-semibold text-sm text-gray-900 dark:text-white">{c.name}</div>
                <div className="font-mono text-xs text-blue-600 font-bold">{c.hex}</div>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. Typography */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
          <span className="w-2 h-6 bg-violet-600 rounded-full"></span>
          {isRtl ? "سلسله مراتب تایپوگرافی (Typography Hierarchy)" : "Typography Hierarchy"}
        </h2>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 p-6 space-y-6 premium-shadow">
          {typography.map((t, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-50 dark:border-slate-800/50 pb-4 last:border-b-0 last:pb-0 gap-3">
              <div className="space-y-1">
                <span className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 rounded-md font-mono">
                  {t.level}
                </span>
                <p className="text-xs text-gray-400 mt-1">{t.desc}</p>
              </div>
              <div className={`${t.size} ${t.weight} text-gray-950 dark:text-white`}>
                {t.sample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Radius & Shadows & Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Radius & Border Guidelines */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
            <span className="w-2 h-6 bg-cyan-500 rounded-full"></span>
            {isRtl ? "گوشه‌های نرم (Border Radius: 20px)" : "Border Radius Presets"}
          </h2>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 space-y-4 premium-shadow flex flex-col justify-center">
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 bg-blue-50 dark:bg-slate-800/50 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-xs font-mono text-blue-600 rounded-[20px] font-bold">
                R=20px
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-sm text-gray-900 dark:text-white">طراحی با استانداردهای مدرن اپل</div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  بر طبق دستورالعمل‌های Human Interface شرکت Apple، تمامی کارت‌های تعاملی، بنرها و دیالوگ‌ها باید دارای شعاع انحنای ۲۰ پیکسل (rounded-xl در Tailwind سفارشی) باشند تا احساس نرمی، لوکس بودن و صمیمیت برند حفظ گردد.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Shadow Presets */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
            <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
            {isRtl ? "سایه‌های معلق (Shadow Tokens)" : "Shadow Tokenization"}
          </h2>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 space-y-4 premium-shadow flex flex-col justify-center">
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-xl premium-shadow-lg border border-gray-50 dark:border-slate-800 flex items-center justify-center text-xs text-gray-500 dark:text-slate-400 font-semibold text-center p-2">
                سایه نرم چند لایه
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-sm text-gray-900 dark:text-white">سایه‌های طبیعی و چند‌مرحله‌ای</div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  ما از سایه‌های تخت استفاده نمی‌کنیم. سایه‌های لومینا با گستردگی بالا، شفافیت بسیار ملایم (۳٪ تا ۵٪) و چند لایه پیاده‌سازی می‌شوند تا حس عمق و سه‌بعدی زیبایی بر روی پس‌زمینه FAFAFA ایجاد نمایند.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Components Demo */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
          <span className="w-2 h-6 bg-pink-500 rounded-full"></span>
          {isRtl ? "اجزای پیش‌نمایش زنده (Interactive Playground)" : "Live Components Demo"}
        </h2>
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 p-6 space-y-8 premium-shadow">
          {/* Buttons showcase */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-slate-400">۱. استایل‌های دکمه (Buttons)</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-2.5 bg-brand-primary hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-all duration-300 transform active:scale-95 premium-shadow">
                دکمه اصلی (Primary CTA)
              </button>
              <button className="px-6 py-2.5 bg-brand-secondary hover:bg-violet-700 text-white font-semibold rounded-xl text-sm transition-all duration-300 transform active:scale-95 premium-shadow">
                دکمه فرعی (Secondary CTA)
              </button>
              <button className="px-6 py-2.5 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300 font-semibold rounded-xl text-sm transition-all duration-300">
                دکمه مرزی (Outline Button)
              </button>
              <button className="px-6 py-2.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-600 dark:text-slate-300 font-semibold rounded-xl text-sm transition-all duration-300">
                غیرفعال / حاشیه‌ای
              </button>
            </div>
          </div>

          {/* Alert States showcase */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-slate-400">۲. جعبه‌های پیام و وضعیت (Alert States)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-success shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-400">موفقیت‌آمیز</div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-500">پاسخ کوییز صحیح بود! +۲۰ امتیاز XP دریافت کردید.</p>
                </div>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-2xl flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-brand-warning shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-amber-800 dark:text-amber-400">ضرب‌الاجل تکلیف</div>
                  <p className="text-[11px] text-amber-600 dark:text-amber-500">تنها ۳ روز برای ارسال تمرین فصل دوم فرصت دارید.</p>
                </div>
              </div>

              <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 rounded-2xl flex items-start gap-3">
                <XCircle className="w-5 h-5 text-brand-danger shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-400">خطای دسترسی</div>
                  <p className="text-[11px] text-rose-600 dark:text-rose-500">این ویدیو قفل است. ابتدا جلسه قبلی را با موفقیت تمام کنید.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Flutter Engine Code Translation Token */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-slate-200 flex items-center gap-2">
          <span className="w-2 h-6 bg-slate-700 dark:bg-slate-300 rounded-full"></span>
          {isRtl ? "کدهای توکن فلاتر (Flutter DesignTokens Code)" : "Flutter Code Translation"}
        </h2>
        <div className="bg-slate-900 rounded-xl p-5 font-mono text-xs text-slate-300 space-y-3 leading-relaxed overflow-x-auto relative">
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] rounded">Dart / Flutter</div>
          <p className="text-slate-500">// Lumina Premium Theme Configuration for Flutter developers</p>
          <pre>{`class LuminaTheme {
  static const Color primary = Color(0xFF2563EB);
  static const Color secondary = Color(0xFF7C3AED);
  static const Color accent = Color(0xFF06B6D4);
  static const Color success = Color(0xFF22C55E);
  static const Color warning = Color(0xFFF59E0B);
  static const Color danger = Color(0xFFEF4444);
  
  static const Color backgroundLight = Color(0xFFFAFAFA);
  static const Color surfaceLight = Color(0xFFFFFFFF);
  static const Color borderLight = Color(0xFFE5E7EB);
  
  static const double cardRadius = 20.0;
  
  static BoxDecoration cardDecoration = BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(cardRadius),
    boxShadow: [
      BoxShadow(
        color: Colors.black.withOpacity(0.03),
        blurRadius: 20,
        offset: const Offset(0, 4),
      )
    ],
  );
}`}</pre>
        </div>
      </section>
    </div>
  );
}
