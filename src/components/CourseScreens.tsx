/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Flame,
  Award,
  BookOpen,
  PlayCircle,
  Video,
  Clock,
  ChevronRight,
  User,
  Check,
  Star,
  Search,
  MessageSquare,
  HelpCircle,
  Tv,
  Download,
  Bookmark,
  Send,
  Cpu,
  BookmarkCheck,
  ArrowRight,
  FileText
} from "lucide-react";
import { Course, Lesson, FAQItem, DiscussionComment } from "../types";
import { CATEGORIES, STORIES, COURSES } from "../data";

// Custom simple markdown-to-HTML parser for the AI Tutor's replies
function formatMarkdown(text: string): React.ReactNode {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    // Headers
    if (line.startsWith("### ")) {
      return <h4 key={i} className="text-sm font-bold text-gray-900 dark:text-white mt-3 mb-1">{line.slice(4)}</h4>;
    }
    if (line.startsWith("## ")) {
      return <h3 key={i} className="text-base font-bold text-gray-950 dark:text-white mt-4 mb-2">{line.slice(3)}</h3>;
    }
    if (line.startsWith("# ")) {
      return <h2 key={i} className="text-lg font-extrabold text-blue-600 dark:text-blue-400 mt-4 mb-2">{line.slice(2)}</h2>;
    }
    // Code block detection (simplified)
    if (line.startsWith("```")) {
      return null; // Skip code fence markers
    }
    // Bullet list
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      return (
        <li key={i} className="list-disc list-inside text-xs text-gray-600 dark:text-slate-300 mr-2 leading-relaxed">
          {line.trim().slice(2)}
        </li>
      );
    }
    // Simple line wrap
    return (
      <p key={i} className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed mb-2">
        {line}
      </p>
    );
  });
}

// ==========================================
// 1. HOME VIEW component
// ==========================================
interface HomeViewProps {
  isRtl: boolean;
  courses: Course[];
  onCourseSelect: (courseId: string) => void;
  streak: number;
  coins: number;
  xp: number;
}

