/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  Lock,
  Chrome,
  Apple,
  Fingerprint,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface AuthScreensProps {
  darkMode: boolean;
  isRtl: boolean;
  onAuthComplete: (userData: { email: string; name: string }) => void;
}

export default function AuthScreens({ darkMode, isRtl, onAuthComplete }: AuthScreensProps) {
  const [stage, setStage] = React.useState<"splash" | "onboarding" | "login">("splash");
  const [onboardingIndex, setOnboardingIndex] = React.useState(0);

  // Form states
  const [loginMethod, setLoginMethod] = React.useState<"email" | "otp">("email");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [otpCode, setOtpCode] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);

  // Validation & feedback state
  const [errorMsg, setErrorMsg] = React.useState("");
  const [successMsg, setSuccessMsg] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // Automatically transition Splash to Onboarding after 2.5s
  React.useEffect(() => {
    if (stage === "splash") {
      const timer = setTimeout(() => {
        setStage("onboarding");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const onboardingSlides = [
    {
      title: "یادگیری فردا، همین امروز",
      titleEn: "Learn Tomorrow, Today",
      desc: "مسیرهای یادگیری مدرن، پویا و هوشمند در سطح استانداردهای جهانی با دسترسی به برترین اساتید سیلیکون‌ولی.",
      descEn: "Modern, dynamic and smart learning paths at world-class standards with access to Silicon Valley mentors.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "آموزش لذت‌بخش و گیمیفای شده",
      titleEn: "Gamified Learning Experience",
      desc: "با تکمیل دروس روزانه، کسب XP و سکه، باز کردن مدال‌های افتخار و رقابت در جدول نخبگان، انگیزه یادگیری خود را حفظ کنید.",
      descEn: "Keep your motivation high by completing daily lessons, earning XP & coins, unlocking achievement badges, and climbing the leaderboard.",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "پشتیبان هوشمند هوش مصنوعی ۲۴/۷",
      titleEn: "AI Tutor Assistance 24/7",
      desc: "کتابیار و پشتیبان اختصاصی لومینا (قدرت گرفته از Gemini) در تمام طول شبانه‌روز آماده رفع اشکال، تحلیل تکالیف و کدهای شماست.",
      descEn: "Lumina's dedicated AI assistant (powered by Gemini) is ready 24/7 to solve your complex homework and analyze your codes.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "گواهینامه‌های معتبر و امن بین‌المللی",
      titleEn: "Secure Global Certifications",
      desc: "پس از پایان هر دوره، گواهینامه معتبر دیجیتال مجهز به کد رهگیری اختصاصی و QR Code جهت تایید هویت و اشتراک در لینکدین دریافت کنید.",
      descEn: "Upon course completion, receive an official digital certificate embedded with a tracking ID and dynamic QR code for easy LinkedIn sharing.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const handleNextOnboarding = () => {
    if (onboardingIndex < onboardingSlides.length - 1) {
      setOnboardingIndex(prev => prev + 1);
    } else {
      setStage("login");
    }
  };

  const handleSkipOnboarding = () => {
    setStage("login");
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (loginMethod === "email") {
      if (!email || !password) {
        setErrorMsg("لطفاً آدرس ایمیل و کلمه عبور خود را وارد نمایید.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("کلمه عبور باید حداقل شامل ۶ کاراکتر باشد.");
        return;
      }
    } else {
      if (!phone) {
        setErrorMsg("لطفاً شماره موبایل خود را وارد کنید.");
        return;
      }
      if (otpSent && !otpCode) {
        setErrorMsg("لطفاً کد تأیید ارسال شده را وارد نمایید.");
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (loginMethod === "otp" && !otpSent) {
        setOtpSent(true);
        setSuccessMsg("کد تأیید ۴ رقمی به شماره شما پیامک شد (کد نمونه: ۱۲۳۴).");
      } else {
        // Successful login mock
        setSuccessMsg("خوش آمدید! ورود موفقیت‌آمیز بود.");
        setTimeout(() => {
          onAuthComplete({
            email: email || "student@lumina.pro",
            name: email ? email.split("@")[0] : "کاربر لومینا"
          });
        }, 1000);
      }
    }, 1200);
  };

  const handleOAuthMock = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(`اتصال به حساب ${provider} برقرار شد. خوش آمدید!`);
      setTimeout(() => {
        onAuthComplete({
          email: `${provider.toLowerCase()}User@lumina.pro`,
          name: `${provider} Student`
        });
      }, 1000);
    }, 1000);
  };

  return (
    <div className={`w-full min-h-screen flex items-center justify-center bg-[#FAFAFA] dark:bg-[#0F172A] p-4 font-sans ${isRtl ? "rtl" : "ltr"}`}>
      
      {/* Container Card */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[20px] border border-gray-100 dark:border-slate-800/80 premium-shadow-lg overflow-hidden relative min-h-[600px] flex flex-col justify-between">
        
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: SPLASH */}
          {stage === "splash" && (
            <motion.div
              key="splash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center p-8 space-y-6 text-center my-auto"
            >
              {/* Animated Logo */}
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0] 
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4, 
                  ease: "easeInOut" 
                }}
                className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-sm"
              >
                <Sparkles className="w-8 h-8" />
              </motion.div>

              <div className="space-y-1">
                <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-950 dark:text-white">
                  Lumina.ed
                </h1>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  {isRtl ? "روشن • فراتر از یادگیری" : "Light • Beyond Learning"}
                </p>
              </div>

              {/* Progress Loading Bar */}
              <div className="w-40 h-1 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="h-full bg-brand-primary"
                />
              </div>

              {/* Version */}
              <div className="absolute bottom-6 text-[10px] text-gray-400 dark:text-slate-500 font-mono">
                {isRtl ? "نسخه ۳.۲.۰ • آگوست ۲۰۲۶" : "v3.2.0 • August 2026"}
              </div>
            </motion.div>
          )}

          {/* STAGE 2: ONBOARDING */}
          {stage === "onboarding" && (
            <motion.div
              key="onboarding"
              initial={{ opacity: 0, x: isRtl ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRtl ? -100 : 100 }}
              className="flex-1 flex flex-col justify-between p-6"
            >
              {/* Skip header */}
              <div className="flex justify-between items-center text-xs">
                <span className="px-2.5 py-1 bg-gray-50 dark:bg-slate-800 text-gray-500 font-mono font-bold rounded-lg">
                  {onboardingIndex + 1} / {onboardingSlides.length}
                </span>
                <button 
                  onClick={handleSkipOnboarding}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 font-bold uppercase tracking-wider"
                >
                  {isRtl ? "رد کردن" : "Skip"}
                </button>
              </div>

              {/* Main Onboarding Visual & Text */}
              <div className="my-auto py-6 space-y-6">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-sm relative border border-gray-150 dark:border-slate-800">
                  <img 
                    src={onboardingSlides[onboardingIndex].image} 
                    alt="Onboarding Visual" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent pointer-events-none" />
                </div>

                <div className="space-y-2 text-center">
                  <h2 className="text-2xl font-serif font-bold text-gray-950 dark:text-white tracking-tight">
                    {isRtl ? onboardingSlides[onboardingIndex].title : onboardingSlides[onboardingIndex].titleEn}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed px-2">
                    {isRtl ? onboardingSlides[onboardingIndex].desc : onboardingSlides[onboardingIndex].descEn}
                  </p>
                </div>
              </div>

              {/* Onboarding Navigation Footer */}
              <div className="flex justify-between items-center">
                {/* Progression Dots */}
                <div className="flex gap-1.5">
                  {onboardingSlides.map((_, i) => (
                    <span 
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        onboardingIndex === i ? "w-6 bg-brand-primary" : "w-1.5 bg-gray-200 dark:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>

                {/* Next CTA */}
                <button
                  onClick={handleNextOnboarding}
                  className="px-5 py-2.5 bg-gray-950 hover:bg-gray-900 dark:bg-white dark:text-gray-950 dark:hover:bg-slate-100 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                >
                  <span>{onboardingIndex === onboardingSlides.length - 1 ? (isRtl ? "شروع ورود" : "Let's Start") : (isRtl ? "بعدی" : "Next")}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: LOGIN */}
          {stage === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="flex-1 flex flex-col justify-between p-6"
            >
              {/* Header */}
              <div className="space-y-1.5 text-center pt-2">
                <div className="w-12 h-12 bg-blue-50/50 dark:bg-slate-800 text-brand-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-gray-950 dark:text-white tracking-tight">
                  {isRtl ? "خوش آمدید به Lumina" : "Welcome to Lumina"}
                </h2>
                <p className="text-xs text-gray-400">
                  {isRtl ? "جهت دسترسی به دوره‌ها، وارد حساب کاربری خود شوید." : "Sign in to access your course panel"}
                </p>
              </div>

              {/* Login Method Toggle */}
              <div className="flex p-1 bg-gray-50 dark:bg-slate-800/80 border border-gray-100 dark:border-slate-800 rounded-xl my-4 text-xs">
                <button
                  type="button"
                  onClick={() => { setLoginMethod("email"); setErrorMsg(""); }}
                  className={`flex-1 py-1.5 font-semibold rounded-lg transition-all ${
                    loginMethod === "email" 
                      ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" 
                      : "text-gray-400 hover:text-gray-800 dark:hover:text-slate-300"
                  }`}
                >
                  <span className="flex items-center justify-center gap-1">
                    <Mail className="w-3.5 h-3.5" />
                    {isRtl ? "ورود با ایمیل" : "Email Login"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => { setLoginMethod("otp"); setErrorMsg(""); }}
                  className={`flex-1 py-1.5 font-semibold rounded-lg transition-all ${
                    loginMethod === "otp" 
                      ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" 
                      : "text-gray-400 hover:text-gray-800 dark:hover:text-slate-300"
                  }`}
                >
                  <span className="flex items-center justify-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {isRtl ? "رمز یکبار مصرف" : "OTP / Phone"}
                  </span>
                </button>
              </div>

              {/* Alerts Area */}
              {errorMsg && (
                <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-400 rounded-xl text-xs flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-brand-danger shrink-0" />
                  <span className="font-semibold">{errorMsg}</span>
                </div>
              )}
              {successMsg && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0" />
                  <span className="font-semibold">{successMsg}</span>
                </div>
              )}

              {/* Input Fields Form */}
              <form onSubmit={handleLoginSubmit} className="space-y-3 flex-1 flex flex-col justify-center">
                {loginMethod === "email" ? (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{isRtl ? "آدرس ایمیل" : "Email address"}</label>
                      <div className="relative">
                        <input
                          type="email"
                          placeholder="yourname@example.com"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 bg-gray-50 dark:bg-slate-800/50 border border-gray-150 dark:border-slate-800 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />
                        <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{isRtl ? "کلمه عبور" : "Password"}</label>
                      <div className="relative">
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 bg-gray-50 dark:bg-slate-800/50 border border-gray-150 dark:border-slate-800 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />
                        <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{isRtl ? "شماره تلفن همراه" : "Mobile Phone"}</label>
                      <div className="relative">
                        <input
                          type="tel"
                          placeholder="09123456789"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          disabled={otpSent}
                          className="w-full pl-10 pr-3 py-2 bg-gray-50 dark:bg-slate-800/50 border border-gray-150 dark:border-slate-800 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary disabled:opacity-50"
                        />
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      </div>
                    </div>

                    {otpSent && (
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{isRtl ? "کد تأیید ارسال شده" : "Verification Code"}</label>
                        <input
                          type="text"
                          placeholder="مثلاً ۱۲۳۴"
                          value={otpCode}
                          onChange={e => setOtpCode(e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800/50 border border-gray-150 dark:border-slate-800 text-sm rounded-xl text-center font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />
                      </div>
                    )}
                  </>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-gray-950 hover:bg-gray-900 dark:bg-white dark:text-gray-950 dark:hover:bg-slate-100 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95 disabled:opacity-50 mt-4"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <span>{otpSent ? (isRtl ? "تأیید و ورود" : "Verify & Sign In") : (loginMethod === "otp" ? (isRtl ? "ارسال رمز عبور" : "Send Code") : (isRtl ? "ورود به حساب" : "Log In"))}</span>
                  )}
                </button>
              </form>

              {/* OAuth Third Party Alternatives */}
              <div className="space-y-3 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                <div className="relative flex justify-center text-[9px] uppercase tracking-widest font-bold">
                  <span className="bg-white dark:bg-slate-900 px-2 text-gray-400">
                    {isRtl ? "یا ورود سریع با" : "or quickly sign in with"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => handleOAuthMock("Google")}
                    className="py-2 border border-gray-150 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800/50 flex justify-center items-center text-gray-700 dark:text-slate-300 text-xs gap-1.5 transition-all"
                  >
                    <Chrome className="w-3.5 h-3.5 text-red-500" />
                    <span className="font-semibold">Google</span>
                  </button>

                  <button 
                    onClick={() => handleOAuthMock("Apple")}
                    className="py-2 border border-gray-150 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800/50 flex justify-center items-center text-gray-700 dark:text-slate-300 text-xs gap-1.5 transition-all"
                  >
                    <Apple className="w-3.5 h-3.5 text-gray-900 dark:text-white" />
                    <span className="font-semibold">Apple</span>
                  </button>

                  <button 
                    onClick={() => handleOAuthMock("FaceID")}
                    className="py-2 border border-gray-150 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800/50 flex justify-center items-center text-gray-700 dark:text-slate-300 text-xs gap-1.5 transition-all"
                  >
                    <Fingerprint className="w-3.5 h-3.5 text-brand-secondary" />
                    <span className="font-semibold">{isRtl ? "FaceID" : "FaceID"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
