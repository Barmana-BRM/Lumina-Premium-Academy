/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  BookOpen,
  Award,
  Trophy,
  Flame,
  Calendar,
  CreditCard,
  Users,
  Settings,
  Shield,
  Palette,
  Sparkles,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
  Globe,
  Bell,
  MessageSquare,
  BadgeAlert,
  GraduationCap,
  Download,
  Share2
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

import { COURSES, INITIAL_GAMIFICATION, MISSIONS, BADGES, DISCUSSIONS } from "./data";
import { Course } from "./types";
import AuthScreens from "./components/AuthScreens";
import { HomeView, CourseDetailView, LessonPlayerView } from "./components/CourseScreens";
import { 
  QuizView, 
  AssignmentView, 
  LiveClassView, 
  LeaderboardView, 
  WalletSubscriptionView, 
  DashboardView, 
  AdminPanelView,
  MyCoursesView,
  SupportTicketsView
} from "./components/InteractivePanels";
import DesignSystemDocs from "./components/DesignSystemDocs";

export default function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState<{ email: string; name: string } | null>(null);

  // App customization states
  const [darkMode, setDarkMode] = React.useState(false);
  const [isRtl, setIsRtl] = React.useState(true); // Default to RTL Persian

  // Gamification & Progression State
  const [streak, setStreak] = React.useState(INITIAL_GAMIFICATION.streak);
  const [coins, setCoins] = React.useState(INITIAL_GAMIFICATION.coins);
  const [xp, setXp] = React.useState(INITIAL_GAMIFICATION.xp);

  // Shared Administrative / Support State
  const [tickets, setTickets] = React.useState<any[]>([
    {
      id: "TCK-101",
      subject: "عدم دریافت گواهی فیزیکی دوره UI/UX",
      status: "resolved",
      createdAt: "۱۴۰۵/۰۴/۱۵",
      category: "طراحی محصول",
      messages: [
        { sender: "student", text: "سلام خسته نباشید. من دوره طراحی رابط کاربری را تمام کردم و مدرک دیجیتال را گرفتم، ولی هنوز گواهی فیزیکی دستم نرسیده.", timestamp: "۱۰:۳۰" },
        { sender: "admin", text: "سلام کاربر عزیز لومینا. مدرک شما تایید و چاپ شده است. فردا با پست پیشتاز ارسال می‌شود و کد پیگیری از طریق پیامک ارسال خواهد شد.", timestamp: "۱۱:۰۰" }
      ]
    },
    {
      id: "TCK-102",
      subject: "ارور در اجرای پروژه‌های فلاتر در بخش شبیه‌ساز",
      status: "open",
      createdAt: "۱۴۰۵/۰۴/۱۷",
      category: "برنامه‌نویسی",
      messages: [
        { sender: "student", text: "در درس ۵ برنامه نویسی فلاتر، هنگام اجرای گریدویو با ارور CocoaPods در مک او اس مواجه میشم. لطفا راهنمایی کنید.", timestamp: "۱۴:۱۵" }
      ]
    }
  ]);

  const [systemLogs, setSystemLogs] = React.useState<any[]>([
    { id: "log-1", timestamp: "۱۰:۰۰:۱۵", level: "info", message: "Security gateway initialized successfully." },
    { id: "log-2", timestamp: "۱۰:۰۱:۴۰", level: "success", message: "OAuth callback listener established on port 3000." },
    { id: "log-3", timestamp: "۱۰:۰۵:۱۲", level: "info", message: "Platform cache purged. Performance: optimal." }
  ]);

  // Layout states
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [activeMenu, setActiveMenu] = React.useState<
    "home" | "dashboard" | "leaderboard" | "wallet" | "quiz" | "assignment" | "live" | "admin" | "design-system" | "certificates" | "discussions" | "my-courses" | "tickets"
  >("home");

  // Learning course tracks states
  const [coursesList, setCoursesList] = React.useState<Course[]>(COURSES);
  const [selectedCourseId, setSelectedCourseId] = React.useState<string | null>(null);
  const [currentView, setCurrentView] = React.useState<"catalog" | "detail" | "player">("catalog");
  const [enrolledCourseIds, setEnrolledCourseIds] = React.useState<string[]>(["course-1"]);

  // Floating notifications dropdown panel
  const [showNotifications, setShowNotifications] = React.useState(false);

  // Floating AI Support Assistant State
  const [isAiSupportOpen, setIsAiSupportOpen] = React.useState(false);
  const [aiSupportMessages, setAiSupportMessages] = React.useState<any[]>([
    { sender: "bot", text: "سلام! من پشتیبان هوشمند آکادمی لومینا هستم. چطور می‌توانم در مورد دوره‌ها، وبینارها یا گواهی‌نامه‌ها به شما کمک کنم؟", timestamp: "۱۰:۰۰" }
  ]);
  const [aiSupportInput, setAiSupportInput] = React.useState("");
  const [aiSupportLoading, setAiSupportLoading] = React.useState(false);

  // Initialize Dark Mode & layout directions
  React.useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute("dir", isRtl ? "rtl" : "ltr");
    root.setAttribute("lang", isRtl ? "fa" : "en");
  }, [isRtl]);

  // Award XP and coin points when courses or quizzes complete
  const handleAwardXP = (amountXp: number, amountCoins: number) => {
    setXp(prev => prev + amountXp);
    setCoins(prev => prev + amountCoins);
  };

  const handleEnrollInCourse = (courseId: string) => {
    if (!enrolledCourseIds.includes(courseId)) {
      setEnrolledCourseIds(prev => [...prev, courseId]);
      // Update course internal progress to 0 and show active
      setCoursesList(prev => prev.map(c => c.id === courseId ? { ...c, progress: 1 } : c));
    }
    // Launch player workspace
    setCurrentView("player");
  };

  const handleSendAiSupportMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiSupportInput.trim() || aiSupportLoading) return;

    const userMsg = {
      sender: "user",
      text: aiSupportInput,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setAiSupportMessages(prev => [...prev, userMsg]);
    const promptText = aiSupportInput;
    setAiSupportInput("");
    setAiSupportLoading(true);

    try {
      const res = await fetch("/api/ai/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: promptText })
      });
      const data = await res.json();
      if (data.reply) {
        setAiSupportMessages(prev => [...prev, {
          sender: "bot",
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }]);
      }
    } catch (err) {
      console.error(err);
      setAiSupportMessages(prev => [...prev, {
        sender: "bot",
        text: isRtl ? "متأسفانه مشکلی در برقراری ارتباط با وب‌سرویس رخ داد. لطفاً دوباره تلاش کنید." : "Sorry, there was an issue reaching Lumina support. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }]);
    } finally {
      setAiSupportLoading(false);
    }
  };

  const selectedCourse = coursesList.find(c => c.id === selectedCourseId) || coursesList[0];

  // Dummy notifications list
  const notifications = [
    { id: 1, title: "شروع وبینار زنده", body: "رفع اشکال با سارا احمدی تا نیم‌ساعت دیگر شروع می‌شود.", time: "۳۰ دقیقه پیش", isNew: true },
    { id: 2, title: "تمرین نمره‌گذاری شد", body: "منتور سارا به پروژه وایرفریم شما نمره ۱۹.۵ داد.", time: "۲ ساعت پیش", isNew: false },
    { id: 3, title: "چالش هفتگی نخبگان", body: "با پاسخ به کوییز فصل اول، ۵۰ سکه جایزه بگیرید.", time: "دیروز", isNew: false }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 font-sans transition-all duration-300">
      
      {/* 1. AUTHENTICATION SHIELD */}
      {!isAuthenticated ? (
        <AuthScreens
          darkMode={darkMode}
          isRtl={isRtl}
          onAuthComplete={(userData) => {
            setUser(userData);
            setIsAuthenticated(true);
          }}
        />
      ) : (
        
        /* 2. FULL ACCESS PREMIUM WORKSPACE SHELL */
        <div className="flex min-h-screen overflow-hidden">
          
          {/* DESKTOP SIDEBAR ROUTING */}
          <aside className={`bg-white dark:bg-slate-900 border-r border-gray-150 dark:border-slate-850 w-64 shrink-0 transition-all duration-300 hidden md:flex flex-col justify-between p-6 relative z-20 ${
            isSidebarOpen ? "translate-x-0" : isRtl ? "translate-x-[256px] w-0 p-0 overflow-hidden" : "translate-x-[-256px] w-0 p-0 overflow-hidden"
          }`}>
            <div className="space-y-6 flex-1 flex flex-col overflow-y-auto pr-1">
              {/* Premium Academy Logo */}
              <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-800 pb-5">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h2 className="text-lg font-serif font-bold text-gray-950 dark:text-white tracking-tight leading-none">Lumina.ed</h2>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{isRtl ? "آموزش هوشمند لوکس" : "Elite EdTech"}</span>
                </div>
              </div>

              {/* Sidebar Menu items */}
              <nav className="space-y-1.5 flex-1">
                
                <div className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest px-2 py-1.5">{isRtl ? "یادگیری" : "Learning"}</div>
                
                {/* Catalog (Home) */}
                <button
                  onClick={() => { setActiveMenu("home"); setSelectedCourseId(null); setCurrentView("catalog"); }}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "home"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>{isRtl ? "درب آموزش (خانه)" : "Course Portal (Home)"}</span>
                </button>

                {/* My Active Courses (10 courses per page) */}
                <button
                  onClick={() => setActiveMenu("my-courses")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "my-courses"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-500" />
                  <span>{isRtl ? "پنل دوره‌های فعال من" : "My Active Courses"}</span>
                </button>

                {/* Dashboard stats */}
                <button
                  onClick={() => setActiveMenu("dashboard")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "dashboard"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isRtl ? "داشبورد تحصیلی" : "My Dashboard"}</span>
                </button>

                {/* Live Webinars */}
                <button
                  onClick={() => setActiveMenu("live")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "live"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isRtl ? "وبینارهای زنده آکادمی" : "Live Classes"}</span>
                </button>

                {/* Dynamic Discussion forum tab */}
                <button
                  onClick={() => setActiveMenu("discussions")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "discussions"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isRtl ? "گفتگو و دیسکاشن" : "Discussion Forum"}</span>
                </button>

                <div className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest px-2 py-1.5 mt-4">{isRtl ? "جامعه" : "Community"}</div>

                {/* Leaderboard rankings */}
                <button
                  onClick={() => setActiveMenu("leaderboard")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "leaderboard"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>{isRtl ? "جدول نخبگان" : "Leaderboard"}</span>
                </button>

                {/* Quizzes */}
                <button
                  onClick={() => setActiveMenu("quiz")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "quiz"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>{isRtl ? "آزمون‌ها و کوییز" : "Quizzes & Exam"}</span>
                </button>

                {/* Assignments */}
                <button
                  onClick={() => setActiveMenu("assignment")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "assignment"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isRtl ? "تمرین‌ها و تکالیف" : "Assignments"}</span>
                </button>

                {/* Certificates view */}
                <button
                  onClick={() => setActiveMenu("certificates")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "certificates"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{isRtl ? "گواهی‌نامه‌های من" : "Certificates"}</span>
                </button>

                {/* Support Tickets */}
                <button
                  onClick={() => setActiveMenu("tickets")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "tickets"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4 text-brand-primary" />
                  <span>{isRtl ? "مکاتبات و پشتیبانی فنی" : "Support Ticketing"}</span>
                </button>

                {/* Subscriptions Wallet */}
                <button
                  onClick={() => setActiveMenu("wallet")}
                  className={`w-full px-3 py-2 rounded-xl flex items-center gap-3 transition-all text-xs font-semibold ${
                    activeMenu === "wallet"
                      ? "bg-brand-primary/5 dark:bg-brand-primary/10 text-brand-primary font-bold"
                      : "text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{isRtl ? "کیف پول و خرید ویژه" : "Billing & Upgrades"}</span>
                </button>

              </nav>

              {/* Premium Progress Card */}
              <div className="bg-gradient-to-br from-[#7C3AED] to-[#2563EB] rounded-2xl p-4 text-white shadow-sm mt-auto mb-2">
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold mb-0.5">{isRtl ? "سطح ۱۲" : "Level 12"}</p>
                <p className="font-serif font-bold text-sm mb-2.5">{isRtl ? "دسترسی پرمیوم طلایی" : "Premium Access"}</p>
                <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-white h-full rounded-full" style={{ width: "75%" }} />
                </div>
                <p className="text-[9px] opacity-75 mt-2">{isRtl ? "۲۴۰ امتیاز تا سطح ۱۳" : "240 XP until Level 13"}</p>
              </div>
            </div>

            {/* Bottom Panel Settings & Admin & LogOut */}
            <div className="space-y-1 border-t border-gray-100 dark:border-slate-800 pt-4">
              
              {/* Administrative Control */}
              <button
                onClick={() => setActiveMenu("admin")}
                className={`w-full p-2 rounded-xl text-[11px] font-bold flex items-center gap-2.5 transition-all ${
                  activeMenu === "admin"
                    ? "bg-slate-900 text-white dark:bg-slate-800"
                    : "text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800/20"
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{isRtl ? "پنل مدیریت امنیتی" : "Admin Dashboard"}</span>
              </button>

              {/* Design System docs */}
              <button
                onClick={() => setActiveMenu("design-system")}
                className={`w-full p-2 rounded-xl text-[11px] font-bold flex items-center gap-2.5 transition-all ${
                  activeMenu === "design-system"
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800/20"
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{isRtl ? "داکیومنت دیزاین‌سیستم" : "Design System Spec"}</span>
              </button>

              {/* Logout CTA */}
              <button
                onClick={() => setIsAuthenticated(false)}
                className="w-full p-2 text-[11px] text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 font-bold rounded-xl flex items-center gap-2.5 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isRtl ? "خروج از حساب" : "Log Out"}</span>
              </button>
            </div>
          </aside>

          {/* MAIN CONTAINER (top-bar + active screen renderer) */}
          <main className="flex-1 flex flex-col min-h-screen overflow-y-auto">
            
            {/* TOP BAR ACTION MODULES */}
            <header className="sticky top-0 bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-md z-10 border-b border-gray-100 dark:border-slate-800/80 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsSidebarOpen(o => !o)}
                  className="p-1.5 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-500 rounded-lg hidden md:block"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div className="md:hidden flex items-center gap-2">
                  <div className="w-7 h-7 bg-brand-primary rounded-lg flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="font-extrabold text-xs">Lumina</span>
                </div>
              </div>

              {/* Responsive state items */}
              <div className="flex items-center gap-3">
                
                {/* Language Switcher */}
                <button
                  onClick={() => setIsRtl(r => !r)}
                  className="p-2 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-500 rounded-xl transition flex items-center gap-1.5"
                  title={isRtl ? "تغییر زبان به انگلیسی" : "Change to Persian"}
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase font-mono">{isRtl ? "EN" : "فا"}</span>
                </button>

                {/* Dark Mode switcher */}
                <button
                  onClick={() => setDarkMode(d => !d)}
                  className="p-2 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-500 rounded-xl transition"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-violet-500" />}
                </button>

                {/* Notifications Area */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-500 rounded-xl transition relative"
                  >
                    <Bell className="w-4 h-4" />
                    <span className="w-1.5 h-1.5 bg-brand-danger rounded-full absolute top-1.5 right-1.5 animate-ping" />
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden z-30"
                      >
                        <div className="p-3 bg-gray-50 dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-800 font-bold text-xs flex justify-between items-center">
                          <span>{isRtl ? "اعلانات و اطلاعیه‌ها" : "Notifications center"}</span>
                          <span className="text-[10px] text-brand-primary">{notifications.filter(n => n.isNew).length} جدید</span>
                        </div>
                        <div className="divide-y divide-gray-50 dark:divide-slate-800 text-xs">
                          {notifications.map(notif => (
                            <div key={notif.id} className="p-3 hover:bg-gray-50 dark:hover:bg-slate-800/30 transition">
                              <div className="flex justify-between font-bold text-gray-800 dark:text-slate-200">
                                <span>{notif.title}</span>
                                <span className="text-[9px] text-gray-400 font-normal">{notif.time}</span>
                              </div>
                              <p className="text-[10px] text-gray-500 leading-relaxed mt-1">{notif.body}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* User mini profile info */}
                <div className="flex items-center gap-2 border-r border-l border-gray-100 dark:border-slate-800/80 px-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="Avatar" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="hidden md:block">
                    <div className="text-[11px] font-extrabold text-gray-800 dark:text-slate-100 leading-none">{user?.name || "کاربر لومینا"}</div>
                    <span className="text-[9px] text-brand-secondary font-mono">Premium Elite</span>
                  </div>
                </div>

              </div>
            </header>

            {/* VIEW COMPOSITION PORTAL */}
            <div className="p-6 flex-1 max-w-7xl w-full mx-auto">
              
              {/* MOBILE BOTTOM NAVIGATION DRAWERS */}
              <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 p-2 z-30 flex justify-around items-center text-[9px] font-bold text-gray-400">
                <button 
                  onClick={() => { setActiveMenu("home"); setSelectedCourseId(null); setCurrentView("catalog"); }}
                  className={`flex flex-col items-center gap-1 ${activeMenu === "home" ? "text-brand-primary" : ""}`}
                >
                  <Home className="w-4.5 h-4.5" />
                  <span>خانه</span>
                </button>
                <button 
                  onClick={() => setActiveMenu("dashboard")}
                  className={`flex flex-col items-center gap-1 ${activeMenu === "dashboard" ? "text-brand-primary" : ""}`}
                >
                  <BookOpen className="w-4.5 h-4.5" />
                  <span>داشبورد</span>
                </button>
                <button 
                  onClick={() => setActiveMenu("leaderboard")}
                  className={`flex flex-col items-center gap-1 ${activeMenu === "leaderboard" ? "text-brand-primary" : ""}`}
                >
                  <Trophy className="w-4.5 h-4.5" />
                  <span>رده‌بندی</span>
                </button>
                <button 
                  onClick={() => setActiveMenu("wallet")}
                  className={`flex flex-col items-center gap-1 ${activeMenu === "wallet" ? "text-brand-primary" : ""}`}
                >
                  <CreditCard className="w-4.5 h-4.5" />
                  <span>خرید ویژه</span>
                </button>
                <button 
                  onClick={() => setActiveMenu("design-system")}
                  className={`flex flex-col items-center gap-1 ${activeMenu === "design-system" ? "text-violet-500" : ""}`}
                >
                  <Palette className="w-4.5 h-4.5" />
                  <span>دیزاین‌سیستم</span>
                </button>
              </div>

              {/* RENDER BODY SCREENS */}
              <AnimatePresence mode="wait">
                
                {/* 1. HOME CATALOG VIEW */}
                {activeMenu === "home" && currentView === "catalog" && (
                  <motion.div
                    key="catalog"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <HomeView
                      isRtl={isRtl}
                      courses={coursesList}
                      onCourseSelect={(id) => {
                        setSelectedCourseId(id);
                        setCurrentView("detail");
                      }}
                      streak={streak}
                      coins={coins}
                      xp={xp}
                    />
                  </motion.div>
                )}

                {/* 2. COURSE DETAIL VIEW */}
                {activeMenu === "home" && currentView === "detail" && (
                  <motion.div
                    key="detail"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <CourseDetailView
                      isRtl={isRtl}
                      course={selectedCourse}
                      onBack={() => setCurrentView("catalog")}
                      onEnroll={(id) => handleEnrollInCourse(id)}
                      isEnrolled={enrolledCourseIds.includes(selectedCourse.id)}
                    />
                  </motion.div>
                )}

                {/* 3. ACTIVE STUDY PLAYER */}
                {activeMenu === "home" && currentView === "player" && (
                  <motion.div
                    key="player"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                  >
                    <LessonPlayerView
                      isRtl={isRtl}
                      course={selectedCourse}
                      onBack={() => setCurrentView("detail")}
                      xpPoints={xp}
                      onAwardXP={handleAwardXP}
                    />
                  </motion.div>
                )}

                {/* 4. DASHBOARD PAGE */}
                {activeMenu === "dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="space-y-6">
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-brand-primary" />
                        {isRtl ? "داشبورد تحصیلی و آمار پیشرفت" : "Personal Study Analytics"}
                      </h2>
                      <DashboardView isRtl={isRtl} />

                      {/* Missions center */}
                      <div className="space-y-3">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{isRtl ? "ماموریت‌های ویژه امروز (Missions)" : "Daily Missions"}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {MISSIONS.map(mission => (
                            <div key={mission.id} className="p-4 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-xl space-y-3 shadow-sm">
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 dark:text-white">{isRtl ? mission.titleFa : mission.title}</h4>
                                <p className="text-[10px] text-gray-400 mt-1">{mission.desc}</p>
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between text-[9px] text-gray-400 font-bold">
                                  <span>{mission.progress}%</span>
                                  <span>+{mission.xp} XP</span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                  <div className="h-full bg-brand-primary" style={{ width: `${mission.progress}%` }} />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 5. LEADERBOARD PAGE */}
                {activeMenu === "leaderboard" && (
                  <motion.div
                    key="leaderboard"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <LeaderboardView isRtl={isRtl} />
                  </motion.div>
                )}

                {/* 6. INTERACTIVE QUIZ PAGE */}
                {activeMenu === "quiz" && (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <QuizView
                      isRtl={isRtl}
                      onAwardXP={handleAwardXP}
                      onComplete={() => setActiveMenu("home")}
                    />
                  </motion.div>
                )}

                {/* 7. ASSIGNMENT SUBMISSION */}
                {activeMenu === "assignment" && (
                  <motion.div
                    key="assignment"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <AssignmentView isRtl={isRtl} />
                  </motion.div>
                )}

                {/* 8. LIVE CLASSES */}
                {activeMenu === "live" && (
                  <motion.div
                    key="live"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <LiveClassView isRtl={isRtl} />
                  </motion.div>
                )}

                {/* 9. BILLING & WALLER */}
                {activeMenu === "wallet" && (
                  <motion.div
                    key="wallet"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <WalletSubscriptionView isRtl={isRtl} />
                  </motion.div>
                )}

                {/* 10. SYSTEM DESIGN SPECS */}
                {activeMenu === "design-system" && (
                  <motion.div
                    key="design"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <DesignSystemDocs darkMode={darkMode} isRtl={isRtl} />
                  </motion.div>
                )}

                {/* 11. ADMINISTRATIVE PANELS */}
                {activeMenu === "admin" && (
                  <motion.div
                    key="admin"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="space-y-4">
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-brand-primary" />
                        {isRtl ? "پنل مدیریت و پایش سامانه‌ها" : "Lumina Administrative Control Console"}
                      </h2>
                      <AdminPanelView 
                        isRtl={isRtl} 
                        tickets={tickets} 
                        setTickets={setTickets} 
                        logs={systemLogs} 
                        setLogs={setSystemLogs} 
                      />
                    </div>
                  </motion.div>
                )}

                {/* 11B. MY COURSES PAGINATED PANEL */}
                {activeMenu === "my-courses" && (
                  <motion.div
                    key="my-courses"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <MyCoursesView
                      isRtl={isRtl}
                      courses={coursesList}
                      enrolledCourseIds={enrolledCourseIds}
                      onCourseSelect={(id) => { setSelectedCourseId(id); }}
                      setCurrentView={setCurrentView}
                      setActiveMenu={setActiveMenu}
                    />
                  </motion.div>
                )}

                {/* 11C. SECURE TECHNICAL SUPPORT TICKETING SYSTEM */}
                {activeMenu === "tickets" && (
                  <motion.div
                    key="tickets"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <SupportTicketsView
                      isRtl={isRtl}
                      user={user}
                      tickets={tickets}
                      setTickets={setTickets}
                      logs={systemLogs}
                      setLogs={setSystemLogs}
                    />
                  </motion.div>
                )}

                {/* 12. DYNAMIC DISCUSSION FORUM */}
                {activeMenu === "discussions" && (
                  <motion.div
                    key="discussions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white">{isRtl ? "تالار گفتگو و دیسکاشن نخبگان" : "Student Discussion Forum"}</h2>
                      <p className="text-xs text-gray-400">{isRtl ? "مکالمات، پاسخ به سوالات تکالیف و همفکری میان دانشجویان لومینا" : "Ask questions, share code solutions and network with peers"}</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-6 rounded-[20px] border border-gray-150 dark:border-slate-800 space-y-6 premium-shadow">
                      {DISCUSSIONS.map(comment => (
                        <div key={comment.id} className="space-y-4 border-b border-gray-50 dark:border-slate-800 pb-5 last:border-b-0 last:pb-0">
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0">
                              <img src={comment.userAvatar} alt="User" className="w-full h-full object-cover" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-900 dark:text-white">{comment.userName}</span>
                                <span className="px-1.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-brand-primary text-[8px] font-bold rounded">
                                  {comment.role}
                                </span>
                                <span className="text-[10px] text-gray-400 font-normal">{comment.date}</span>
                              </div>
                              <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed">
                                {comment.content}
                              </p>
                            </div>
                          </div>

                          {/* Replies list */}
                          {comment.replies.map(rep => (
                            <div key={rep.id} className={`${isRtl ? "mr-10" : "ml-10"} bg-gray-50 dark:bg-slate-800/40 p-3 rounded-xl border border-gray-100/50 dark:border-slate-800/20 text-xs flex items-start gap-3`}>
                              <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 shrink-0">
                                <img src={rep.userAvatar} alt="User" className="w-full h-full object-cover" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-gray-900 dark:text-white">{rep.userName}</span>
                                  <span className="px-1.5 py-0.5 bg-violet-50 dark:bg-slate-800 text-brand-secondary text-[8px] font-bold rounded">
                                    {rep.role}
                                  </span>
                                  <span className="text-[9px] text-gray-400 font-normal">{rep.date}</span>
                                </div>
                                <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                                  {rep.content}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* 13. CERTIFICATE RENDER SHOWCASE */}
                {activeMenu === "certificates" && (
                  <motion.div
                    key="certificates"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 max-w-2xl mx-auto text-center"
                  >
                    <div className="space-y-1.5">
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center justify-center gap-2">
                        <GraduationCap className="w-5 h-5 text-brand-success animate-bounce" />
                        {isRtl ? "گواهی‌نامه‌های پایان دوره لومینا" : "Official Lumina Credentials"}
                      </h2>
                      <p className="text-xs text-gray-400">{isRtl ? "گواهی‌های تایید صلاحیت با قابلیت اصالت‌سنجی از طریق کد اعتباری و بارکد" : "Verify and share your global academic achievements"}</p>
                    </div>

                    {/* Progress Analytics Chart */}
                    <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-6 rounded-[24px] shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="space-y-2.5 text-right">
                        <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest block">{isRtl ? "وضعیت پایش و صدور مدارک تحصیلی" : "Academic Credentials Stats"}</span>
                        <h4 className="text-sm font-extrabold text-gray-900 dark:text-white leading-snug">{isRtl ? "۱ دوره تکمیل شده و آماده بارگیری مدرک" : "1 track successfully certified."}</h4>
                        <p className="text-xs text-gray-400 dark:text-slate-400 leading-relaxed">{isRtl ? "برای فعال شدن گواهینامه‌های فلاتر و دیتابیس، تکالیف و آزمون‌های نهایی فصول مربوطه را تکمیل کنید." : "Complete Flutter & SQL assignments to unlock other certificates."}</p>
                        
                        {/* Interactive list legends */}
                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-50 dark:border-slate-800 text-[10px] font-bold">
                          <div className="flex flex-col items-start text-right">
                            <span className="text-emerald-500">● {isRtl ? "صادر شده" : "Issued"}</span>
                            <span className="text-gray-400 font-normal mt-0.5">۱ {isRtl ? "مورد" : "track"}</span>
                          </div>
                          <div className="flex flex-col items-start text-right">
                            <span className="text-indigo-500">● {isRtl ? "در جریان" : "Progress"}</span>
                            <span className="text-gray-400 font-normal mt-0.5">۲ {isRtl ? "مورد" : "tracks"}</span>
                          </div>
                          <div className="flex flex-col items-start text-right">
                            <span className="text-slate-400">● {isRtl ? "قفل شده" : "Locked"}</span>
                            <span className="text-gray-400 font-normal mt-0.5">۳ {isRtl ? "مورد" : "tracks"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="h-32 relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={[
                                { name: isRtl ? "گواهی‌های صادر شده" : "Issued", value: 1 },
                                { name: isRtl ? "در حال طی مراحل" : "In Progress", value: 2 },
                                { name: isRtl ? "قفل شده" : "Locked", value: 3 }
                              ]}
                              cx="50%"
                              cy="50%"
                              innerRadius={35}
                              outerRadius={48}
                              paddingAngle={4}
                              dataKey="value"
                            >
                              <Cell fill="#10B981" />
                              <Cell fill="#6366F1" />
                              <Cell fill="#94A3B8" />
                            </Pie>
                            <Tooltip content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-2 rounded-xl shadow-lg text-[10px] font-bold text-right">
                                    <span className="text-gray-950 dark:text-white">{payload[0].name}:</span> <span className="text-brand-primary">{payload[0].value} {isRtl ? "دوره" : "track"}</span>
                                  </div>
                                );
                              }
                              return null;
                            }} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                          <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">۱</span>
                          <span className="text-[7px] text-gray-400 font-bold">{isRtl ? "صادر شده" : "Issued"}</span>
                        </div>
                      </div>
                    </div>

                    {/* PDF Mock layout */}
                    <div className="bg-white dark:bg-slate-900 border-2 border-double border-gray-300 dark:border-slate-800 p-8 rounded-[20px] shadow-lg relative overflow-hidden space-y-6">
                      
                      {/* Decorative border vector line */}
                      <div className="absolute inset-4 border border-gray-150 dark:border-slate-800/80 pointer-events-none" />

                      <div className="space-y-1">
                        <div className="text-[10px] text-brand-primary font-black tracking-widest uppercase font-mono">OFFICIAL CERTIFICATE OF COMPLETION</div>
                        <h3 className="text-lg font-extrabold text-gray-800 dark:text-white">لومینا آکادمی برتر EdTech</h3>
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs text-gray-400 font-serif">بدین‌وسیله گواهی می‌شود که دانشجو</span>
                        <div className="text-xl font-black text-gray-900 dark:text-white underline decoration-brand-secondary decoration-2 decoration-skip-ink">{user?.name || "کاربر لومینا"}</div>
                      </div>

                      <p className="text-xs text-gray-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                        با موفقیت تمام مباحث، ویدیوها، آزمون‌های فصلی و پروژه‌های تمرینی دوره تخصصی 
                        <strong> «مسترکلاس جامع طراحی رابط و تجربه کاربری UI/UX» </strong> 
                        را زیر نظر هیئت علمی با نمره عالی به پایان رسانده است.
                      </p>

                      {/* Credentials footer info */}
                      <div className="flex flex-col md:flex-row justify-between items-center pt-6 gap-4 border-t border-gray-100 dark:border-slate-800">
                        <div className="text-right text-[10px] text-gray-400 space-y-1">
                          <div>تاریخ صدور: ۱۴۰۵/۰۴/۱۸ (July 2026)</div>
                          <div>شناسه اصالت: LMA-9831-UX9</div>
                        </div>

                        {/* Barcode scanner QR code */}
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-slate-800/40 p-2 rounded-xl border border-gray-100/50">
                          <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://lumina.academy/verify/LMA-9831-UX9" 
                            alt="Verification QR Code" 
                            className="w-12 h-12" 
                          />
                          <div className="text-[9px] text-gray-400 text-right">
                            <span className="font-bold text-gray-800 dark:text-slate-200 block">اسکن کد جهت تایید اصالت</span>
                            <span>Verify dynamic credentials</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Credentials actions */}
                    <div className="flex justify-center gap-3">
                      <button className="px-5 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:bg-blue-700 transition shadow">
                        <Download className="w-4 h-4" />
                        <span>{isRtl ? "دانلود نسخه چاپی (PDF)" : "Download PDF"}</span>
                      </button>
                      <button className="px-5 py-2 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-300 text-xs font-bold rounded-xl flex items-center gap-1.5 hover:bg-gray-50 transition">
                        <Share2 className="w-4 h-4" />
                        <span>{isRtl ? "اشتراک در لینکدین" : "Share to LinkedIn"}</span>
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
            
            {/* Desktop and Mobile Responsive safe footer padding spacing */}
            <footer className="py-10 text-center text-[10px] text-gray-400 border-t border-gray-50 dark:border-slate-800/40 md:mb-0 mb-16">
              <p>© ۲۰۲۶ Lumina Premium Academy. {isRtl ? "تمامی حقوق برای هلدینگ لومینا محفوظ است." : "All rights reserved worldwide."}</p>
            </footer>
          </main>

          {/* FLOATING SUPPORT CHATBOT (به هوش مصنوعی جمنای وصله) */}
          <div className="fixed bottom-5 right-5 z-40 select-none">
            {/* Toggle Button */}
            <button
              onClick={() => setIsAiSupportOpen(!isAiSupportOpen)}
              className="w-14 h-14 bg-gradient-to-tr from-brand-primary to-brand-secondary text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform duration-300 relative cursor-pointer border-none outline-none"
            >
              <MessageSquare className="w-6 h-6 animate-pulse" />
              <span className="w-3 h-3 bg-red-500 border-2 border-white rounded-full absolute top-1 right-1 animate-bounce" />
            </button>

            {/* Support Dialog */}
            <AnimatePresence>
              {isAiSupportOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="absolute bottom-16 right-0 w-[340px] md:w-[380px] h-[480px] bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 text-right select-text"
                >
                  {/* Top Bar */}
                  <div className="bg-gradient-to-r from-[#1E1B4B] to-slate-900 text-white p-4 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black">{isRtl ? "پشتیبان هوشمند آکادمی لومینا" : "Lumina Support Intelligence"}</h4>
                        <span className="text-[9px] text-gray-400 font-bold block">{isRtl ? "پاسخگویی آنی بر پایه هوش مصنوعی" : "AI-powered platform advisor"}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsAiSupportOpen(false)}
                      className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Chat Message List */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50 dark:bg-slate-800/10">
                    {aiSupportMessages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <div className="max-w-[85%] space-y-0.5">
                          <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            msg.sender === "user"
                              ? "bg-brand-primary text-white rounded-br-none"
                              : "bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-gray-800 dark:text-slate-200 rounded-bl-none"
                          }`}>
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                          </div>
                          <span className={`text-[8px] text-gray-400 block px-1 ${msg.sender === "user" ? "text-left" : "text-right"}`}>
                            {msg.sender === "user" ? (isRtl ? "شما" : "You") : (isRtl ? "پشتیبان لومینا (AI)" : "AI Agent")} • {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}
                    {aiSupportLoading && (
                      <div className="flex justify-start">
                        <div className="bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-800 p-3 rounded-2xl rounded-bl-none text-xs text-gray-400 flex items-center gap-1.5 animate-pulse">
                          <span>{isRtl ? "درحال بررسی و تحریر..." : "Consulting Lumina agent..."}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Message Input Form */}
                  <form onSubmit={handleSendAiSupportMessage} className="p-3 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800/60 flex gap-2 shrink-0">
                    <input
                      type="text"
                      value={aiSupportInput}
                      onChange={e => setAiSupportInput(e.target.value)}
                      placeholder={isRtl ? "سوال خود را در مورد دوره‌ها یا پنل بپرسید..." : "Type your technical or platform questions..."}
                      className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-850 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary text-gray-950 dark:text-white"
                    />
                    <button
                      type="submit"
                      disabled={!aiSupportInput.trim() || aiSupportLoading}
                      className="p-2 bg-brand-primary text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      )}

    </div>
  );
}