export function HomeView({ isRtl, courses, onCourseSelect, streak, coins, xp }: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeStory, setActiveStory] = React.useState<any | null>(null);
  const [storyProgress, setStoryProgress] = React.useState(0);

  // Filter courses by category and search
  const filteredCourses = courses.filter(c => {
    const matchesCat = selectedCategory === "all" || c.categoryId === selectedCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Story playback simulation
  React.useEffect(() => {
    let interval: any;
    if (activeStory) {
      setStoryProgress(0);
      interval = setInterval(() => {
        setStoryProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setActiveStory(null);
            return 100;
          }
          return p + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [activeStory]);

  return (
    <div className="space-y-8">
      {/* 1. Header welcome & statistics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100 dark:border-slate-800">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest font-display">
              {isRtl ? "پلتفرم آموزشی فوق ممتاز لومینا" : "Lumina Academy Pro"}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-950 dark:text-white tracking-tight leading-tight">
            {isRtl ? "امروز چه چیزی خواهید آموخت؟" : "What will you learn today?"}
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400">
            {isRtl ? "مسیر آموزشی هدفمند شما برای ارتقا به سطح ارشد طراحی و وب." : "Your target roadmap to level up your engineering & design skills."}
          </p>
        </div>

        {/* Gamification stats */}
        <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-3.5 rounded-2xl border border-gray-150 dark:border-slate-850/80 shadow-sm">
          <div className="flex items-center gap-2 text-brand-warning">
            <Flame className="w-5 h-5 fill-current" />
            <div className="text-center">
              <div className="text-sm font-bold font-mono">{streak} {isRtl ? "روز" : "Days"}</div>
              <div className="text-[9px] text-gray-400 uppercase font-semibold tracking-wider">{isRtl ? "پایداری" : "Streak"}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-gray-150 dark:bg-slate-800" />
          <div className="flex items-center gap-2 text-brand-secondary">
            <Award className="w-5 h-5" />
            <div className="text-center">
              <div className="text-sm font-bold font-mono">{xp} XP</div>
              <div className="text-[9px] text-gray-400 uppercase font-semibold tracking-wider">{isRtl ? "تجربه" : "XP Score"}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-gray-150 dark:bg-slate-800" />
          <div className="flex items-center gap-2 text-brand-accent">
            <Sparkles className="w-5 h-5" />
            <div className="text-center">
              <div className="text-sm font-bold font-mono">{coins} {isRtl ? "سکه" : "Coins"}</div>
              <div className="text-[9px] text-gray-400 uppercase font-semibold tracking-wider">{isRtl ? "پاداش" : "Coins"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Course Card */}
      <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-[32px] p-8 shadow-sm flex flex-col md:flex-row items-center justify-between relative overflow-hidden mb-8 gap-6">
        <div className="flex-1 z-10 space-y-4">
          <div className="inline-flex px-3 py-1 bg-[#2563EB]/10 text-[#2563EB] text-[10px] font-bold rounded-full uppercase tracking-widest italic">{isRtl ? "به یادگیری ادامه دهید" : "CONTINUE LEARNING"}</div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#111827] dark:text-white leading-tight">{isRtl ? "مسترکلاس جامع طراحی رابط و تجربه کاربری UI/UX" : "Mastering Design Systems with Flutter"}</h2>
          <p className="text-gray-500 dark:text-slate-400 text-sm max-w-md">{isRtl ? "درس دوم: تئوری رنگ‌ها و تایپوگرافی در رابط کاربری" : "Lesson 8: Advanced Design Tokens and Color Semantics"}</p>
          <button 
            onClick={() => onCourseSelect("course-1")}
            className="bg-[#111827] dark:bg-white dark:text-slate-950 text-white px-8 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-md hover:bg-black/90 transition active:scale-95"
          >
            <span>{isRtl ? "ادامه تماشای دوره" : "Resume Lesson"}</span>
            <PlayCircle className="w-4 h-4" />
          </button>
        </div>
        <div className="w-48 h-48 bg-[#2563EB]/5 rounded-full absolute -right-12 -top-12 border border-[#2563EB]/10"></div>
        <div className="w-64 h-64 bg-[#7C3AED]/5 rounded-full absolute -right-24 -bottom-16 border border-[#7C3AED]/10"></div>
      </div>

      {/* 2. Interactive Stories Slider (Duolingo Style) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full" />
          {isRtl ? "داستان‌های موفقیت آکادمی" : "Academy Success Stories"}
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {STORIES.map(story => (
            <button
              key={story.id}
              onClick={() => setActiveStory(story)}
              className="flex flex-col items-center gap-1.5 shrink-0 focus:outline-none transition-all duration-300 transform active:scale-95 hover:translate-y-[-2px]"
            >
              <div className="w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-brand-primary via-violet-500 to-brand-accent shadow-sm">
                <div className="w-full h-full rounded-full border-2 border-white dark:border-slate-900 overflow-hidden">
                  <img src={story.avatar} alt={story.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <span className="text-[11px] font-bold text-gray-700 dark:text-slate-300">{story.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Search Bar and Category Filters */}
      <div className="space-y-4">
        <div className="relative">
          <input
            type="text"
            placeholder={isRtl ? "جستجوی دوره‌ها، مباحث یا اساتید..." : "Search courses, topics..."}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary premium-shadow"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
        </div>

        {/* Categories Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-300 shrink-0 ${
              selectedCategory === "all"
                ? "bg-brand-primary text-white shadow-sm"
                : "bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50"
            }`}
          >
            {isRtl ? "همه دوره‌ها" : "All Courses"}
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-300 shrink-0 ${
                selectedCategory === cat.id
                  ? "bg-brand-primary text-white shadow-sm"
                  : "bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-50"
              }`}
            >
              {isRtl ? cat.name : cat.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Filtered Course Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-slate-800">
          <h2 className="text-xl font-serif font-bold text-gray-950 dark:text-white">
            {isRtl ? "پیشنهاد شده برای شما" : "Personalized for you"}
          </h2>
          <span className="text-xs text-brand-primary font-bold">
            {filteredCourses.length} {isRtl ? "دوره یافت شد" : "courses found"}
          </span>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-[20px] border border-dashed border-gray-200 dark:border-slate-800">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-gray-500">{isRtl ? "هیچ دوره‌ای منطبق با جستجوی شما یافت نشد." : "No courses matching your search."}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <motion.div
                key={course.id}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-850/85 overflow-hidden shadow-sm hover:border-brand-primary transition-colors cursor-pointer flex flex-col justify-between p-5"
                onClick={() => onCourseSelect(course.id)}
              >
                {/* Thumbnail */}
                <div className="aspect-[16/10] relative overflow-hidden rounded-2xl mb-4 bg-gray-50">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-bold text-white uppercase tracking-widest font-mono">
                    {course.level}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded text-gray-600 dark:text-slate-300 uppercase font-bold tracking-wider">{course.categoryId === "design" ? (isRtl ? "طراحی" : "DESIGN") : (isRtl ? "کدنویسی" : "CODE")}</span>
                      <span className="text-[9px] text-gray-400">{course.duration}</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-950 dark:text-white leading-snug line-clamp-2">
                      {isRtl ? course.titleFa : course.title}
                    </h3>
                  </div>

                  {/* Pricing / Progress Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-slate-800/50">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200">
                        <img src={course.instructor.avatar} alt="Instructor" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[10px] font-semibold text-gray-600 dark:text-slate-300">{course.instructor.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-brand-primary">${course.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Story View Modal */}
      <AnimatePresence>
        {activeStory && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative shadow-2xl p-6 flex flex-col justify-between aspect-[9/16]"
            >
              {/* Progress bars */}
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex gap-1 mb-4">
                <div 
                  className="h-full bg-brand-primary transition-all duration-100 ease-linear"
                  style={{ width: `${storyProgress}%` }}
                />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-brand-primary overflow-hidden">
                    <img src={activeStory.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">{activeStory.name}</div>
                    <div className="text-[9px] text-slate-400 font-mono">{activeStory.duration}</div>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveStory(null)}
                  className="text-slate-400 hover:text-white font-extrabold text-sm"
                >
                  ✕
                </button>
              </div>

              {/* Story Content visual */}
              <div className="my-auto text-center space-y-4">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-800">
                  <img src={activeStory.media} alt="Story Media" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-base font-extrabold text-white leading-relaxed px-4">
                  {activeStory.title}
                </h3>
              </div>

              {/* Story Reward Area */}
              <div className="bg-slate-900 border border-slate-800/80 p-3 rounded-xl text-center space-y-2">
                <div className="text-[10px] text-brand-accent font-mono tracking-widest uppercase font-bold">داستان الهام‌بخش تکمیل شد!</div>
                <p className="text-[11px] text-slate-400">از این موفقیت الهام گرفتید؟ دریافت پاداش روزانه آکادمی:</p>
                <button
                  onClick={() => setActiveStory(null)}
                  className="px-4 py-1.5 bg-gradient-to-r from-brand-accent to-brand-primary text-slate-950 font-bold rounded-lg text-[10px] shadow"
                >
                  دریافت ۵ سکه و بستن
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 2. COURSE DETAIL VIEW component
// ==========================================
interface CourseDetailViewProps {
  isRtl: boolean;
  course: Course;
  onBack: () => void;
  onEnroll: (courseId: string) => void;
  isEnrolled: boolean;
}

export function CourseDetailView({ isRtl, course, onBack, onEnroll, isEnrolled }: CourseDetailViewProps) {
  const [activeTab, setActiveTab] = React.useState<"curriculum" | "faq" | "instructor">("curriculum");

  return (
    <div className="space-y-6">
      {/* Back Header */}
      <button 
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{isRtl ? "بازگشت به خانه‌" : "Back to Home"}</span>
      </button>

      {/* Hero card details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Course Intro Visual & Price card */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-[20px] border border-gray-100 dark:border-slate-800/80 overflow-hidden premium-shadow">
            <div className="aspect-[16/10] relative">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center">
                <div className="text-xs text-gray-400">{isRtl ? "شهریه دوره کامل" : "Full course enrollment"}</div>
                <div className="text-right">
                  <span className="text-2xl font-black text-brand-primary">${course.price}</span>
                  <span className="text-xs text-gray-400 line-through block font-mono">${course.originalPrice}</span>
                </div>
              </div>

              {/* Bullet Quick Specs */}
              <div className="space-y-2 border-t border-gray-50 dark:border-slate-800/50 pt-3 text-[11px] text-gray-500 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>{isRtl ? "مدت زمان آموزش:" : "Duration:"}</span>
                  <span className="font-bold text-gray-800 dark:text-slate-200">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{isRtl ? "سطح آموزش:" : "Level:"}</span>
                  <span className="font-bold text-gray-800 dark:text-slate-200">{course.level}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{isRtl ? "گواهی دیجیتال پایان دوره:" : "Digital Certificate:"}</span>
                  <span className="font-bold text-brand-success">{course.certificateAvailable ? (isRtl ? "دارد" : "Available") : (isRtl ? "ندارد" : "No")}</span>
                </div>
              </div>

              {/* Enroll button */}
              <button
                onClick={() => onEnroll(course.id)}
                className={`w-full py-3 rounded-xl text-xs font-bold transition-all duration-300 shadow-md ${
                  isEnrolled 
                    ? "bg-brand-secondary text-white hover:bg-violet-700"
                    : "bg-brand-primary text-white hover:bg-blue-700"
                }`}
              >
                {isEnrolled ? (isRtl ? "ادامه یادگیری دوره (ورود)" : "Continue Study (Enrolled)") : (isRtl ? "همین حالا ثبت‌نام کنید" : "Enroll Now")}
              </button>
            </div>
          </div>
        </div>

        {/* Major details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white leading-snug">
              {isRtl ? course.titleFa : course.title}
            </h1>
            <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400 leading-relaxed">
              {isRtl ? course.descriptionFa : course.description}
            </p>
          </div>

          {/* Navigation Tab links inside Detail */}
          <div className="flex border-b border-gray-100 dark:border-slate-800 text-xs font-bold">
            <button
              onClick={() => setActiveTab("curriculum")}
              className={`pb-3 px-4 border-b-2 transition-all ${
                activeTab === "curriculum" 
                  ? "border-brand-primary text-brand-primary" 
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {isRtl ? "سرفصل‌های آموزشی" : "Curriculum"}
            </button>
            <button
              onClick={() => setActiveTab("faq")}
              className={`pb-3 px-4 border-b-2 transition-all ${
                activeTab === "faq" 
                  ? "border-brand-primary text-brand-primary" 
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {isRtl ? "سوالات متداول (FAQ)" : "FAQ"}
            </button>
            <button
              onClick={() => setActiveTab("instructor")}
              className={`pb-3 px-4 border-b-2 transition-all ${
                activeTab === "instructor" 
                  ? "border-brand-primary text-brand-primary" 
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {isRtl ? "مدرس دوره" : "Instructor"}
            </button>
          </div>

          {/* Tab content renders */}
          <div className="bg-white dark:bg-slate-900 rounded-[20px] p-6 border border-gray-100 dark:border-slate-800/80 premium-shadow">
            
            {activeTab === "curriculum" && (
              <div className="space-y-6">
                {course.curriculum.map((sect, i) => (
                  <div key={sect.id} className="space-y-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {isRtl ? sect.titleFa : sect.title}
                    </h3>
                    <div className="space-y-2">
                      {sect.lessons.map(lesson => (
                        <div 
                          key={lesson.id} 
                          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800/30 rounded-xl border border-gray-100/50 dark:border-slate-800/20 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            {lesson.isLocked ? (
                              <div className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-400">
                                🔐
                              </div>
                            ) : (
                              <div className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-slate-800/60 text-brand-primary flex items-center justify-center font-bold">
                                ▶
                              </div>
                            )}
                            <span className={`font-semibold ${lesson.isLocked ? "text-gray-400 line-through" : "text-gray-700 dark:text-slate-300"}`}>
                              {isRtl ? lesson.titleFa : lesson.title}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-gray-400">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "faq" && (
              <div className="space-y-4">
                {course.faq.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center">{isRtl ? "هیچ سوالی ثبت نشده است." : "No FAQs logged yet."}</p>
                ) : (
                  course.faq.map((item, idx) => (
                    <div key={idx} className="space-y-1.5 border-b border-gray-50 dark:border-slate-800/50 pb-3 last:border-b-0 last:pb-0">
                      <h4 className="text-xs font-bold text-gray-800 dark:text-white flex items-center gap-1">
                        <HelpCircle className="w-4 h-4 text-brand-primary" />
                        {isRtl ? item.qFa : item.q}
                      </h4>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 leading-relaxed pr-5">
                        {isRtl ? item.aFa : item.a}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === "instructor" && (
              <div className="flex flex-col md:flex-row gap-5 items-start">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200 shrink-0 mx-auto md:mx-0">
                  <img src={course.instructor.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-2 flex-1 text-center md:text-right">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">{course.instructor.name}</h4>
                    <p className="text-[10px] text-brand-secondary font-semibold">{isRtl ? course.instructor.roleFa : course.instructor.role}</p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed pr-1">
                    {isRtl ? course.instructor.bioFa : course.instructor.bio}
                  </p>
                  <div className="flex justify-center md:justify-start gap-4 text-[11px] text-gray-400 border-t border-gray-50 dark:border-slate-800/50 pt-2 font-mono">
                    <div>★ {course.instructor.rating} rating</div>
                    <div>👥 {course.instructor.studentsCount} students</div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
// 3. LESSON PLAYER VIEW component
// ==========================================
interface LessonPlayerViewProps {
  isRtl: boolean;
  course: Course;
  onBack: () => void;
  xpPoints: number;
  onAwardXP: (xp: number, coins: number) => void;
}

export function LessonPlayerView({ isRtl, course, onBack, xpPoints, onAwardXP }: LessonPlayerViewProps) {
  // Grab unlocked lessons
  const allLessons = course.curriculum.flatMap(s => s.lessons);
  const [currentLessonIndex, setCurrentLessonIndex] = React.useState(0);
  const currentLesson = allLessons[currentLessonIndex] || allLessons[0];

  const [activeTab, setActiveTab] = React.useState<"ai" | "notes" | "bookmarks">("ai");

  // Notes and Bookmark State
  const [userNotes, setUserNotes] = React.useState("");
  const [bookmarks, setBookmarks] = React.useState<string[]>([]);
  const [notesList, setNotesList] = React.useState<string[]>([]);

  // AI Tutor Integration States
  const [aiInput, setAiInput] = React.useState("");
  const [aiChatHistory, setAiChatHistory] = React.useState<{ role: "student" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: "سلام دوست من! من کتابیار و پشتیبان هوش مصنوعی لومینا هستم. اگر درباره درس‌های امروز، اصول طراحی یا کدهای نویسی سوالی داری، بپرس تا با دقت راهنمایی‌ات کنم! 🚀"
    }
  ]);
  const [aiLoading, setAiLoading] = React.useState(false);

  // Video complete XP logic helper
  const [videoCompleted, setVideoCompleted] = React.useState(false);

  const handleAddNote = () => {
    if (!userNotes) return;
    setNotesList(prev => [...prev, `${currentLesson.titleFa || currentLesson.title}: ${userNotes}`]);
    setUserNotes("");
  };

  const handleAddBookmark = () => {
    const mark = `${currentLesson.titleFa || currentLesson.title} (Duration: ${currentLesson.duration})`;
    if (!bookmarks.includes(mark)) {
      setBookmarks(prev => [...prev, mark]);
    }
  };

  const handleCompleteLesson = () => {
    if (!videoCompleted) {
      setVideoCompleted(true);
      onAwardXP(50, 10); // +50 XP and +10 Coins for completing video!
    }
  };

  const handleAISubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput.trim();
    setAiInput("");
    setAiChatHistory(prev => [...prev, { role: "student", text: userMsg }]);
    setAiLoading(true);

    try {
      const response = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          courseTitle: course.titleFa,
          currentLesson: currentLesson.titleFa,
          history: aiChatHistory
        }),
      });

      const data = await response.json();
      if (data.reply) {
        setAiChatHistory(prev => [...prev, { role: "ai", text: data.reply }]);
      } else {
        setAiChatHistory(prev => [...prev, { role: "ai", text: "متأسفانه در برقراری ارتباط با مدل هوش مصنوعی مشکلی پیش آمد. لطفاً دوباره تلاش کنید." }]);
      }
    } catch (err) {
      console.error(err);
      setAiChatHistory(prev => [...prev, { role: "ai", text: "خطایی رخ داد. آیا دسترسی به اینترنت دارید یا کلید API ثبت شده است؟" }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Back to course overview */}
      <button 
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white"
      >
        <ChevronRight className="w-4 h-4" />
        <span>{isRtl ? "بازگشت به جزئیات دوره" : "Back to Course overview"}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* VIDEO PLAYER & LESSON NAV (2/3 columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-950 rounded-[20px] overflow-hidden border border-slate-800 shadow-xl relative">
            
            {/* HTML5 Video embed using high quality placeholder streams */}
            <video 
              key={currentLesson.id}
              src={currentLesson.videoUrl}
              controls
              onEnded={handleCompleteLesson}
              className="w-full aspect-video bg-black"
            />
            
            {/* Video overlay rewards when ended */}
            {videoCompleted && (
              <div className="absolute top-4 left-4 bg-emerald-500/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-white text-[10px] font-bold flex items-center gap-1.5 shadow-lg animate-bounce">
                <span>✓ {isRtl ? "درس تکمیل شد! +۵۰ XP" : "Completed! +50 XP"}</span>
              </div>
            )}
          </div>

          {/* Lesson description */}
          <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl space-y-2">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              {isRtl ? currentLesson.titleFa : currentLesson.title}
            </h2>
            <p className="text-xs text-gray-400">
              {isRtl 
                ? "دوره جامع طراحی محصول • زمان کل آموزش: " + currentLesson.duration 
                : "Course Player Session • Duration: " + currentLesson.duration}
            </p>
            {currentLesson.notes && (
              <div className="p-3 bg-blue-50/50 dark:bg-slate-800/30 rounded-xl text-[11px] text-gray-600 dark:text-slate-400 leading-relaxed border border-blue-50/30">
                <strong>{isRtl ? "یادداشت درس:" : "Lesson Keynotes:"}</strong> {currentLesson.notes}
              </div>
            )}
          </div>

          {/* SESSIONS DIRECTORY */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{isRtl ? "لیست جلسات فصل" : "Lessons in this course"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {allLessons.map((les, index) => (
                <button
                  key={les.id}
                  onClick={() => {
                    setCurrentLessonIndex(index);
                    setVideoCompleted(false);
                  }}
                  disabled={les.isLocked}
                  className={`p-3 rounded-xl border text-right text-xs transition-all flex items-center justify-between ${
                    les.isLocked 
                      ? "opacity-50 cursor-not-allowed bg-gray-50 border-gray-100 text-gray-400" 
                      : currentLessonIndex === index
                        ? "bg-brand-primary text-white border-brand-primary font-bold shadow-md"
                        : "bg-white dark:bg-slate-900 hover:bg-gray-50 text-gray-700 dark:text-slate-300 border-gray-150 dark:border-slate-800"
                  }`}
                >
                  <span className="truncate">{isRtl ? les.titleFa : les.title}</span>
                  <span className="font-mono text-[9px] opacity-75">{les.duration}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* WORKSPACE & GEMINI AI TUTOR PANEL (1/3 columns) */}
        <div className="lg:col-span-1 flex flex-col min-h-[500px]">
          
          {/* Navigation tabs */}
          <div className="flex bg-gray-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold mb-3">
            <button
              onClick={() => setActiveTab("ai")}
              className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
                activeTab === "ai" 
                  ? "bg-white dark:bg-slate-700 text-brand-primary shadow-sm" 
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              {isRtl ? "پشتیبان هوشمند AI" : "AI Tutor"}
            </button>
            <button
              onClick={() => setActiveTab("notes")}
              className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
                activeTab === "notes" 
                  ? "bg-white dark:bg-slate-700 text-brand-primary shadow-sm" 
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {isRtl ? "دفترچه یادداشت" : "Notes"}
            </button>
            <button
              onClick={() => setActiveTab("bookmarks")}
              className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 ${
                activeTab === "bookmarks" 
                  ? "bg-white dark:bg-slate-700 text-brand-primary shadow-sm" 
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isRtl ? "نشان‌شده‌ها" : "Bookmarks"}
            </button>
          </div>

          {/* RENDER WINDOW */}
          <div className="flex-1 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between premium-shadow min-h-[400px]">
            
            {/* TAB 1: AI TUTOR */}
            {activeTab === "ai" && (
              <div className="flex-1 flex flex-col justify-between h-full">
                
                {/* Chat Feed */}
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[350px] pr-1">
                  {aiChatHistory.map((chat, idx) => (
                    <div 
                      key={idx}
                      className={`flex ${chat.role === "student" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`p-3 rounded-2xl max-w-[85%] text-xs ${
                        chat.role === "student"
                          ? "bg-brand-primary text-white rounded-br-none"
                          : "bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700/50 rounded-bl-none text-gray-800 dark:text-slate-200"
                      }`}>
                        {chat.role === "ai" ? formatMarkdown(chat.text) : <p>{chat.text}</p>}
                      </div>
                    </div>
                  ))}

                  {/* AI Response Skeleton */}
                  {aiLoading && (
                    <div className="flex justify-start">
                      <div className="p-3 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-800 rounded-2xl rounded-bl-none w-[70%] space-y-2">
                        <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse w-full" />
                        <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse w-[80%]" />
                        <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse w-[50%]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <form onSubmit={handleAISubmit} className="flex gap-2 border-t border-gray-50 dark:border-slate-800 pt-3 mt-3">
                  <input
                    type="text"
                    placeholder={isRtl ? "سوال بپرس... (مثلاً کنتراست رنگ چیست؟)" : "Ask AI Tutor..."}
                    value={aiInput}
                    onChange={e => setAiInput(e.target.value)}
                    disabled={aiLoading}
                    className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading}
                    className="p-2 bg-brand-primary text-white rounded-xl hover:bg-blue-700 transition active:scale-95 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: NOTEBOOK */}
            {activeTab === "notes" && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "ثبت یادداشت جدید" : "Add note"}</label>
                    <textarea
                      placeholder={isRtl ? "مطلب مهمی که از درس یاد گرفتید را بنویسید..." : "Write a study note..."}
                      value={userNotes}
                      onChange={e => setUserNotes(e.target.value)}
                      className="w-full h-20 p-2 border border-gray-150 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none"
                    />
                    <button
                      onClick={handleAddNote}
                      className="w-full py-1.5 bg-brand-primary text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 transition"
                    >
                      {isRtl ? "ذخیره در دفترچه" : "Save Note"}
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[180px] overflow-y-auto">
                    <h4 className="text-[10px] uppercase font-bold text-gray-400 border-b border-gray-50 pb-1">{isRtl ? "یادداشت‌های من" : "My Saved Notes"}</h4>
                    {notesList.length === 0 ? (
                      <p className="text-[10px] text-gray-400 text-center">{isRtl ? "هیچ یادداشتی ثبت نشده." : "No notes saved yet."}</p>
                    ) : (
                      notesList.map((note, idx) => (
                        <div key={idx} className="p-2.5 bg-gray-50 dark:bg-slate-800 rounded-lg text-[10px] border border-gray-100 dark:border-slate-700/40 text-gray-600 dark:text-slate-400 leading-relaxed">
                          {note}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: BOOKMARKS */}
            {activeTab === "bookmarks" && (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <button
                    onClick={handleAddBookmark}
                    className="w-full py-2 border border-dashed border-gray-250 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <BookmarkCheck className="w-4 h-4 text-brand-primary" />
                    <span>{isRtl ? "نشان کردن این بخش از درس" : "Bookmark this session"}</span>
                  </button>

                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase font-bold text-gray-400 border-b border-gray-50 pb-1">{isRtl ? "نشان‌های ذخیره شده" : "Bookmarks list"}</h4>
                    {bookmarks.length === 0 ? (
                      <p className="text-[10px] text-gray-400 text-center">{isRtl ? "هیچ بخشی نشان نشده." : "No bookmarks added."}</p>
                    ) : (
                      bookmarks.map((b, i) => (
                        <div key={i} className="p-2 bg-blue-50/50 dark:bg-slate-800 text-brand-primary rounded-lg text-[10px] border border-blue-50/20 font-bold flex items-center justify-between">
                          <span>{b}</span>
                          <span className="text-[8px] px-1 bg-blue-100 rounded text-blue-600">Active</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
