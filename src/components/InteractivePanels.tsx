/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Trophy,
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  Upload,
  Calendar,
  CreditCard,
  Crown,
  Users,
  TrendingUp,
  Cpu,
  Bookmark,
  Share2,
  Download,
  AlertTriangle,
  Flame,
  Zap,
  Trash2,
  Coins,
  ShieldAlert,
  Send,
  Plus,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  MessageSquare,
  HelpCircle,
  Activity,
  Check,
  BarChart3,
  ArrowUp,
  Eye,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Heart,
  Search,
  Filter,
  Sparkles,
  Shield
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

import { 
  Quiz, 
  Assignment, 
  LiveClass, 
  WalletTransaction, 
  SubscriptionPlan, 
  LeaderboardEntry,
  Badge,
  SystemLog
} from "../types";
import { 
  QUIZ_DATA, 
  ASSIGNMENTS, 
  LIVE_CLASSES, 
  WALLET_TRANSACTIONS, 
  SUBSCRIPTION_PLANS, 
  LEADERBOARD_DATA,
  BADGES,
  MISSIONS,
  SYSTEM_LOGS
} from "../data";

// ==========================================
// 1. QUIZ VIEW COMPONENT
// ==========================================
interface QuizViewProps {
  isRtl: boolean;
  onAwardXP: (xp: number, coins: number) => void;
  onComplete: () => void;
}

export function QuizView({ isRtl, onAwardXP, onComplete }: QuizViewProps) {
  const quiz = QUIZ_DATA[0];
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [selectedOption, setSelectedOption] = React.useState<string | null>(null);
  const [fillBlankAnswer, setFillBlankAnswer] = React.useState("");
  const [matchingAnswers, setMatchingAnswers] = React.useState<Record<string, string>>({});
  
  const [timeLeft, setTimeLeft] = React.useState(180); // 3 minutes
  const [showResult, setShowResult] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [answersChecked, setAnswersChecked] = React.useState<boolean[]>([]);

  // Simple Timer
  React.useEffect(() => {
    if (timeLeft <= 0 || showResult) return;
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showResult]);

  const currentQuestion = quiz.questions[currentIdx];

  const handleOptionSelect = (opt: string) => {
    setSelectedOption(opt);
  };

  const handleMatchingSelect = (left: string, right: string) => {
    setMatchingAnswers(prev => ({ ...prev, [left]: right }));
  };

  const handleCheckAnswer = () => {
    let isCorrect = false;
    
    if (currentQuestion.type === "multiple_choice") {
      isCorrect = selectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === "fill_blank") {
      isCorrect = fillBlankAnswer.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    } else if (currentQuestion.type === "matching") {
      isCorrect = Object.keys(matchingAnswers).length >= 2;
    }

    setAnswersChecked(prev => [...prev, isCorrect]);
    if (isCorrect) setScore(s => s + 33);

    // Transition to next question or show final score
    if (currentIdx < quiz.questions.length - 1) {
      setTimeout(() => {
        setCurrentIdx(c => c + 1);
        setSelectedOption(null);
        setFillBlankAnswer("");
        setMatchingAnswers({});
      }, 1000);
    } else {
      setTimeout(() => {
        setShowResult(true);
        // Award XP and coins on completion
        onAwardXP(100, 20); // Award 100 XP and 20 Coins!
      }, 1000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Donut Pie data for results
  const pieData = [
    { name: isRtl ? "پاسخ‌های صحیح" : "Correct Answers", value: Math.max(1, score), color: "#10B981" },
    { name: isRtl ? "پاسخ‌های نادرست" : "Incorrect/Remaining", value: Math.max(1, 100 - score), color: "#EF4444" }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[20px] p-6 premium-shadow space-y-6">
      
      {/* Historical Stats Chart (Only shown during active exam session) */}
      {!showResult && (
        <div className="p-5 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-150/60 dark:border-slate-800/80 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-slate-500 block tracking-wider">
              {isRtl ? "📊 کارنامه و تحلیل مقایسه‌ای آزمون‌های شما" : "📊 Your Recent Quiz Performance History"}
            </span>
            <span className="text-[9px] font-bold text-brand-primary bg-blue-50 dark:bg-slate-800 px-2 py-0.5 rounded-full">
              {isRtl ? "مجموعاً ۴ آزمون" : "4 exams total"}
            </span>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={EXAM_HISTORY} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorQuiz" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-800/40" vertical={false} />
                <XAxis dataKey="quiz" tickLine={false} axisLine={false} tickFormatter={(v) => v.split(" ").slice(-2).join(" ")} style={{ fontSize: '9px', fill: '#94a3b8', fontWeight: 'bold' }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} style={{ fontSize: '9px', fill: '#94a3b8' }} />
                <Tooltip content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-bold text-right space-y-1.5 max-w-[220px]">
                        <p className="text-gray-950 dark:text-white font-extrabold leading-tight">{payload[0].payload.quiz}</p>
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-slate-800 pt-1">
                          <span className="text-gray-400">{isRtl ? "نمره مکتسبه:" : "Score:"}</span>
                          <span className="text-brand-primary font-black font-mono text-[13px]">{payload[0].value}%</span>
                        </div>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 p-1.5 rounded-lg mt-1 font-normal leading-normal">
                          {payload[0].payload.feedback}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Area type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorQuiz)" activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white">
            {isRtl ? quiz.titleFa : quiz.title}
          </h2>
          <span className="text-xs text-gray-400">
            {isRtl ? `سوال ${currentIdx + 1} از ${quiz.questions.length}` : `Question ${currentIdx + 1} of ${quiz.questions.length}`}
          </span>
        </div>

        {/* Timer indicator */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 dark:bg-slate-800 text-brand-danger rounded-xl font-mono text-xs font-bold">
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Question Text */}
            <h3 className="text-sm font-bold text-gray-800 dark:text-slate-100 leading-relaxed">
              {isRtl ? currentQuestion.questionFa : currentQuestion.question}
            </h3>

            {/* RENDER QUESTION BY TYPE */}
            {currentQuestion.type === "multiple_choice" && (
              <div className="grid grid-cols-1 gap-3 text-xs">
                {currentQuestion.options?.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleOptionSelect(opt)}
                    className={`w-full p-4 rounded-xl text-right border transition-all ${
                      selectedOption === opt
                        ? "bg-blue-50/50 border-brand-primary text-brand-primary dark:bg-slate-800"
                        : "bg-gray-50 hover:bg-gray-100 border-gray-150 dark:bg-slate-800/20 dark:border-slate-800 text-gray-700 dark:text-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {currentQuestion.type === "fill_blank" && (
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder={isRtl ? "پاسخ خود را اینجا بنویسید..." : "Write your answer here..."}
                  value={fillBlankAnswer}
                  onChange={e => setFillBlankAnswer(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800/30 border border-gray-150 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
              </div>
            )}

            {currentQuestion.type === "matching" && (
              <div className="grid grid-cols-2 gap-4 text-xs">
                {/* Left Side elements */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-gray-400">{isRtl ? "اصطلاحات" : "Term"}</span>
                  {currentQuestion.matchingPairs?.map((pair, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border border-gray-150 dark:border-slate-800 text-gray-800 dark:text-slate-200">
                      {isRtl ? pair.leftFa : pair.left}
                    </div>
                  ))}
                </div>
                {/* Right Side choices to connect (simulation select) */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-gray-400">{isRtl ? "تعاریف مرتبط" : "Definition"}</span>
                  {currentQuestion.matchingPairs?.map((pair, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleMatchingSelect(pair.left, pair.right)}
                      className={`w-full p-3 text-right rounded-lg border text-gray-600 dark:text-slate-300 transition-all ${
                        matchingAnswers[pair.left] === pair.right
                          ? "bg-violet-50/50 border-brand-secondary text-brand-secondary dark:bg-slate-800"
                          : "bg-white dark:bg-slate-900 border-gray-150 dark:border-slate-800"
                      }`}
                    >
                      {isRtl ? pair.rightFa : pair.right}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Check/Next CTA */}
            <button
              onClick={handleCheckAnswer}
              className="w-full py-3 bg-brand-primary hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all duration-300 active:scale-95"
            >
              {isRtl ? "ثبت پاسخ و بعدی" : "Submit Answer"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-6 space-y-6"
          >
            <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-800 text-brand-success rounded-full flex items-center justify-center mx-auto shadow-md">
              <Trophy className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {isRtl ? "آزمون پایان یافت!" : "Quiz Completed successfully!"}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                {isRtl 
                  ? `تبریک! شما این چالش آموزشی را با نمره ${score}% تکمیل کردید.` 
                  : `Congratulations! You scored ${score}% on this evaluation.`}
              </p>
            </div>

            {/* Gorgeous Recharts Donut Pie Chart of Results */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 bg-slate-50 dark:bg-slate-800/20 p-5 rounded-2xl max-w-md mx-auto border border-gray-100 dark:border-slate-800/50">
              <div className="w-32 h-32 relative flex items-center justify-center shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={36}
                      outerRadius={50}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-gray-900 dark:text-white font-mono">{score}%</span>
                  <span className="text-[8px] text-gray-400 font-bold uppercase">{isRtl ? "نمره نهایی" : "Final Score"}</span>
                </div>
              </div>
              
              <div className="text-right space-y-2 text-xs flex-1">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-gray-600 dark:text-slate-300 font-medium">{isRtl ? "پاسخ‌های صحیح" : "Correct Answers"}</span>
                  </div>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">{score}%</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="text-gray-600 dark:text-slate-300 font-medium">{isRtl ? "پاسخ‌های نادرست / مانده" : "Incorrect / Left"}</span>
                  </div>
                  <span className="font-bold text-red-600 dark:text-red-400 font-mono">{100 - score}%</span>
                </div>
              </div>
            </div>

            {/* Reward Summary */}
            <div className="bg-emerald-50/50 dark:bg-slate-800/40 p-3 rounded-2xl border border-emerald-50/20 max-w-sm mx-auto flex items-center justify-center gap-3">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400">✓ پاداش: +۱۰۰ XP • +۲۰ سکه</span>
            </div>

            {/* Complete action */}
            <button
              onClick={onComplete}
              className="px-6 py-2.5 bg-brand-secondary hover:bg-violet-700 text-white text-xs font-bold rounded-xl shadow transition"
            >
              {isRtl ? "بازگشت به برنامه" : "Back to Course"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 2. ASSIGNMENT UPLOADER COMPONENT
// ==========================================
export function AssignmentView({ isRtl }: { isRtl: boolean }) {
  const [selectedFile, setSelectedFile] = React.useState<any | null>(null);
  const [inputText, setInputText] = React.useState("");
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [assignment, setAssignment] = React.useState<Assignment>(ASSIGNMENTS[0]);

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropMock = (e: React.DragEvent) => {
    e.preventDefault();
    setSelectedFile({
      name: "homework_design_wireframe.pdf",
      size: "2.4 MB",
      type: "application/pdf"
    });
  };

  const handleSubmitAssignment = () => {
    if (!selectedFile && !inputText) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setSelectedFile(null);
      setInputText("");
      setAssignment(prev => ({ ...prev, status: "Submitted" }));
    }, 2000);
  };

  // Chart data for assignments progress
  const assignmentsProgressData = [
    { module: isRtl ? "وایرفریمینگ" : "Wireframing", score: 94, classAvg: 82 },
    { module: isRtl ? "کامپوننت‌ها" : "Components", score: 88, classAvg: 80 },
    { module: isRtl ? "ریورپاد موبایل" : "Riverpod Mobile", score: 78, classAvg: 75 },
    { module: isRtl ? "پروژه نهایی" : "Final Project", score: 92, classAvg: 85 }
  ];

  return (
    <div className="space-y-6">
      {/* Analytics header cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1 text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "کل تکالیف ارسالی" : "Total submitted"}</span>
            <div className="text-lg font-black text-gray-950 dark:text-white font-mono">۴ تکلیف</div>
          </div>
          <div className="w-10 h-10 bg-blue-50 dark:bg-slate-800 text-brand-primary rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1 text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "میانگین نمره تمرین‌ها" : "Average grade"}</span>
            <div className="text-lg font-black text-brand-secondary font-mono">۸۸٪</div>
          </div>
          <div className="w-10 h-10 bg-violet-50 dark:bg-slate-800 text-brand-secondary rounded-xl flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="space-y-1 text-right">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "در انتظار تصحیح منتور" : "Pending mentor review"}</span>
            <div className="text-lg font-black text-amber-600 dark:text-amber-400 font-mono">۱ مورد</div>
          </div>
          <div className="w-10 h-10 bg-amber-50 dark:bg-slate-800 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* BarChart of Grade Outcomes */}
      <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-6 rounded-[24px] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider block">
              {isRtl ? "📊 کارنامه تحلیلی و مقایسه عملکرد تکالیف" : "📊 Assignment Evaluation Scores Analytics"}
            </span>
            <span className="text-xs text-gray-500 dark:text-slate-400 block mt-0.5">
              {isRtl ? "مقایسه نمره‌های فردی شما با میانگین کل کلاس در سرفصل‌های اصلی" : "Compare your grade performance against the class benchmark average."}
            </span>
          </div>
          {/* Legend indicator */}
          <div className="flex gap-4 text-[10px] font-bold">
            <span className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-violet-500"></span>
              {isRtl ? "نمره شما" : "Your score"}
            </span>
            <span className="flex items-center gap-1.5 text-indigo-400 dark:text-indigo-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-300"></span>
              {isRtl ? "میانگین کلاس" : "Class Average"}
            </span>
          </div>
        </div>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={assignmentsProgressData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0.9}/>
                </linearGradient>
                <linearGradient id="colorClass" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C7D2FE" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#E0E7FF" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/40" vertical={false} />
              <XAxis dataKey="module" tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8' }} />
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-bold text-right space-y-1.5">
                      <p className="text-gray-950 dark:text-white font-black">{payload[0].payload.module}</p>
                      <div className="flex items-center justify-between gap-5 border-t border-gray-100 dark:border-slate-800 pt-1">
                        <span className="text-violet-600 dark:text-violet-400">{isRtl ? "نمره مکتسبه:" : "Your Score:"}</span>
                        <span className="text-violet-600 dark:text-violet-400 font-black font-mono">{payload[0].value}%</span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-indigo-400">{isRtl ? "میانگین همکلاسی‌ها:" : "Class Average:"}</span>
                        <span className="text-indigo-400 font-black font-mono">{payload[1].value}%</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }} />
              <Bar dataKey="score" fill="url(#colorScore)" radius={[6, 6, 0, 0]} barSize={16} />
              <Bar dataKey="classAvg" fill="url(#colorClass)" radius={[6, 6, 0, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Assignment details and submission form */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[20px] p-6 premium-shadow space-y-4">
        
        {/* Title / Description */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="px-2.5 py-0.5 bg-amber-50 dark:bg-slate-800 text-brand-warning font-bold rounded-md font-mono">{assignment.dueDate}</span>
            <span className="text-gray-400">Status: {assignment.status}</span>
          </div>
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white">
            {isRtl ? assignment.titleFa : assignment.title}
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            {isRtl ? assignment.descriptionFa : assignment.description}
          </p>
        </div>

        {/* Input box */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "پاسخ متنی تمرین (لینک یا متن)" : "Text response"}</label>
          <textarea
            placeholder={isRtl ? "لینک فیگما یا توضیحات تکمیلی پروژه خود را بنویسید..." : "Write any remarks or Figma links..."}
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            className="w-full h-24 p-3 border border-gray-150 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/30 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none"
          />
        </div>

        {/* Drag and drop file select */}
        <div 
          onDragOver={handleDragOver}
          onDrop={handleDropMock}
          className="border-2 border-dashed border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/30 rounded-2xl p-6 text-center cursor-pointer space-y-2 transition-all relative"
        >
          <input 
            type="file" 
            onChange={handleFileUploadMock}
            className="absolute inset-0 opacity-0 cursor-pointer" 
          />
          <Upload className="w-8 h-8 text-gray-400 mx-auto" />
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-gray-700 dark:text-slate-300">
              {isRtl ? "انتخاب یا رها کردن فایل تمرین" : "Drop assignment files here"}
            </div>
            <p className="text-[10px] text-gray-400">PDF, PNG, JPG {isRtl ? "تا حداکثر ۱۰ مگابایت" : "up to 10MB"}</p>
          </div>
        </div>

        {/* Selected file visual */}
        {selectedFile && (
          <div className="p-3 bg-blue-50/50 dark:bg-slate-800 border border-blue-50/20 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-primary" />
              <div>
                <div className="font-bold text-gray-800 dark:text-slate-200">{selectedFile.name}</div>
                <span className="text-[10px] text-gray-400 font-mono">{selectedFile.size}</span>
              </div>
            </div>
            <button 
              onClick={() => setSelectedFile(null)}
              className="text-gray-400 hover:text-red-500 font-extrabold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Success Alert */}
        {isSuccess && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
            <span className="font-bold">{isRtl ? "پروژه تمرینی با موفقیت بارگذاری و ارسال شد!" : "Assignment uploaded successfully!"}</span>
          </div>
        )}

        {/* Submit action */}
        <button
          onClick={handleSubmitAssignment}
          disabled={!selectedFile && !inputText}
          className="w-full py-2.5 bg-brand-primary hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow transition disabled:opacity-50"
        >
          {isRtl ? "ارسال تمرین برای منتور" : "Submit Assignment"}
        </button>

      </div>
    </div>
  );
}

// ==========================================
// 3. LIVE CLASS WEBINARS PANEL
// ==========================================
const PRESET_MESSAGES = [
  { sender: "محمدرضا علوی", text: "سلام به همگی، صدا و تصویر عالیه استاد 🙌", isTeacher: false, time: "۱۹:۳۰" },
  { sender: "سارا احمدی (مدرس)", text: "سلام بچه‌ها، خوش آمدید. تا ۲ دقیقه دیگه مبحث Clean Architecture رو استارت می‌زنیم.", isTeacher: true, time: "۱۹:۳۱" },
  { sender: "الهام حسینی", text: "استاد پروژه تمرینی وایرفریم سفارش غذا رو نمره‌گذاری کردین؟", isTeacher: false, time: "۱۹:۳۱" },
  { sender: "علی موسوی", text: "من خیلی منتظر این مبحث بودم، سرفصل Riverpod فوق‌العاده کاربردیه.", isTeacher: false, time: "۱۹:۳۲" },
  { sender: "زهرا کریمی", text: "بخش مدیریت خطاها و رفرش توکن هم توی کلاس امشب بررسی میشه؟", isTeacher: false, time: "۱۹:۳۳" },
  { sender: "رضا محمدی", text: "من کدهای Riverpod رو توی پروژه جدیدم استفاده کردم، واقعاً مدیریت ایالت‌ها لذت‌بخش شده.", isTeacher: false, time: "۱۹:۳۴" },
  { sender: "مرتضی عباسی", text: "ممنون از آکادمی لومینا بابت برگزاری مستمر این جلسات رفع اشکال زنده.", isTeacher: false, time: "۱۹:۳۵" },
  { sender: "نسیم راد", text: "فایل فیگمای پروژه امشب رو توی پنل دانلود قرار میدین؟", isTeacher: false, time: "۱۹:۳۶" },
  { sender: "وحید کرمی", text: "استفاده از Clean Architecture توی پروژه‌های کوچیک چطور؟ پیشنهاد میشه؟", isTeacher: false, time: "۱۹:۳۷" },
  { sender: "پرستو احمدی", text: "پاسخ به سوالات خیلی منظم انجام میشه. عالی هستید.", isTeacher: false, time: "۱۹:۳۸" }
];

export function LiveClassView({ isRtl }: { isRtl: boolean }) {
  const [activeTab, setActiveTab] = React.useState<"all" | "live" | "upcoming">("all");
  const [joinedWebinarId, setJoinedWebinarId] = React.useState<string | null>(null);
  const [registeredWebinarIds, setRegisteredWebinarIds] = React.useState<string[]>([]);
  
  // Custom Live Lecture states
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [volume, setVolume] = React.useState(80);
  const [isMuted, setIsMuted] = React.useState(false);
  const [resolution, setResolution] = React.useState("1080p");
  const [lectureSlide, setLectureSlide] = React.useState(1);
  const [latency, setLatency] = React.useState(35); // in ms
  
  // Real-time Chat Simulation states
  const [chatMessages, setChatMessages] = React.useState<Array<{ sender: string, text: string, isMe?: boolean, isTeacher?: boolean, time: string }>>([
    { sender: "محمدرضا علوی", text: "سلام به همگی، صدا و تصویر عالیه استاد 🙌", time: "۱۹:۳۰" },
    { sender: "سارا احمدی (مدرس)", text: "سلام بچه‌ها، خوش آمدید. تا ۲ دقیقه دیگه مبحث Clean Architecture رو استارت می‌زنیم.", isTeacher: true, time: "۱۹:۳۱" },
    { sender: "الهام حسینی", text: "استاد پروژه تمرینی وایرفریم سفارش غذا رو نمره‌گذاری کردین؟", time: "۱۹:۳۱" },
  ]);
  const [newComment, setNewComment] = React.useState("");
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  // Live Q&A system
  const [qaList, setQaList] = React.useState([
    { id: 1, sender: "مریم نوری", text: "تفاوت اصلی بین AsyncNotifier و StateNotifier سنتی در ریورپاد چیست؟", votes: 14, votedByMe: false },
    { id: 2, sender: "آرش امیری", text: "آیا برای پروژه‌های فلاتر با مقیاس متوسط هم باید لایه‌های Domain و Data را کاملاً تفکیک کنیم؟", votes: 9, votedByMe: false },
    { id: 3, sender: "سینا مهدوی", text: "چگونه می‌توان با Dio اینترسپتوری بنویسیم که توکن‌های ریفرش منقضی شده را خودکار تمدید کند؟", votes: 5, votedByMe: false }
  ]);
  const [newQuestion, setNewQuestion] = React.useState("");
  const [activeLecturePanel, setActiveLecturePanel] = React.useState<"chat" | "qa" | "poll">("chat");

  // Live Poll Simulator
  const [pollVoted, setPollVoted] = React.useState(false);
  const [pollSelection, setPollSelection] = React.useState<string | null>(null);
  const [pollVotes, setPollVotes] = React.useState({ optionA: 45, optionB: 30, optionC: 15 });

  // Handle auto scrolling in chat
  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Network connection fluctuations simulation
  React.useEffect(() => {
    if (!joinedWebinarId) return;
    const interval = setInterval(() => {
      setLatency(prev => Math.max(25, Math.min(85, prev + Math.floor(Math.random() * 11) - 5)));
    }, 4000);
    return () => clearInterval(interval);
  }, [joinedWebinarId]);

  // Simulate incoming live chat comments
  React.useEffect(() => {
    if (!joinedWebinarId || activeLecturePanel !== "chat") return;
    
    let messageIdx = 3;
    const interval = setInterval(() => {
      if (messageIdx < PRESET_MESSAGES.length) {
        const nextMsg = PRESET_MESSAGES[messageIdx];
        setChatMessages(prev => [...prev, {
          sender: nextMsg.sender,
          text: nextMsg.text,
          isTeacher: nextMsg.isTeacher,
          time: new Date().toLocaleTimeString("fa-IR", { hour: '2-digit', minute: '2-digit' })
        }]);
        messageIdx++;
      } else {
        // Reset or push randomized comments
        const randomNames = ["کامران", "نیلوفر", "سپهر", "مینا", "بهروز"];
        const randomTexts = [
          "اسلایدها خیلی واضحن ممنون",
          "این بخش امنیتی عالی بود 👌",
          "من حتما این رو توی گیت‌هاب پیاده می‌کنم",
          "فوق‌العاده مفیده",
          "کلاس ضبط هم میشه بعدا ببینیم؟"
        ];
        const rIdx = Math.floor(Math.random() * randomNames.length);
        setChatMessages(prev => [...prev, {
          sender: randomNames[rIdx],
          text: randomTexts[rIdx],
          time: new Date().toLocaleTimeString("fa-IR", { hour: '2-digit', minute: '2-digit' })
        }]);
      }
    }, 7000);

    return () => clearInterval(interval);
  }, [joinedWebinarId, activeLecturePanel]);

  // Toggle seat booking and calendar generation
  const handleToggleRegistration = (live: any) => {
    const isRegistered = registeredWebinarIds.includes(live.id);
    if (isRegistered) {
      setRegisteredWebinarIds(prev => prev.filter(id => id !== live.id));
    } else {
      setRegisteredWebinarIds(prev => [...prev, live.id]);
      
      // Generate and Download custom real-world standard .ics file
      try {
        const dtStart = "20260710T193000Z";
        const dtEnd = "20260710T210000Z";
        const icsContent = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Lumina Academy//NONSGML Event Calendar//EN",
          "BEGIN:VEVENT",
          `UID:webinar-${live.id}@lumina.ed`,
          `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
          `SUMMARY:Lumina.ed - ${live.titleFa}`,
          `DESCRIPTION:کلاس آنلاین وبینار زنده با مدرس ${live.instructorName}. لینک ورود در پنل لومینا.`,
          `DTSTART:${dtStart}`,
          `DTEND:${dtEnd}`,
          "LOCATION:اتاق پخش زنده لومینا (Lumina Live Arena)",
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");

        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Lumina_Webinar_${live.id}.ics`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error("Failed to generate ICS file: ", err);
      }
    }
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setChatMessages(prev => [...prev, {
      sender: isRtl ? "شما" : "You",
      text: newComment,
      isMe: true,
      time: new Date().toLocaleTimeString("fa-IR", { hour: '2-digit', minute: '2-digit' })
    }]);
    setNewComment("");
  };

  const handleSendQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setQaList(prev => [...prev, {
      id: prev.length + 1,
      sender: isRtl ? "شما" : "You",
      text: newQuestion,
      votes: 1,
      votedByMe: true
    }]);
    setNewQuestion("");
  };

  const handleUpvoteQuestion = (id: number) => {
    setQaList(prev => prev.map(q => {
      if (q.id === id) {
        return {
          ...q,
          votes: q.votedByMe ? q.votes - 1 : q.votes + 1,
          votedByMe: !q.votedByMe
        };
      }
      return q;
    }));
  };

  const handleVotePoll = (option: "A" | "B" | "C") => {
    if (pollVoted) return;
    setPollSelection(option);
    setPollVoted(true);
    setPollVotes(prev => ({
      ...prev,
      optionA: option === "A" ? prev.optionA + 1 : prev.optionA,
      optionB: option === "B" ? prev.optionB + 1 : prev.optionB,
      optionC: option === "C" ? prev.optionC + 1 : prev.optionC,
    }));
  };

  const totalPollVotes = pollVotes.optionA + pollVotes.optionB + pollVotes.optionC;
  const getPercent = (val: number) => Math.round((val / totalPollVotes) * 100);

  // Filter webinars
  const filteredWebinars = LIVE_CLASSES.filter(live => {
    if (activeTab === "live") return live.isLive;
    if (activeTab === "upcoming") return !live.isLive;
    return true;
  });

  // If user has active live stream session running, render the Live Classroom Arena
  if (joinedWebinarId) {
    const activeWebinar = LIVE_CLASSES.find(w => w.id === joinedWebinarId) || LIVE_CLASSES[0];
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-5"
      >
        {/* Arena Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping shrink-0" />
            <div>
              <h2 className="text-sm font-bold text-gray-950 dark:text-white flex items-center gap-1.5">
                <span>{isRtl ? "پخش زنده آکادمی لومینا" : "Lumina Live Lecture Studio"}</span>
                <span className="text-[10px] px-2 py-0.5 bg-red-50 dark:bg-red-950/30 text-red-500 border border-red-100 dark:border-red-900/40 rounded-full font-black uppercase tracking-widest font-mono">LIVE</span>
              </h2>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {isRtl ? `${activeWebinar.titleFa} • مدرس: ${activeWebinar.instructorName}` : `${activeWebinar.title} • Trainer: ${activeWebinar.instructorName}`}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setJoinedWebinarId(null)}
            className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-300 text-[10px] font-bold rounded-lg border border-gray-100 dark:border-slate-800 transition-all"
          >
            {isRtl ? "← خروج از کلاس" : "← Exit Lecture"}
          </button>
        </div>

        {/* Main Classroom Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* LEFT/MAIN: Interactive Video stream simulator */}
          <div className="lg:col-span-2 space-y-3">
            <div className="aspect-video bg-gray-950 rounded-2xl overflow-hidden relative border border-gray-900 shadow-lg flex flex-col justify-between p-4">
              
              {/* Overlay Top bar indicators */}
              <div className="flex justify-between items-center z-10 pointer-events-none">
                <div className="px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-[9px] text-gray-200 flex items-center gap-1.5 font-mono">
                  <Activity className="w-3 h-3 text-emerald-400" />
                  <span>{latency}ms Latency</span>
                </div>
                <div className="px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-[9px] text-gray-200 flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-brand-primary" />
                  <span>۳۴۲ {isRtl ? "دانشجو آنلاین" : "Live"}</span>
                </div>
              </div>

              {/* Dynamic Presentation Slide Mockup */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none bg-[#0a0f1d] text-white">
                <div className="space-y-4 max-w-md">
                  <div className="text-[9px] text-blue-400 uppercase font-bold tracking-widest font-mono">Lumina Masterclass Presentation</div>
                  <AnimatePresence mode="wait">
                    {lectureSlide === 1 ? (
                      <motion.div 
                        key="slide-1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-2"
                      >
                        <h4 className="text-base md:text-xl font-serif font-black text-white leading-tight">
                          فصل ۴: پیاده‌سازی عملی معماری کلین (Clean Architecture) در پروژه‌های Enterprise فلاتر
                        </h4>
                        <p className="text-[10px] md:text-xs text-slate-400">
                          بخش اول: جداسازی لایه Domain، تعریف Entityها و معرفی Use Caseها بدون وابستگی خارجی.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="slide-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        <h4 className="text-base md:text-xl font-serif font-black text-amber-300 leading-tight">
                          نمای کلی جریان داده (Data Flow) در معماری کلین
                        </h4>
                        <div className="w-full flex justify-center gap-3 py-2 text-[9px] font-mono">
                          <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-md border border-blue-500/30">UI / Presenter</span>
                          <span className="text-gray-500 self-center">→</span>
                          <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-md border border-purple-500/30">Use Cases</span>
                          <span className="text-gray-500 self-center">→</span>
                          <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-md border border-cyan-500/30">Repositories</span>
                          <span className="text-gray-500 self-center">→</span>
                          <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-md border border-green-500/30">Data Sources</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-slate-400">
                          وابستگی‌ها همیشه رو به داخل هستند. لایه بیرونی‌تر لایه درونی‌تر را می‌شناسد، اما لایه درونی هرگز لایه بیرونی را لمس نمی‌کند.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Floating Presenter Video Bubble */}
                <div className="absolute bottom-16 right-4 w-16 h-16 rounded-full overflow-hidden border-2 border-brand-primary shadow-xl z-20">
                  <img src={activeWebinar.instructorAvatar} alt="Presenter" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-0.5">
                    <span className="text-[7px] text-gray-200 font-bold">سارا احمدی</span>
                  </div>
                </div>
              </div>

              {/* Player Controls */}
              <div className="w-full z-10 bg-black/70 backdrop-blur-md p-2.5 rounded-xl flex items-center justify-between text-xs text-white border border-white/5 gap-3">
                <div className="flex items-center gap-2.5">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1 hover:bg-white/10 rounded-lg transition-colors text-gray-300 hover:text-white"
                    >
                      {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={isMuted ? 0 : volume} 
                      onChange={(e) => {
                        setVolume(Number(e.target.value));
                        if (isMuted) setIsMuted(false);
                      }}
                      className="w-16 md:w-20 accent-brand-primary cursor-pointer h-1 bg-gray-600 rounded-lg"
                    />
                  </div>
                </div>

                {/* Slides selector */}
                <div className="flex items-center gap-1 bg-white/5 rounded-lg px-2 py-0.5 border border-white/5">
                  <span className="text-[8px] text-slate-400">{isRtl ? "اسلاید" : "Slide"}:</span>
                  <button 
                    onClick={() => setLectureSlide(1)}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${lectureSlide === 1 ? "bg-brand-primary text-white" : "text-gray-300"}`}
                  >
                    ۱
                  </button>
                  <button 
                    onClick={() => setLectureSlide(2)}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${lectureSlide === 2 ? "bg-brand-primary text-white" : "text-gray-300"}`}
                  >
                    ۲
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <select 
                    value={resolution} 
                    onChange={(e) => setResolution(e.target.value)}
                    className="bg-white/10 hover:bg-white/15 text-[9px] font-bold text-gray-200 focus:outline-none rounded border border-white/10 p-0.5 cursor-pointer font-mono"
                  >
                    <option value="1080p" className="bg-slate-900">1080p C-HQ</option>
                    <option value="720p" className="bg-slate-900">720p HD</option>
                    <option value="480p" className="bg-slate-900">480p SD</option>
                  </select>
                  <button className="p-1 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Slide and presentation summary beneath the video */}
            <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl shadow-sm space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-950 dark:text-white">{isRtl ? "درباره جلسه زنده امشب" : "Session Overview"}</span>
                <span className="text-[10px] text-brand-primary font-bold font-mono">LMA-2026-LIVE</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                {isRtl 
                  ? "در این کارگاه تعاملی، سارا احمدی به متدولوژی‌های پیاده‌سازی معماری لایه‌ای تمیز (SOLID Clean Architecture) می‌پردازد. چگونگی طراحی ریپازیتوری‌ها با استفاده از پکیج Dio و احراز هویت هوشمند با توکن‌های Jwt از محورهای اصلی کلاس امروز است. سوالات خود را ثبت کرده و در نظرسنجی کلاس مشارکت کنید."
                  : "In this interactive workshop, Sarah Ahmadi addresses Clean Architecture methodology. Key topics include repository design using Dio, state handling with Riverpod AsyncNotifier, and authentication with tokens."}
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: Chat, Q&A and Poll Panels */}
          <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col h-[450px]">
            
            {/* Interactive panel tabs */}
            <div className="flex bg-gray-50 dark:bg-slate-800/50 border-b border-gray-150 dark:border-slate-800/80 p-1 text-[11px] font-bold">
              <button 
                onClick={() => setActiveLecturePanel("chat")}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 transition ${activeLecturePanel === "chat" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isRtl ? "گفتگو" : "Chat"}</span>
              </button>
              <button 
                onClick={() => setActiveLecturePanel("qa")}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 transition ${activeLecturePanel === "qa" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{isRtl ? "پرسش‌ها" : "Q&A"}</span>
                {qaList.length > 0 && (
                  <span className="w-1.5 h-1.5 bg-brand-primary rounded-full" />
                )}
              </button>
              <button 
                onClick={() => setActiveLecturePanel("poll")}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 transition ${activeLecturePanel === "poll" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{isRtl ? "نظرسنجی" : "Poll"}</span>
                {!pollVoted && (
                  <span className="w-4 h-4 bg-rose-500 text-white rounded-full text-[8px] flex items-center justify-center animate-bounce">۱</span>
                )}
              </button>
            </div>

            {/* TAB CONTENT: CHAT */}
            {activeLecturePanel === "chat" && (
              <div className="flex-1 flex flex-col justify-between overflow-hidden">
                <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin">
                  {chatMessages.map((msg, i) => (
                    <div 
                      key={i} 
                      className={`text-[11px] space-y-0.5 max-w-[90%] ${msg.isMe ? "ml-auto text-left" : "mr-auto"}`}
                    >
                      <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-bold">
                        <span className={msg.isTeacher ? "text-brand-secondary" : msg.isMe ? "text-brand-primary" : "text-gray-500"}>
                          {msg.sender}
                        </span>
                        <span>•</span>
                        <span className="font-mono">{msg.time}</span>
                      </div>
                      <div className={`p-2.5 rounded-xl leading-relaxed ${
                        msg.isTeacher 
                          ? "bg-violet-50 dark:bg-slate-800 text-brand-secondary border border-brand-secondary/15" 
                          : msg.isMe 
                            ? "bg-blue-500 text-white dark:bg-blue-600 rounded-tr-none" 
                            : "bg-gray-50 dark:bg-slate-800/40 text-gray-700 dark:text-slate-200 rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                <form onSubmit={handleSendComment} className="p-3 border-t border-gray-150 dark:border-slate-800/80 flex gap-1.5 bg-gray-50/50 dark:bg-slate-900/50">
                  <input 
                    type="text" 
                    placeholder={isRtl ? "پیام خود را بنویسید..." : "Type in chat..."}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700 text-[11px] rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                  <button 
                    type="submit"
                    className="p-2 bg-gray-950 text-white dark:bg-white dark:text-gray-950 rounded-lg hover:opacity-90 transition active:scale-95"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* TAB CONTENT: Q&A */}
            {activeLecturePanel === "qa" && (
              <div className="flex-1 flex flex-col justify-between overflow-hidden">
                <div className="flex-1 p-4 overflow-y-auto space-y-3.5">
                  {/* Sorted QA list by votes */}
                  {[...qaList].sort((a, b) => b.votes - a.votes).map((qa) => (
                    <div key={qa.id} className="p-3 bg-gray-50 dark:bg-slate-800/30 border border-gray-100 dark:border-slate-800 rounded-xl flex items-start justify-between gap-3 text-[11px] transition">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-brand-primary">{qa.sender}</span>
                        <p className="text-gray-800 dark:text-slate-200 leading-relaxed">{qa.text}</p>
                      </div>
                      <button 
                        onClick={() => handleUpvoteQuestion(qa.id)}
                        className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border transition ${
                          qa.votedByMe 
                            ? "bg-blue-50/70 dark:bg-blue-950/20 border-brand-primary/30 text-brand-primary font-bold" 
                            : "bg-white dark:bg-slate-800 border-gray-150 dark:border-slate-700 text-gray-400 hover:text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                        <span className="font-mono text-[9px] font-black">{qa.votes}</span>
                      </button>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendQuestion} className="p-3 border-t border-gray-150 dark:border-slate-800/80 flex gap-1.5 bg-gray-50/50 dark:bg-slate-900/50">
                  <input 
                    type="text" 
                    placeholder={isRtl ? "سوال فنی خود را بپرسید..." : "Ask your technical question..."}
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-150 dark:border-slate-700 text-[11px] rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  />
                  <button 
                    type="submit"
                    className="px-3 py-2 bg-brand-primary text-white text-[10px] font-bold rounded-lg hover:opacity-90 transition active:scale-95"
                  >
                    {isRtl ? "ثبت" : "Post"}
                  </button>
                </form>
              </div>
            )}

            {/* TAB CONTENT: POLL */}
            {activeLecturePanel === "poll" && (
              <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4 my-auto">
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-950/20 text-amber-600 text-[8px] font-bold rounded uppercase tracking-wider">
                      {isRtl ? "نظرسنجی فعال" : "Active Classroom Poll"}
                    </span>
                    <h4 className="text-xs font-bold text-gray-950 dark:text-white leading-relaxed">
                      {isRtl 
                        ? "به نظر شما کدام مزیت معماری کلین (Clean Architecture) در پروژه‌های بزرگ باارزش‌تر است؟" 
                        : "What is the primary benefit of Clean Architecture in large-scale projects?"}
                    </h4>
                  </div>

                  {/* Poll Options */}
                  <div className="space-y-2 text-[11px]">
                    {!pollVoted ? (
                      <>
                        <button 
                          onClick={() => handleVotePoll("A")}
                          className="w-full p-3 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-gray-150 dark:border-slate-700 rounded-xl text-right transition"
                        >
                          {isRtl ? "الف) قابلیت تست‌نویسی آسان تک‌تک لایه‌ها به صورت مجزا" : "A) Easy unit testing for individual layers"}
                        </button>
                        <button 
                          onClick={() => handleVotePoll("B")}
                          className="w-full p-3 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-gray-150 dark:border-slate-700 rounded-xl text-right transition"
                        >
                          {isRtl ? "ب) عدم وابستگی لایه دامنه به فریم‌ورک‌ها و دیتابیس خارجی" : "B) Zero domain layer dependencies"}
                        </button>
                        <button 
                          onClick={() => handleVotePoll("C")}
                          className="w-full p-3 bg-gray-50 hover:bg-gray-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-gray-150 dark:border-slate-700 rounded-xl text-right transition"
                        >
                          {isRtl ? "ج) افزایش سرعت مشارکت برنامه‌نویسان جدید در ماژول‌ها" : "C) Faster onboarding for new developers"}
                        </button>
                      </>
                    ) : (
                      <div className="space-y-3.5">
                        {/* Option A progress */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-bold">
                            <span className={pollSelection === "A" ? "text-brand-primary" : "text-gray-700 dark:text-slate-300"}>
                              {isRtl ? "گزینه الف (قابلیت تست‌نویسی)" : "Option A (Testing)"} {pollSelection === "A" && "✓"}
                            </span>
                            <span className="font-mono">{getPercent(pollVotes.optionA)}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-primary rounded-full transition-all duration-1000" style={{ width: `${getPercent(pollVotes.optionA)}%` }} />
                          </div>
                        </div>

                        {/* Option B progress */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-bold">
                            <span className={pollSelection === "B" ? "text-brand-primary" : "text-gray-700 dark:text-slate-300"}>
                              {isRtl ? "گزینه ب (عدم وابستگی خارجی)" : "Option B (Zero dependencies)"} {pollSelection === "B" && "✓"}
                            </span>
                            <span className="font-mono">{getPercent(pollVotes.optionB)}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-secondary rounded-full transition-all duration-1000" style={{ width: `${getPercent(pollVotes.optionB)}%` }} />
                          </div>
                        </div>

                        {/* Option C progress */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-bold">
                            <span className={pollSelection === "C" ? "text-brand-primary" : "text-gray-700 dark:text-slate-300"}>
                              {isRtl ? "گزینه ج (مشارکت برنامه‌نویسان)" : "Option C (Onboarding)"} {pollSelection === "C" && "✓"}
                            </span>
                            <span className="font-mono">{getPercent(pollVotes.optionC)}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full transition-all duration-1000" style={{ width: `${getPercent(pollVotes.optionC)}%` }} />
                          </div>
                        </div>

                        <div className="text-[10px] text-gray-400 text-center font-mono pt-2">
                          Total votes: {totalPollVotes} responses
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-5">
      
      {/* Search & Tabs Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-brand-primary" />
            {isRtl ? "وبینارهای زنده و رویدادهای آکادمی" : "Academy Live Webinars"}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {isRtl ? "با برترین اساتید و طراحان طراز اول وب به صورت زنده تمرین‌ها را کریتیک کنید." : "Interact live with professional engineers."}
          </p>
        </div>

        {/* Categories togglers */}
        <div className="flex p-0.5 bg-gray-50 border border-gray-100 dark:border-slate-800 dark:bg-slate-800/80 rounded-xl text-xs font-bold">
          <button 
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "all" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
          >
            {isRtl ? "همه کلاس‌ها" : "All Events"}
          </button>
          <button 
            onClick={() => setActiveTab("live")}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "live" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
          >
            {isRtl ? "در حال پخش" : "Live Streams"}
          </button>
          <button 
            onClick={() => setActiveTab("upcoming")}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "upcoming" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
          >
            {isRtl ? "رویدادهای آینده" : "Scheduled"}
          </button>
        </div>
      </div>

      {/* Grid of webinars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredWebinars.map(live => {
          const isRegistered = registeredWebinarIds.includes(live.id);
          return (
            <div 
              key={live.id}
              className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4 hover:border-gray-200 dark:hover:border-slate-700 transition duration-300"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  {live.isLive ? (
                    <span className="px-2.5 py-0.5 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 text-brand-danger text-[9px] font-black rounded-full font-mono uppercase tracking-widest animate-pulse flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      {isRtl ? "در حال پخش زنده" : "Live Now"}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 bg-gray-50 dark:bg-slate-800 text-gray-500 text-[9px] font-bold rounded-full font-mono uppercase tracking-wider">
                      {isRtl ? "زمان برگزاری: فردا" : "Scheduled"}
                    </span>
                  )}
                  <span className="text-[10px] text-gray-400 font-mono font-bold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {live.startTime} ({isRtl ? "امروز" : "Today"})
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-gray-950 dark:text-white leading-relaxed font-serif">
                    {isRtl ? live.titleFa : live.title}
                  </h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    {isRtl 
                      ? "در این وبینار به حل چالش‌ها، رفع اشکال پروژه‌ها و بررسی تکنیک‌های عملی توسعه می‌پردازیم."
                      : "Resolving technical questions, reviewing homework and discussing production paradigms."}
                  </p>
                </div>
              </div>

              {/* Instructor profile card */}
              <div className="flex items-center gap-3 bg-gray-50/50 dark:bg-slate-800/30 p-3 rounded-xl border border-gray-100/50 dark:border-slate-800/40">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0">
                  <img src={live.instructorAvatar} alt="Instructor" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="text-[11px] font-bold text-gray-900 dark:text-slate-200">{live.instructorName}</div>
                  <div className="text-[9px] text-gray-400">Lumina Certified Specialist</div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2 text-[10px]">
                {live.isLive ? (
                  <button
                    onClick={() => setJoinedWebinarId(live.id)}
                    className="flex-1 py-2.5 bg-gray-950 hover:bg-gray-900 dark:bg-white dark:text-gray-950 dark:hover:bg-slate-100 text-white text-center font-bold rounded-xl transition shadow-md active:scale-95"
                  >
                    {isRtl ? "ورود به کلاس آنلاین زنده" : "Join Live Lecture Studio"}
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleToggleRegistration(live)}
                      className={`flex-1 py-2.5 font-bold rounded-xl border transition-all ${
                        isRegistered
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30"
                          : "bg-white hover:bg-gray-50 text-gray-700 border-gray-150 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                      }`}
                    >
                      {isRegistered ? (
                        <span className="flex items-center justify-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-brand-success" />
                          <span>{isRtl ? "ثبت نام تایید شد (دانلود ICS)" : "Registered (.ics downloaded)"}</span>
                        </span>
                      ) : (
                        <span>{isRtl ? "رزرو رایگان صندلی" : "Book Free Seat"}</span>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

// ==========================================
// 4. LEADERBOARD LIST
// ==========================================
export function LeaderboardView({ isRtl }: { isRtl: boolean }) {
  const [leaderboardTab, setLeaderboardTab] = React.useState<"weekly" | "global">("weekly");

  // Get top 5 students for the visualization chart
  const leadChartData = LEADERBOARD_DATA.slice(0, 5).map(student => ({
    name: student.name.replace(" (شما)", ""),
    "XP امتیاز": student.xp,
    level: student.level
  }));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-brand-warning" />
          {isRtl ? "جدول رده‌بندی قهرمانان" : "Champions Leaderboard"}
        </h2>

        {/* Tab switcher */}
        <div className="flex p-0.5 bg-gray-100 dark:bg-slate-800 rounded-lg text-[10px] font-bold">
          <button
            onClick={() => setLeaderboardTab("weekly")}
            className={`px-3 py-1 rounded-md transition-all ${
              leaderboardTab === "weekly" ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-400"
            }`}
          >
            {isRtl ? "هفتگی" : "Weekly"}
          </button>
          <button
            onClick={() => setLeaderboardTab("global")}
            className={`px-3 py-1 rounded-md transition-all ${
              leaderboardTab === "global" ? "bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm" : "text-gray-400"
            }`}
          >
            {isRtl ? "جهانی" : "Global"}
          </button>
        </div>
      </div>

      {/* Leaderboard Competition Dynamics AreaChart */}
      <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-6 rounded-[24px] shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider block">
              {isRtl ? "⚡️ آنالیز توزیع امتیاز صدرنشینان کلاس" : "⚡️ Top Leaders XP Distribution Dynamics"}
            </span>
            <span className="text-xs text-gray-500 dark:text-slate-400 block mt-0.5">
              {isRtl ? "تحلیل چگالی و پویایی رقابت ۵ کاربر برتر جدول برای کسب رتبه اول" : "Density comparison of score growth among the top 5 ranking profiles."}
            </span>
          </div>
          {/* Live pulsing indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 rounded-full text-[9px] font-bold animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>{isRtl ? "پایش زنده رقابت" : "Live Competition"}</span>
          </div>
        </div>

        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={leadChartData} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0.01}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/40" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
              <YAxis tickLine={false} axisLine={false} style={{ fontSize: '9px', fill: '#94a3b8' }} />
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-bold text-right space-y-1.5">
                      <div className="flex items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-1">
                        <span className="text-gray-950 dark:text-white font-black">{payload[0].payload.name}</span>
                        <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 rounded text-[9px]">Level {payload[0].payload.level}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 text-[11px]">
                        <span className="text-gray-400">{isRtl ? "امتیاز کسب‌شده:" : "XP Score:"}</span>
                        <span className="text-violet-600 dark:text-violet-400 font-black font-mono">{payload[0].value.toLocaleString()} XP</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }} />
              <Area type="monotone" dataKey="XP امتیاز" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" activeDot={{ r: 6, strokeWidth: 1 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[20px] overflow-hidden premium-shadow">
        <div className="divide-y divide-gray-50 dark:divide-slate-800/60">
          {LEADERBOARD_DATA.map((student, idx) => (
            <div 
              key={student.id}
              className={`p-4 flex items-center justify-between text-xs transition-all ${
                student.name.includes("شما") ? "bg-blue-50/30 dark:bg-slate-800/30" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Rank number badge */}
                <span className={`w-6 h-6 rounded-lg font-bold flex items-center justify-center font-mono ${
                  idx === 0 
                    ? "bg-amber-100 text-amber-700" 
                    : idx === 1 
                      ? "bg-slate-100 text-slate-700" 
                      : idx === 2 
                        ? "bg-orange-100 text-orange-700" 
                        : "text-gray-400"
                }`}>
                  {idx + 1}
                </span>

                {/* Avatar */}
                <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                  <img src={student.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>

                <div className="space-y-0.5">
                  <div className="font-bold text-gray-900 dark:text-white">{student.name}</div>
                  <div className="text-[9px] text-gray-400 font-mono">Level {student.level}</div>
                </div>
              </div>

              {/* XP display */}
              <div className="flex items-center gap-1.5 font-bold font-mono text-brand-secondary">
                <Flame className="w-4 h-4 text-brand-secondary fill-current" />
                <span>{student.xp} XP</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. WALLET & SUBSCRIPTION VIEW
// ==========================================
export function WalletSubscriptionView({ isRtl }: { isRtl: boolean }) {
  const [activePlan, setActivePlan] = React.useState<string | null>(null);

  const handleSubscribeMock = (planId: string) => {
    setActivePlan(planId);
  };

  // Golden coins earned vs Purchases ledger data
  const walletLedgerData = [
    { label: isRtl ? "هفته ۱" : "Wk 1", purchases: 0, coins: 120 },
    { label: isRtl ? "هفته ۲" : "Wk 2", purchases: 19, coins: 280 },
    { label: isRtl ? "هفته ۳" : "Wk 3", purchases: 0, coins: 340 },
    { label: isRtl ? "هفته ۴" : "Wk 4", purchases: 49, coins: 510 }
  ];

  return (
    <div className="space-y-8">
      
      {/* Wallet Balance Cards & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Balance Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 rounded-[24px] shadow-md flex flex-col justify-between space-y-8 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10">
            <CreditCard className="w-40 h-40" />
          </div>
          
          <div className="space-y-1 relative z-10 text-right">
            <span className="text-[10px] uppercase font-bold text-amber-100">{isRtl ? "کیف پول شما" : "Your Wallet Balance"}</span>
            <div className="text-3xl font-black font-mono flex items-center justify-end gap-1.5 mt-1">
              <span>$۱۴۰</span>
            </div>
            <p className="text-[10px] text-amber-100/80 mt-1">{isRtl ? "شامل ۲۰ دلار هدیه ثبت‌نام آکادمی" : "Includes $20 signup bonus"}</p>
          </div>

          <div className="flex justify-between items-center relative z-10">
            <div className="text-right">
              <span className="text-[8px] uppercase font-bold text-amber-200 block">{isRtl ? "سکه‌های طلایی" : "Lumina Gold Coins"}</span>
              <span className="text-sm font-black font-mono">۵۱۰ 🪙</span>
            </div>
            <span className="px-3 py-1 bg-white/20 hover:bg-white/30 text-[10px] font-black rounded-lg cursor-pointer transition">
              {isRtl ? "شارژ مستقیم حساب" : "Top Up"}
            </span>
          </div>
        </div>

        {/* Ledger Dynamics Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-6 rounded-[24px] shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider block">
                {isRtl ? "📊 گزارش پایش دارایی و تراکنش‌های کیف‌پول" : "📊 Ledger Growth & Purchases Analytics"}
              </span>
              <span className="text-xs text-gray-500 dark:text-slate-400 block mt-0.5">
                {isRtl ? "نمودار هفتگی دریافت سکه‌ها در کنار خریدهای فاکتور شده" : "Growth of golden coins and custom purchases history."}
              </span>
            </div>
            {/* Legend indicators */}
            <div className="flex gap-4 text-[10px] font-bold">
              <span className="flex items-center gap-1.5 text-amber-500">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
                {isRtl ? "سکه طلایی 🪙" : "Gold Coins 🪙"}
              </span>
              <span className="flex items-center gap-1.5 text-indigo-500">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                {isRtl ? "خرید ویژه 💳" : "Purchases 💳"}
              </span>
            </div>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={walletLedgerData} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCoins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#FBBF24" stopOpacity={0.01}/>
                  </linearGradient>
                  <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/40" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: '9px', fill: '#94a3b8' }} />
                <Tooltip content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-bold text-right space-y-1.5 min-w-[170px]">
                        <p className="text-gray-950 dark:text-white font-black border-b border-gray-100 dark:border-slate-800 pb-1">{payload[0].payload.label}</p>
                        <div className="flex items-center justify-between gap-5">
                          <span className="text-amber-600 dark:text-amber-400">{isRtl ? "اندوخته سکه:" : "Earned Coins:"}</span>
                          <span className="text-amber-600 dark:text-amber-400 font-mono font-black">{payload[0].payload.coins} 🪙</span>
                        </div>
                        <div className="flex items-center justify-between gap-5">
                          <span className="text-indigo-600 dark:text-indigo-400">{isRtl ? "مجموع خریدها:" : "Billing purchases:"}</span>
                          <span className="text-indigo-600 dark:text-indigo-400 font-mono font-black">${payload[0].payload.purchases}</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Area type="monotone" dataKey="coins" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorCoins)" name="سکه‌ها" />
                <Area type="monotone" dataKey="purchases" stroke="#6366F1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPurchases)" name="خریدها" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* SUBSCRIPTION PACKAGES */}
      <div className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center justify-center gap-2">
            <Crown className="w-5 h-5 text-brand-secondary" />
            {isRtl ? "ارتقای حساب به پریمیوم (Lumina Pro)" : "Upgrade to Premium"}
          </h2>
          <p className="text-xs text-gray-400">{isRtl ? "دسترسی نامحدود به آرشیو، وبینارها و پشتیبان اختصاصی AI" : "Access unlimited courses & personal AI assistance"}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUBSCRIPTION_PLANS.map(plan => (
            <div 
              key={plan.id}
              className={`bg-white dark:bg-slate-900 border p-6 rounded-[20px] flex flex-col justify-between space-y-6 relative ${
                plan.popular 
                  ? "border-brand-secondary premium-shadow-lg" 
                  : "border-gray-150 dark:border-slate-800 premium-shadow"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 translate-y-[-50%] px-3 py-1 bg-gradient-to-r from-brand-secondary to-brand-primary text-white text-[9px] font-extrabold rounded-full uppercase tracking-wider">
                  {isRtl ? "به صرفه‌ترین" : "Most Popular"}
                </span>
              )}

              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">{isRtl ? plan.nameFa : plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-brand-primary font-mono">${plan.priceMonthly}</span>
                    <span className="text-xs text-gray-400">/{isRtl ? "ماه" : "mo"}</span>
                  </div>
                </div>

                {/* Features list */}
                <div className="space-y-2 border-t border-gray-50 dark:border-slate-800 pt-4">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-gray-600 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleSubscribeMock(plan.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition shadow ${
                  activePlan === plan.id
                    ? "bg-brand-success text-white"
                    : plan.popular
                      ? "bg-brand-secondary hover:bg-violet-700 text-white"
                      : "bg-gray-900 hover:bg-black text-white dark:bg-slate-800 dark:hover:bg-slate-700"
                }`}
              >
                {activePlan === plan.id ? (isRtl ? "اشتراک فعال شما" : "Your Active Subscription") : (isRtl ? "شروع دوره ارتقا" : "Choose Plan")}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* WALLET TRANSACTIONS */}
      <div className="space-y-4">
        <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-brand-primary" />
          {isRtl ? "تاریخچه تراکنش‌های مالی" : "Billing History"}
        </h2>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-[20px] overflow-hidden premium-shadow">
          <div className="divide-y divide-gray-50 dark:divide-slate-800/60 text-xs">
            {WALLET_TRANSACTIONS.map(tx => (
              <div key={tx.id} className="p-4 flex justify-between items-center">
                <div className="space-y-1">
                  <div className="font-bold text-gray-800 dark:text-slate-200">
                    {isRtl ? tx.titleFa : tx.title}
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono">{tx.date} • ID: {tx.id}</span>
                </div>

                <div className="text-left space-y-1">
                  <div className="font-black text-brand-primary font-mono">${tx.amount}</div>
                  <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 text-brand-success text-[9px] font-bold rounded-md uppercase">
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. DASHBOARD & STUDY CHART VIEW
// ==========================================
const WEEKLY_DATA = [
  { day: "شنبه", dayEn: "Sat", hours: 1.5, lessons: ["آشنایی با تاریخچه UX", "معرفی اصول طراحی رابط کاربری"], xp: 30, coins: 5, date: "July 4" },
  { day: "یکشنبه", dayEn: "Sun", hours: 2.8, lessons: ["گریدسیستم ۸ پیکسلی", "انتخاب پالت‌های رنگی بهینه"], xp: 60, coins: 12, date: "July 5" },
  { day: "دوشنبه", dayEn: "Mon", hours: 0.8, lessons: ["محیط کاری فیگما و پلاگین‌ها"], xp: 15, coins: 2, date: "July 6" },
  { day: "سه‌شنبه", dayEn: "Tue", hours: 3.5, lessons: ["طراحی اتولایوت پیشرفته فلاتر", "کامپوننت‌های تو در تو"], xp: 95, coins: 20, date: "July 7" },
  { day: "چهارشنبه", dayEn: "Wed", hours: 1.2, lessons: ["وایرفریم‌های Low-Fidelity"], xp: 40, coins: 8, date: "July 8" },
  { day: "پنجشنبه", dayEn: "Thu", hours: 2.5, lessons: ["آزمون فصل اول طراحی تمیز (Clean)"], xp: 100, coins: 20, date: "July 9" },
  { day: "جمعه", dayEn: "Fri", hours: 0.2, lessons: ["مرور پاسخ گفتگوها و کدهای آزمون"], xp: 10, coins: 1, date: "July 10" },
];

const SKILL_MASTERY = [
  { skill: "طراحی رابط کاربری (UI)", progress: 88, desc: "تسلط عالی بر مفاهیم تایپوگرافی، پالت‌های رنگی، و استانداردهای طراحی گریدسیستم ۸ پیکسلی.", status: "پیشرفته" },
  { skill: "تحقیقات تجربه کاربری (UX)", progress: 75, desc: "تفکر مبتنی بر کاربر، بررسی نقشه‌های سفر، تعریف پرسونا، و وایرفریم‌های کم‌جزئیات.", status: "متوسط" },
  { skill: "برنامه‌نویسی فلاتر (Flutter)", progress: 60, desc: "تسلط نسبی بر ساخت ویجت‌های سفارشی، اتولایوت‌ها، و پیاده‌سازی گایدلاین‌های اندروید و iOS.", status: "در حال یادگیری" },
  { skill: "معماری پایگاه داده (SQL)", progress: 40, desc: "طراحی جدول روابط دیتابیس در PostgreSQL، مفاهیم کوئری‌ها و جوین‌های چندطرفه.", status: "مبتدی" },
  { skill: "امنیت سیستم و احراز هویت", progress: 25, desc: "مکانیزم‌های رفرش توکن، رمزنگاری توکن‌ها در Flutter Secure Storage و جلوگیری از XSS.", status: "مبتدی" }
];

const EXAM_HISTORY = [
  { quiz: "کوییز مفاهیم اولیه UX", score: 100, status: "پاسخ عالی", feedback: "تبریک! تمام سوالات تئوری تجربه کاربری را بدون اشتباه پاسخ دادید." },
  { quiz: "آزمون اتولایوت پیشرفته فلاتر", score: 94, status: "پاسخ عالی", feedback: "عملکرد فوق‌العاده. توانایی عالی در چینش اتولایوت‌های داینامیک." },
  { quiz: "کوییز استانداردهای گریدسیستم", score: 82, status: "پاسخ خوب", feedback: "کنتراست فواصل عالی بود، اما در سوال مربوط به حاشیه درونی دکمه‌ها بی‌دقتی کردید." },
  { quiz: "کوییز رمزنگاری توکن‌های Jwt", score: 70, status: "نیاز به مرور", feedback: "بخش تئوری احراز هویت خوب بود، اما فرمول ریاضی رفرش توکن را فراموش کردید." }
];

export function DashboardView({ isRtl }: { isRtl: boolean }) {
  const [activeTab, setActiveTab] = React.useState<"weekly" | "skills" | "grades">("weekly");
  const [selectedDayIdx, setSelectedDayIdx] = React.useState<number>(5); // Default to Thu
  const [selectedSkillIdx, setSelectedSkillIdx] = React.useState<number>(0);
  const [selectedQuizIdx, setSelectedQuizIdx] = React.useState<number>(1);
  const [dailyStudyGoal, setDailyStudyGoal] = React.useState<number>(60); // minutes

  // Streak Calendar - 30 days grid simulation (highlighting studied days)
  const streakDays = [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29];

  // Calculate stats based on goals
  const selectedDay = WEEKLY_DATA[selectedDayIdx];
  const selectedSkill = SKILL_MASTERY[selectedSkillIdx];
  const selectedQuiz = EXAM_HISTORY[selectedQuizIdx];

  return (
    <div className="space-y-6">
      {/* Performance grid metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "زمان کل مطالعه" : "Total learning time"}</span>
            <div className="text-xl font-black text-gray-950 dark:text-white font-mono">۱۲.۵ ساعت</div>
            <span className="text-[9px] text-emerald-500 font-bold block">{isRtl ? "↑ ۴۵ دقیقه بیشتر از هفته قبل" : "↑ 45m more than last week"}</span>
          </div>
          <div className="w-10 h-10 bg-blue-50 dark:bg-slate-800 text-brand-primary rounded-xl flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "معدل آزمون‌ها" : "Exam average"}</span>
            <div className="text-xl font-black text-brand-secondary font-mono">۹۴٪</div>
            <span className="text-[9px] text-emerald-500 font-bold block">{isRtl ? "رتبه اول کلاس (A+)" : "Top 3% of the class"}</span>
          </div>
          <div className="w-10 h-10 bg-violet-50 dark:bg-slate-800 text-brand-secondary rounded-xl flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "دوره‌های تکمیلی" : "Completed tracks"}</span>
            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">۲ دوره</div>
            <span className="text-[9px] text-gray-400 block">{isRtl ? "آماده صدور مدرک لومینا" : "Eligible for certificate"}</span>
          </div>
          <div className="w-10 h-10 bg-emerald-50 dark:bg-slate-800 text-emerald-500 rounded-xl flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800/80 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "پایداری مطالعه" : "Daily Streak"}</span>
            <div className="text-xl font-black text-amber-500 font-mono">۹ روز پی‌در‌پی</div>
            <span className="text-[9px] text-amber-500 font-bold block">{isRtl ? "حفظ زنجیره طلایی" : "Flame master multiplier"}</span>
          </div>
          <div className="w-10 h-10 bg-amber-50 dark:bg-slate-800 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 fill-current" />
          </div>
        </div>

      </div>

      {/* Main Dashboard Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* LEFT/MAIN Section: Tabbed Charts and Visualizers */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-gray-50 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                {isRtl ? "سیستم هوشمند پایش عملکرد" : "Lumina Intelligent Performance Tracker"}
              </h3>
              <p className="text-sm font-bold text-gray-950 dark:text-white mt-0.5 font-serif">
                {activeTab === "weekly" ? (isRtl ? "آنالیز زمانی فعالیت‌های هفتگی" : "Weekly Activity Heat-map") :
                 activeTab === "skills" ? (isRtl ? "میزان تسلط و حوزه‌های مهارتی" : "Skill Tree Domain Mastery") :
                 (isRtl ? "نمودار تحلیلی کارنامه آزمون‌ها" : "Evaluation Grades Trend")}
              </p>
            </div>

            {/* View Selector tabs */}
            <div className="flex p-0.5 bg-gray-50 border border-gray-100 dark:border-slate-800 dark:bg-slate-800/80 rounded-lg text-[10px] font-bold">
              <button 
                onClick={() => setActiveTab("weekly")}
                className={`px-2.5 py-1 rounded transition-all ${activeTab === "weekly" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                {isRtl ? "نمودار زمانی" : "Timeline"}
              </button>
              <button 
                onClick={() => setActiveTab("skills")}
                className={`px-2.5 py-1 rounded transition-all ${activeTab === "skills" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                {isRtl ? "درخت تسلط" : "Skill Tree"}
              </button>
              <button 
                onClick={() => setActiveTab("grades")}
                className={`px-2.5 py-1 rounded transition-all ${activeTab === "grades" ? "bg-white dark:bg-slate-700 text-gray-950 dark:text-white shadow-sm" : "text-gray-400"}`}
              >
                {isRtl ? "کارنامه آزمون‌ها" : "Grades"}
              </button>
            </div>
          </div>

          {/* TAB 1: WEEKLY TIME LINE (Recharts Area & Bar Charts) */}
          {activeTab === "weekly" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Curve Chart: AreaChart for study hours */}
                <div className="bg-gray-50/50 dark:bg-slate-800/10 border border-gray-100 dark:border-slate-800/60 p-4 rounded-2xl h-60 flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    {isRtl ? "روند ساعات مطالعه (نمودار منحنی)" : "Study Hours Trend"}
                  </span>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={WEEKLY_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/50" vertical={false} />
                        <XAxis dataKey={isRtl ? "day" : "dayEn"} tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
                        <YAxis tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
                        <Tooltip content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-2.5 rounded-xl shadow-md text-xs font-bold">
                                <p className="text-gray-950 dark:text-white mb-1">{label}</p>
                                <p className="text-blue-600 dark:text-blue-400">{payload[0].value} {isRtl ? "ساعت مطالعه" : "hours studied"}</p>
                              </div>
                            );
                          }
                          return null;
                        }} />
                        <Area type="monotone" dataKey="hours" name={isRtl ? "ساعت مطالعه" : "Hours"} stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Column Chart: BarChart for XP earned */}
                <div className="bg-gray-50/50 dark:bg-slate-800/10 border border-gray-100 dark:border-slate-800/60 p-4 rounded-2xl h-60 flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    {isRtl ? "امتیازات کسب‌شده روزانه (نمودار ستونی)" : "Daily XP Earned"}
                  </span>
                  <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={WEEKLY_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/50" vertical={false} />
                        <XAxis dataKey={isRtl ? "day" : "dayEn"} tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
                        <YAxis tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} />
                        <Tooltip content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-2.5 rounded-xl shadow-md text-xs font-bold">
                                <p className="text-gray-950 dark:text-white mb-1">{label}</p>
                                <p className="text-violet-600 dark:text-violet-400">+{payload[0].value} XP</p>
                              </div>
                            );
                          }
                          return null;
                        }} />
                        <Bar dataKey="xp" name={isRtl ? "امتیاز (XP)" : "XP"} fill="#7C3AED" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* X-Axis labels & clickable tabs to review a day */}
              <div className="flex justify-between text-[10px] text-gray-400 font-bold px-1 select-none">
                {WEEKLY_DATA.map((d, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedDayIdx(i)}
                    className={`transition-colors py-1 px-1.5 rounded-md ${selectedDayIdx === i ? "bg-gray-150 dark:bg-slate-800 text-gray-900 dark:text-white font-extrabold" : "hover:text-gray-600"}`}
                  >
                    {isRtl ? d.day : d.dayEn}
                  </button>
                ))}
              </div>

              {/* Dynamic Bottom Card showing details of clicked day */}
              <div className="bg-gray-50/50 dark:bg-slate-800/30 p-4 rounded-xl border border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                    <span className="text-[11px] font-black text-gray-900 dark:text-white font-serif">
                      {isRtl ? `جزئیات فعالیت روز [${selectedDay.day}]` : `Study stats on ${selectedDay.dayEn}`}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">({selectedDay.date})</span>
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase font-black tracking-wider">درس‌های مطالعه شده:</div>
                  <ul className="text-[11px] text-gray-600 dark:text-slate-300 space-y-0.5 list-inside list-disc">
                    {selectedDay.lessons.map((lesson, idx) => (
                      <li key={idx} className="leading-relaxed">{lesson}</li>
                    ))}
                  </ul>
                </div>
                <div className="sm:text-left self-end space-y-1">
                  <div className="text-[11px] text-gray-400">{isRtl ? "ساعت مطالعه" : "Learning hours"}</div>
                  <div className="text-lg font-black text-brand-primary font-mono">{selectedDay.hours} {isRtl ? "ساعت" : "hrs"}</div>
                  <div className="text-[9px] font-bold text-brand-secondary bg-violet-50/50 dark:bg-violet-950/20 px-2 py-0.5 rounded border border-violet-100/20">
                    +{selectedDay.xp} XP • +{selectedDay.coins} {isRtl ? "سکه" : "coins"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SKILLS MASTERY BREAKDOWN & PIE CHART */}
          {activeTab === "skills" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 1. Visual horizontal bars list */}
                <div className="space-y-3 lg:col-span-1">
                  {SKILL_MASTERY.map((sm, i) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedSkillIdx(i)}
                      className={`w-full p-3 text-right rounded-xl border transition-all text-[11px] space-y-1.5 ${
                        selectedSkillIdx === i 
                          ? "bg-blue-50/30 border-brand-primary/50 text-brand-primary dark:bg-slate-800"
                          : "bg-gray-50/50 dark:bg-slate-800/10 hover:bg-gray-100/50 border-gray-100 dark:border-slate-800/60 text-gray-700 dark:text-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold">
                        <span>{sm.skill}</span>
                        <span className="font-mono font-black">{sm.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                           className={`h-full rounded-full transition-all duration-1000 ${
                            sm.progress >= 80 ? "bg-emerald-500" : sm.progress >= 60 ? "bg-brand-primary" : "bg-amber-500"
                          }`}
                          style={{ width: `${sm.progress}%` }} 
                        />
                      </div>
                    </button>
                  ))}
                </div>

                {/* 2. Donut Pie Chart: Category Distribution */}
                <div className="bg-gray-50/50 dark:bg-slate-800/20 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl flex flex-col lg:col-span-1 justify-between">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-slate-500 mb-2">
                    {isRtl ? "سهم دسته‌بندی موضوعی مطالعه (دایره‌ای)" : "Subject Area Allocation"}
                  </span>
                  <div className="flex-1 min-h-[150px] flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height={160}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "طراحی محصول (UI/UX)", value: 45, color: "#7C3AED" },
                            { name: "برنامه‌نویسی و وب (React)", value: 30, color: "#2563EB" },
                            { name: "هوش مصنوعی (Python)", value: 15, color: "#10B981" },
                            { name: "زبان‌های خارجی", value: 10, color: "#F59E0B" }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {[
                            { color: "#7C3AED" },
                            { color: "#2563EB" },
                            { color: "#10B981" },
                            { color: "#F59E0B" }
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value}%`, isRtl ? "سهم زمان" : "Share"]} />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Absolute center labels */}
                    <div className="absolute text-center select-none pointer-events-none">
                      <span className="text-[9px] text-gray-400 block font-bold">{isRtl ? "کل زمان" : "Total Study"}</span>
                      <span className="text-xs font-black text-gray-900 dark:text-white font-mono">۱۲.۵ ساعت</span>
                    </div>
                  </div>
                  {/* Legend list */}
                  <div className="space-y-1.5 mt-2 pt-2 border-t border-gray-100 dark:border-slate-800/60">
                    {[
                      { name: "طراحی محصول (UI/UX)", value: 45, color: "#7C3AED" },
                      { name: "برنامه‌نویسی و وب (React)", value: 30, color: "#2563EB" },
                      { name: "هوش مصنوعی (Python)", value: 15, color: "#10B981" },
                      { name: "زبان‌های خارجی", value: 10, color: "#F59E0B" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-1.5 text-[9px] text-gray-600 dark:text-slate-400">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="truncate font-bold">{item.name}</span>
                        <span className="font-mono text-gray-400 ml-auto">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Intelligent advice card based on skill */}
                <div className="bg-gray-50/50 dark:bg-slate-800/20 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4 lg:col-span-1">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">تحلیل مهارت لومینا</span>
                      <span className="px-2 py-0.5 bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-300 text-[9px] font-black rounded-md">{selectedSkill.status}</span>
                    </div>
                    <h4 className="text-xs font-black text-gray-950 dark:text-white font-serif">{selectedSkill.skill}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400 leading-relaxed">
                      {selectedSkill.desc}
                    </p>
                  </div>

                  {/* Recommendation engine block */}
                  <div className="p-3 bg-violet-50/50 dark:bg-slate-800 border border-violet-100/20 rounded-xl space-y-1 text-[11px]">
                    <div className="text-[10px] text-brand-secondary font-black flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>{isRtl ? "پیشنهاد هوش مصنوعی لومینا (AI)" : "Lumina AI Learning Path"}</span>
                    </div>
                    <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                      {selectedSkill.progress < 50 
                        ? (isRtl ? "برای رشد این مهارت، وبینار رفع اشکال امشب با سارا احمدی را حتما دنبال کنید و اولین تمرین وایرفریم را بفرستید." : "Review Chapter 2 basic layouts to jump past 50% mastery.")
                        : selectedSkill.progress < 80
                          ? (isRtl ? "پروژه تمرینی اول را مجدداً تصحیح کنید تا با اعمال کامپوننت‌های بهینه‌تر، امتیاز و تسلط شما افزایش یابد." : "Re-submit Assignment 1 for mentor feedback.")
                          : (isRtl ? "عالی است! به عنوان منتور کمکی به دانشجویان در فروم دیسکورد پاسخ دهید تا امتیاز بونوس بگیرید." : "You qualify as a peer-mentor! Guide others to gain bonus coins.")}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: QUIZ GRADES TREND */}
          {activeTab === "grades" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Horizontal bar visualization of scores */}
                <div className="space-y-3">
                  {EXAM_HISTORY.map((eh, i) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedQuizIdx(i)}
                      className={`w-full p-3.5 rounded-xl text-right border transition-all flex items-center justify-between text-[11px] gap-3 ${
                        selectedQuizIdx === i 
                          ? "bg-violet-50/30 border-brand-secondary/50 text-brand-secondary dark:bg-slate-800"
                          : "bg-gray-50/50 dark:bg-slate-800/10 hover:bg-gray-100/50 border-gray-100 dark:border-slate-800/60 text-gray-700 dark:text-slate-300"
                      }`}
                    >
                      <div className="space-y-1 flex-1">
                        <div className="font-bold text-gray-900 dark:text-white">{eh.quiz}</div>
                        <span className="text-[9px] text-gray-400">{eh.status}</span>
                      </div>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-base font-black font-mono">{eh.score}%</span>
                        <span className={`w-2 h-2 rounded-full ${eh.score >= 90 ? "bg-emerald-500" : eh.score >= 80 ? "bg-blue-500" : "bg-amber-500"}`} />
                      </div>
                    </button>
                  ))}
                </div>

                {/* Score breakdown / Advice */}
                <div className="bg-gray-50/50 dark:bg-slate-800/20 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">کارنامه جزئی آزمون</span>
                    <h4 className="text-xs font-black text-gray-950 dark:text-white font-serif">{selectedQuiz.quiz}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400 leading-relaxed">
                      {selectedQuiz.feedback}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-gray-100 dark:border-slate-800/60 text-[11px]">
                    <div className="flex justify-between text-gray-500">
                      <span>{isRtl ? "وضعیت نهایی" : "Evaluation status"}</span>
                      <span className="font-bold text-brand-success">✓ {isRtl ? "قبول شده" : "Passed"}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>{isRtl ? "پاداش‌های تعلق‌گرفته" : "Rewards granted"}</span>
                      <span className="font-bold font-mono text-brand-secondary">+100 XP • +20 سکه</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      alert(isRtl ? "این کوییز قبلا ثبت نهایی شده است. جهت ارتقای نمره می‌توانید مجدداً تمرین کنید." : "This quiz is finalized.");
                    }}
                    className="w-full py-2 bg-gray-950 hover:bg-gray-900 dark:bg-white dark:text-gray-950 dark:hover:bg-slate-100 text-white text-center text-[10px] font-bold rounded-xl transition"
                  >
                    {isRtl ? "مرور سوالات اشتباه یا آزمون مجدد" : "Re-try / Review Questions"}
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* RIGHT SIDE SECTION: Streak Calendar & Goal Settings */}
        <div className="space-y-5">
          
          {/* Study streak monthly checklist calendar */}
          <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">{isRtl ? "تقویم پایداری یادگیری" : "Consistency Matrix"}</h3>
              <p className="text-sm font-bold text-gray-950 dark:text-white mt-0.5 font-serif">{isRtl ? "تعهد روزانه به اهداف مطالعه" : "Your daily goals checklist"}</p>
            </div>

            {/* Simulated 30-day mini calendar representing studied days */}
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono">
              {/* Day header initials */}
              <span className="font-bold text-gray-400">شنبه</span>
              <span className="font-bold text-gray-400">ی</span>
              <span className="font-bold text-gray-400">د</span>
              <span className="font-bold text-gray-400">س</span>
              <span className="font-bold text-gray-400">چ</span>
              <span className="font-bold text-gray-400">پ</span>
              <span className="font-bold text-gray-400">ج</span>

              {/* Grid elements */}
              {Array.from({ length: 30 }).map((_, idx) => {
                const dayNum = idx + 1;
                const isStudied = streakDays.includes(dayNum);
                return (
                  <div 
                    key={idx}
                    className={`aspect-square flex items-center justify-center rounded-lg font-bold border text-[9px] relative transition-all ${
                      isStudied 
                        ? "bg-emerald-500 text-white border-emerald-500 shadow-sm" 
                        : "bg-gray-50 border-gray-100 text-gray-400 dark:bg-slate-800/30 dark:border-slate-800"
                    }`}
                    title={isStudied ? `هدف مطالعه تامین شد (روز ${dayNum})` : `هدفی ثبت نشده (روز ${dayNum})`}
                  >
                    {isStudied ? <Check className="w-2.5 h-2.5" /> : dayNum}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[10px] text-gray-400 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded" />
                <span>{isRtl ? "تکمیل هدف" : "Goal met"}</span>
              </span>
              <span className="font-bold">{isRtl ? "۲۵ روز از ۳۰ روز گذشته" : "25 / 30 active days"}</span>
            </div>
          </div>

          {/* Goal adjustment selector */}
          <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">{isRtl ? "پیکربندی هدف روزانه" : "Study Target Planner"}</h3>
              <p className="text-sm font-bold text-gray-950 dark:text-white mt-0.5 font-serif">{isRtl ? "مدیریت زمان بهینه خودتان" : "Configure daily learning target"}</p>
            </div>

            <div className="space-y-3 text-[11px]">
              <div className="flex justify-between font-bold">
                <span className="text-gray-500">{isRtl ? "هدف مطالعه امروز" : "Daily target"}</span>
                <span className="text-brand-primary font-mono font-black">{dailyStudyGoal} {isRtl ? "دقیقه در روز" : "min/day"}</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="180" 
                step="15" 
                value={dailyStudyGoal} 
                onChange={(e) => setDailyStudyGoal(Number(e.target.value))}
                className="w-full accent-brand-primary cursor-pointer"
              />
              <p className="text-[10px] text-gray-400 leading-relaxed">
                {dailyStudyGoal < 45 
                  ? (isRtl ? "سطح تفریحی: مناسب برای مرور سریع اصطلاحات و دوره‌های سبک." : "Casual level: perfect for quick revisions.")
                  : dailyStudyGoal < 100
                    ? (isRtl ? "سطح متوسط (پیشنهادی): برای تکمیل استاندارد فصول و آماده‌سازی بازار کار." : "Recommended level: perfect for complete career tracks.")
                    : (isRtl ? "سطح نخبگان: مسیر فشرده جهت فارغ‌التحصیلی سریع و اخذ گواهینامه‌های فیزیکی." : "Elite level: perfect for fast graduation.")}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// ==========================================
// 7. ADMINISTRATIVE CONTROL PANEL
// ==========================================
interface AdminPanelViewProps {
  isRtl: boolean;
  tickets: any[];
  setTickets: React.Dispatch<React.SetStateAction<any[]>>;
  logs: any[];
  setLogs: React.Dispatch<React.SetStateAction<any[]>>;
}

export function AdminPanelView({ 
  isRtl,
  tickets,
  setTickets,
  logs,
  setLogs
}: AdminPanelViewProps) {
  const [couponCode, setCouponCode] = React.useState("");
  const [createdCoupons, setCreatedCoupons] = React.useState<string[]>([]);
  const [activeTab, setActiveTab] = React.useState<"logs" | "coupons" | "tickets">("logs");
  const [activeTicketId, setActiveTicketId] = React.useState<string | null>(null);
  const [adminReplyText, setAdminReplyText] = React.useState("");
  const [aiLoading, setAiLoading] = React.useState(false);

  const activeTicket = tickets.find(t => t.id === activeTicketId);

  const handleDraftAIReply = async (ticket: any) => {
    if (!ticket) return;
    setAiLoading(true);
    try {
      const lastStudentMsg = [...ticket.messages].reverse().find(m => m.sender === "student")?.text || "";
      const res = await fetch("/api/ai/admin-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketSubject: ticket.subject,
          ticketCategory: ticket.category,
          ticketText: lastStudentMsg
        })
      });
      const data = await res.json();
      if (data.reply) {
        setAdminReplyText(data.reply);
      }
    } catch (err) {
      console.error("AI reply draft error:", err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleAdminSendReply = (ticketId: string) => {
    if (!adminReplyText) return;
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: "resolved",
          messages: [
            ...t.messages,
            {
              sender: "admin",
              text: adminReplyText,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
      }
      return t;
    }));

    // Add system log entry
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      level: "success",
      message: `Admin resolved ticket ${ticketId} using Lumina support tools`
    };
    setLogs(prev => [newLog, ...prev]);

    setAdminReplyText("");
    setActiveTicketId(null);
  };

  const handleGenerateCoupon = () => {
    if (!couponCode) return;
    setCreatedCoupons(prev => [...prev, `${couponCode.toUpperCase()} (-۳۰٪ تخفیف طلایی)`]);
    setCouponCode("");
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="space-y-6">
      {/* Admin stats counters */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <div className="text-[10px] text-slate-400 font-bold uppercase">{isRtl ? "کل کاربران سیستم" : "Total Users"}</div>
          <div className="text-lg font-black text-white font-mono">۱,۴۲۰ نفر</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <div className="text-[10px] text-slate-400 font-bold uppercase">{isRtl ? "کل خریدهای موفق" : "Successful Sales"}</div>
          <div className="text-lg font-black text-white font-mono">$۱۲,۴۵۰</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <div className="text-[10px] text-slate-400 font-bold uppercase">{isRtl ? "ترافیک وب‌سرویس AI" : "AI WebService calls"}</div>
          <div className="text-lg font-black text-brand-primary font-mono">۳,۴۹۰ کوئری</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-150 dark:border-slate-800 text-xs font-bold">
        <button
          onClick={() => setActiveTab("logs")}
          className={`pb-3 px-4 border-b-2 transition-all ${
            activeTab === "logs" ? "border-brand-primary text-brand-primary" : "border-transparent text-gray-400"
          }`}
        >
          {isRtl ? "لاگ‌های امنیتی سیستم (System Logs)" : "Security Logs"}
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`pb-3 px-4 border-b-2 transition-all ${
            activeTab === "tickets" ? "border-brand-primary text-brand-primary" : "border-transparent text-gray-400"
          }`}
        >
          {isRtl ? "مدیریت تیکت‌های کاربران (Tickets)" : "Support Tickets"}
        </button>
        <button
          onClick={() => setActiveTab("coupons")}
          className={`pb-3 px-4 border-b-2 transition-all ${
            activeTab === "coupons" ? "border-brand-primary text-brand-primary" : "border-transparent text-gray-400"
          }`}
        >
          {isRtl ? "تولید کدهای تخفیف (Coupons)" : "Coupons Generator"}
        </button>
      </div>

      {/* Logs render */}
      {activeTab === "logs" && (
        <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-300 space-y-2 border border-slate-800 max-h-[250px] overflow-y-auto">
          <div className="flex justify-between border-b border-slate-800 pb-2 mb-2 items-center">
            <span className="text-[10px] text-brand-primary font-bold">LIVE TELEMETRY CONSOLE</span>
            <button 
              onClick={handleClearLogs}
              className="text-red-400 hover:text-red-300 text-[10px]"
            >
              Clear Logs
            </button>
          </div>
          {logs.length === 0 ? (
            <p className="text-slate-500 text-center py-4">No active connection entries logged.</p>
          ) : (
            logs.map((log: any) => (
              <div key={log.id} className="flex gap-2 text-[10px]">
                <span className="text-slate-500">[{log.timestamp}]</span>
                <span className={log.level === "error" ? "text-red-400 font-bold" : log.level === "warning" ? "text-yellow-400" : "text-emerald-400"}>
                  {log.level.toUpperCase()}
                </span>
                <span className="text-slate-300">{log.message}</span>
              </div>
            ))
          )}
        </div>
      )}

      {/* Coupons generator */}
      {activeTab === "coupons" && (
        <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-5 rounded-xl space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={isRtl ? "کد تخفیف بنویسید (مثلاً LUMINA30)..." : "Write coupon code..."}
              value={couponCode}
              onChange={e => setCouponCode(e.target.value)}
              className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-lg focus:outline-none text-gray-900 dark:text-white"
            />
            <button
              onClick={handleGenerateCoupon}
              className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              <span>{isRtl ? "تولید" : "Create"}</span>
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{isRtl ? "کدهای تخفیف فعال" : "Active Coupon Codes"}</h4>
            {createdCoupons.length === 0 ? (
              <p className="text-[11px] text-gray-400">{isRtl ? "هیچ کد تخفیف اختصاصی ثبت نشده." : "No promo coupons active."}</p>
            ) : (
              createdCoupons.map((c, i) => (
                <div key={i} className="p-2.5 bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700/40 rounded-lg text-xs font-bold text-brand-success flex items-center justify-between">
                  <span>{c}</span>
                  <span className="text-[8px] uppercase bg-green-100 rounded px-1.5 py-0.5 text-green-700">Active</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Support Tickets management rendering inside admin */}
      {activeTab === "tickets" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ticket list column */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-4 rounded-xl space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 border-b border-gray-50 dark:border-slate-800 pb-2">
              {isRtl ? "درخواست‌های کاربران" : "Student Tickets"}
            </h3>

            <div className="space-y-2 overflow-y-auto max-h-[350px]">
              {tickets.map((t: any) => (
                <button
                  key={t.id}
                  onClick={() => { setActiveTicketId(t.id); setAdminReplyText(""); }}
                  className={`w-full p-3 rounded-lg border text-right transition flex flex-col space-y-1 ${
                    activeTicketId === t.id
                      ? "bg-blue-50/20 border-brand-primary/50 text-brand-primary dark:bg-slate-800"
                      : "bg-gray-50/50 border-gray-100 dark:border-slate-800/60 hover:bg-gray-100/50 text-gray-700 dark:text-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className="font-mono text-gray-400">{t.id}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                      t.status === "resolved" ? "bg-emerald-50 text-brand-success" : "bg-amber-50 text-amber-600"
                    }`}>
                      {t.status === "resolved" ? "Resolved" : "Open"}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold truncate text-gray-900 dark:text-white">{t.subject}</h4>
                  <div className="flex justify-between text-[9px] text-gray-400">
                    <span>{t.category}</span>
                    <span>{t.createdAt}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Ticket conversation and AI reply area */}
          <div className="lg:col-span-2">
            {activeTicket ? (
              <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-5 rounded-xl space-y-4 flex flex-col h-[400px]">
                <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-2.5">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Inquiry ID: {activeTicket.id}</span>
                    <h4 className="text-xs font-black text-gray-900 dark:text-white">{activeTicket.subject}</h4>
                  </div>
                  <button
                    onClick={() => handleDraftAIReply(activeTicket)}
                    disabled={aiLoading}
                    className="px-3 py-1.5 bg-violet-600 text-white text-[10px] font-bold rounded-lg hover:bg-violet-700 disabled:opacity-50 transition flex items-center gap-1 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>{aiLoading ? (isRtl ? "هوش مصنوعی در حال تحریر..." : "Drafting...") : (isRtl ? "پاسخ هوشمند با هوش مصنوعی (AI)" : "Smart AI Draft")}</span>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
                  {activeTicket.messages.map((msg: any, idx: number) => (
                    <div key={idx} className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"}`}>
                      <div className="space-y-0.5 max-w-[80%]">
                        <div className={`p-2.5 rounded-xl ${
                          msg.sender === "admin"
                            ? "bg-brand-primary text-white rounded-tr-none"
                            : "bg-gray-100 dark:bg-slate-800 border border-gray-150 dark:border-slate-700 text-gray-800 dark:text-slate-200 rounded-tl-none"
                        }`}>
                          {msg.text}
                        </div>
                        <span className="text-[8px] text-gray-400 block px-1">
                          {msg.sender === "admin" ? "Admin staff" : "Student"} • {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t border-gray-50 dark:border-slate-800/80 pt-3">
                  <textarea
                    rows={2}
                    value={adminReplyText}
                    onChange={e => setAdminReplyText(e.target.value)}
                    placeholder={isRtl ? "متن پاسخ ادمین یا پیش‌نویس هوشمند را در این فیلد ویرایش و ارسال کنید..." : "Edit the draft or type your manual response here..."}
                    className="w-full p-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary text-gray-900 dark:text-white resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleAdminSendReply(activeTicket.id)}
                      className="px-4 py-1.5 bg-emerald-600 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-700 transition"
                    >
                      {isRtl ? "ارسال نهایی و حل تیکت" : "Send Response & Resolve"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50/50 dark:bg-slate-800/15 border border-dashed border-gray-150 dark:border-slate-800 rounded-xl h-[400px] flex flex-col items-center justify-center text-center p-6">
                <span className="text-2xl mb-1">🛡️</span>
                <h4 className="text-xs font-bold text-gray-900 dark:text-white">{isRtl ? "پشتیبان متمرکز لومینا" : "No active ticket selected"}</h4>
                <p className="text-[9px] text-gray-400 mt-1 max-w-xs">{isRtl ? "یک تیکت کاربران را انتخاب کنید تا تاریخچه چت و دکمه پاسخ خودکار هوش مصنوعی فعال شود." : "Select a student request from the left list to review content and trigger the automatic AI responder."}</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

/* ==========================================================================
   MY COURSES PANEL ( دوره‌های من )
   ========================================================================== */
interface MyCoursesViewProps {
  isRtl: boolean;
  courses: any[];
  enrolledCourseIds: string[];
  onCourseSelect: (id: string) => void;
  setCurrentView: (view: "catalog" | "detail" | "player") => void;
  setActiveMenu: (menu: any) => void;
}

export function MyCoursesView({
  isRtl,
  courses,
  enrolledCourseIds,
  onCourseSelect,
  setCurrentView,
  setActiveMenu
}: MyCoursesViewProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedLevel, setSelectedLevel] = React.useState("All");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [currentPage, setCurrentPage] = React.useState(1);

  // Filter courses that are enrolled
  const myEnrolledCourses = courses.filter(c => enrolledCourseIds.includes(c.id));

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedLevel, selectedCategory]);

  // Search and Filter logic
  const filteredCourses = myEnrolledCourses.filter(course => {
    const matchesSearch = isRtl
      ? course.titleFa.toLowerCase().includes(searchQuery.toLowerCase()) || course.descFa.toLowerCase().includes(searchQuery.toLowerCase())
      : course.title.toLowerCase().includes(searchQuery.toLowerCase()) || course.desc.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;

    return matchesSearch && matchesLevel && matchesCategory;
  });

  // Pagination Math (10 courses per page as requested)
  const itemsPerPage = 10;
  const totalItems = filteredCourses.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCourses = filteredCourses.slice(startIndex, startIndex + itemsPerPage);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "code": return isRtl ? "برنامه‌نویسی و توسعه" : "Coding";
      case "ai": return isRtl ? "هوش مصنوعی و داده" : "Artificial Intelligence";
      case "design": return isRtl ? "طراحی محصول و تجربه" : "Product Design";
      case "biz": return isRtl ? "کسب‌وکار و رشد" : "Business & Growth";
      case "lang": return isRtl ? "زبان‌های خارجی" : "Foreign Languages";
      default: return cat;
    }
  };

  const getLevelLabel = (lvl: string) => {
    switch (lvl) {
      case "Beginner": return isRtl ? "مبتدی (Intro)" : "Beginner";
      case "Intermediate": return isRtl ? "متوسط (Core)" : "Intermediate";
      case "Advanced": return isRtl ? "پیشرفته (Elite)" : "Advanced";
      default: return lvl;
    }
  };

  return (
    <div className="space-y-6">
      {/* Heading Block */}
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-primary" />
          {isRtl ? "پنل تخصصی دوره‌های فعال من" : "My Active Courses Dashboard"}
        </h2>
        <p className="text-xs text-gray-400">
          {isRtl 
            ? "دسترسی سریع به کلاس‌ها، آمار مطالعه دوره و ادامه تماشای جلسات ویدیویی فعال" 
            : "Review your enrolled premium courses, track your lessons progression and resume study."}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-4 rounded-2xl flex flex-col md:flex-row gap-3 items-center premium-shadow">
        <div className="relative w-full md:flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={isRtl ? "جستجوی پیشرفته در عنوان یا توصیحات دوره..." : "Search courses by title, tags..."}
            className="w-full pl-3 pr-10 py-2 bg-gray-50 dark:bg-slate-800/60 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary text-gray-900 dark:text-white"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto shrink-0 select-none">
          <div className="relative flex items-center">
            <Filter className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="pl-3 pr-8 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none cursor-pointer text-gray-700 dark:text-slate-300 appearance-none font-bold"
            >
              <option value="All">{isRtl ? "همه موضوعات" : "All Categories"}</option>
              <option value="code">{isRtl ? "برنامه‌نویسی" : "Coding"}</option>
              <option value="ai">{isRtl ? "هوش مصنوعی" : "AI"}</option>
              <option value="design">{isRtl ? "طراحی محصول" : "Product Design"}</option>
              <option value="biz">{isRtl ? "کسب‌وکار" : "Business"}</option>
              <option value="lang">{isRtl ? "زبان" : "Languages"}</option>
            </select>
          </div>

          <div className="relative flex items-center">
            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value)}
              className="px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none cursor-pointer text-gray-700 dark:text-slate-300 font-bold"
            >
              <option value="All">{isRtl ? "همه سطوح" : "All Levels"}</option>
              <option value="Beginner">{isRtl ? "مبتدی" : "Beginner"}</option>
              <option value="Intermediate">{isRtl ? "متوسط" : "Intermediate"}</option>
              <option value="Advanced">{isRtl ? "پیشرفته" : "Advanced"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      {paginatedCourses.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-gray-200 dark:border-slate-800 p-10 text-center rounded-2xl">
          <p className="text-xs text-gray-400">{isRtl ? "هیچ دوره‌ای با این فیلترها در لیست شما یافت نشد." : "No matching enrolled courses found."}</p>
          <button 
            onClick={() => { setActiveMenu("home"); setCurrentView("catalog"); }} 
            className="mt-3 text-xs bg-brand-primary text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition font-bold"
          >
            {isRtl ? "مشاهده کاتالوگ دوره‌ها" : "Explore Course Catalog"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {paginatedCourses.map(course => (
            <div 
              key={course.id}
              className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 rounded-[20px] p-5 flex gap-4 hover:border-brand-primary/40 hover:-translate-y-0.5 transition-all duration-300 premium-shadow group"
            >
              {/* Thumbnail image placeholder */}
              <div className="w-24 h-24 rounded-2xl bg-gray-50 dark:bg-slate-800 flex items-center justify-center shrink-0 overflow-hidden relative border border-gray-100 dark:border-slate-800">
                <span className="text-xl font-black">{course.id === "course-1" ? "🎨" : course.id === "course-2" ? "💻" : "🚀"}</span>
                <img 
                  src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200&auto=format&fit=crop`} 
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Course Info details */}
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-gray-50 dark:bg-slate-800 text-gray-400 text-[9px] font-black rounded uppercase">
                      {getCategoryLabel(course.category)}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold">{getLevelLabel(course.level)}</span>
                  </div>
                  <h3 className="text-xs font-black text-gray-900 dark:text-white truncate">
                    {isRtl ? course.titleFa : course.title}
                  </h3>
                  <p className="text-[10px] text-gray-400 truncate leading-relaxed">
                    {isRtl ? course.descFa : course.desc}
                  </p>
                </div>

                {/* Progress bar and play launcher */}
                <div className="space-y-2 mt-2">
                  <div className="flex items-center justify-between text-[9px] text-gray-400 font-bold">
                    <span>{isRtl ? "پیشرفت تحصیلی" : "Academic Progress"}</span>
                    <span className="font-mono text-brand-primary">{course.progress || 12}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary" style={{ width: `${course.progress || 12}%` }} />
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => {
                        onCourseSelect(course.id);
                        setCurrentView("player");
                      }}
                      className="px-3.5 py-1.5 bg-brand-primary text-white text-[10px] font-bold rounded-xl flex items-center gap-1 hover:bg-blue-700 active:scale-95 transition"
                    >
                      <Play className="w-3 h-3 fill-white" />
                      <span>{isRtl ? "ادامه تماشا و یادگیری" : "Resume Studying"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-4 select-none">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="p-1.5 border border-gray-150 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-50 text-gray-600 dark:text-slate-400 transition"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(pageNum => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`w-8 h-8 rounded-xl text-xs font-bold transition ${
                currentPage === pageNum
                  ? "bg-brand-primary text-white"
                  : "border border-gray-150 dark:border-slate-850 text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800"
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            className="p-1.5 border border-gray-150 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-50 text-gray-600 dark:text-slate-400 transition"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   SUPPORT TICKETS VIEW ( سامانه تیکتینگ پشتیبانی فنی )
   ========================================================================== */
interface SupportTicketsViewProps {
  isRtl: boolean;
  user: { email: string; name: string } | null;
  tickets: any[];
  setTickets: React.Dispatch<React.SetStateAction<any[]>>;
  logs: any[];
  setLogs: React.Dispatch<React.SetStateAction<any[]>>;
}

export function SupportTicketsView({
  isRtl,
  user,
  tickets,
  setTickets,
  logs,
  setLogs
}: SupportTicketsViewProps) {
  const [showCreateForm, setShowCreateForm] = React.useState(false);
  const [subject, setSubject] = React.useState("");
  const [category, setCategory] = React.useState("برنامه‌نویسی");
  const [initialMessage, setInitialMessage] = React.useState("");
  const [activeTicketId, setActiveTicketId] = React.useState<string | null>(null);
  const [replyText, setReplyText] = React.useState("");

  const activeTicket = tickets.find(t => t.id === activeTicketId);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !initialMessage) return;

    const newTicket = {
      id: `TCK-${100 + tickets.length + 1}`,
      subject,
      status: "open",
      createdAt: "۱۴۰۵/۰۴/۱۸",
      category,
      messages: [
        {
          sender: "student",
          text: initialMessage,
          timestamp: "۱۰:۰۰"
        }
      ]
    };

    setTickets(prev => [newTicket, ...prev]);

    // Log the action to dynamic logs
    const logTimestamp = new Date().toLocaleTimeString();
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: logTimestamp,
      level: "info",
      message: `User ${user?.name || "student"} created ticket ${newTicket.id} [${subject}]`
    };
    setLogs(prev => [newLog, ...prev]);

    // Reset Form
    setSubject("");
    setInitialMessage("");
    setShowCreateForm(false);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText || !activeTicketId) return;

    setTickets(prev => prev.map(t => {
      if (t.id === activeTicketId) {
        return {
          ...t,
          status: "open", // changes back to open when student replies
          messages: [
            ...t.messages,
            {
              sender: "student",
              text: replyText,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
      }
      return t;
    }));

    setReplyText("");
  };

  // Chart data for ticket statistics
  const supportCategoryData = [
    { name: isRtl ? "آموزشی" : "Educational", open: 1, resolved: 3 },
    { name: isRtl ? "مالی و خرید" : "Billing & Purchases", open: 0, resolved: 4 },
    { name: isRtl ? "فنی و باگ" : "Technical Bug", open: 1, resolved: 2 }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-brand-primary" />
            {isRtl ? "سامانه مکاتبات و پشتیبانی فنی" : "Secure Technical Ticketing Center"}
          </h2>
          <p className="text-xs text-gray-400">
            {isRtl 
              ? "ارسال سوال، گزارش باگ‌ها و مشکلات پرداخت با امکان پاسخگویی سریع ادمین و کمک هوش مصنوعی" 
              : "Raise technical bug reports, discuss payments directly with administrative staff."}
          </p>
        </div>

        <button
          onClick={() => { setShowCreateForm(true); setActiveTicketId(null); }}
          className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:bg-blue-700 active:scale-95 transition shadow animate-fade-in"
        >
          <Plus className="w-4 h-4" />
          <span>{isRtl ? "ثبت تیکت جدید" : "Create Ticket"}</span>
        </button>
      </div>

      {/* Support Center Analytics row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-gray-150 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="text-right space-y-0.5">
            <span className="text-[10px] text-gray-400 font-bold uppercase">{isRtl ? "میانگین زمان پاسخگویی" : "Avg Response Time"}</span>
            <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">۱.۵ ساعت</div>
          </div>
          <div className="w-9 h-9 bg-emerald-50 dark:bg-slate-800 text-brand-success rounded-xl flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="text-right space-y-0.5">
            <span className="text-[10px] text-gray-400 font-bold uppercase">{isRtl ? "درصد رضایت از حل مشکلات" : "Issue Resolution Rate"}</span>
            <div className="text-base font-black text-brand-primary font-mono">۹۸.۶٪</div>
          </div>
          <div className="w-9 h-9 bg-blue-50 dark:bg-slate-800 text-brand-primary rounded-xl flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-gray-150 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="text-right space-y-0.5">
            <span className="text-[10px] text-gray-400 font-bold uppercase">{isRtl ? "تیکت‌های در جریان" : "Ongoing Tickets"}</span>
            <div className="text-base font-black text-amber-600 font-mono">۲ تیکت باز</div>
          </div>
          <div className="w-9 h-9 bg-amber-50 dark:bg-slate-800 text-amber-500 rounded-xl flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Support Categories Chart */}
      <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 p-6 rounded-[24px] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider block">
              {isRtl ? "📊 گزارش پایش فراوانی موضوعی تیکت‌های پشتیبانی" : "📊 Technical Support Tickets distribution"}
            </span>
            <span className="text-xs text-gray-500 dark:text-slate-400 block mt-0.5">
              {isRtl ? "توزیع فراوانی تیکت‌های باز و بسته‌شده شما به تفکیک دپارتمان‌های مربوطه" : "The volume of open vs resolved tickets per category."}
            </span>
          </div>
          {/* Legend indicator */}
          <div className="flex gap-4 text-[10px] font-bold">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></span>
              {isRtl ? "بسته‌شده و حل‌شده" : "Resolved"}
            </span>
            <span className="flex items-center gap-1.5 text-amber-500">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
              {isRtl ? "باز و در انتظار پاسخ" : "Open"}
            </span>
          </div>
        </div>
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={supportCategoryData} layout="vertical" margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0.7}/>
                </linearGradient>
                <linearGradient id="colorOpen" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#FBBF24" stopOpacity={0.7}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-slate-800/40" vertical={true} horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} style={{ fontSize: '9px', fill: '#94a3b8' }} />
              <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} style={{ fontSize: '10px', fill: '#94a3b8', fontWeight: 'bold' }} width={85} />
              <Tooltip content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-gray-150 dark:border-slate-800 p-3 rounded-2xl shadow-xl text-xs font-bold text-right space-y-1.5">
                      <p className="text-gray-950 dark:text-white font-black">{payload[0].payload.name}</p>
                      <div className="flex items-center justify-between gap-5 border-t border-gray-100 dark:border-slate-800 pt-1">
                        <span className="text-emerald-600 dark:text-emerald-400">{isRtl ? "پاسخ‌داده‌شده / بسته‌شده:" : "Resolved:"}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono font-black">{payload[0].value} {isRtl ? "تیکت" : "tickets"}</span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-amber-500">{isRtl ? "در انتظار پاسخ منتور:" : "Open:"}</span>
                        <span className="text-amber-500 font-mono font-black">{payload[1].value} {isRtl ? "تیکت" : "tickets"}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }} />
              <Bar dataKey="resolved" stackId="a" fill="url(#colorResolved)" radius={[0, 4, 4, 0]} barSize={14} />
              <Bar dataKey="open" stackId="a" fill="url(#colorOpen)" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Tickets List */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-4 rounded-2xl flex flex-col space-y-3 premium-shadow">
          <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider border-b border-gray-50 dark:border-slate-800 pb-2.5">
            {isRtl ? "تیکت‌های شما" : "Support Tickets"}
          </h3>

          {tickets.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-6">{isRtl ? "هیچ تیکت فعالی ثبت نشده است." : "No support tickets submitted."}</p>
          ) : (
            <div className="space-y-2 overflow-y-auto max-h-[400px]">
              {tickets.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setActiveTicketId(t.id); setShowCreateForm(false); }}
                  className={`w-full p-3 rounded-xl border text-right transition flex flex-col space-y-1 ${
                    activeTicketId === t.id
                      ? "bg-blue-50/20 border-brand-primary/50 text-brand-primary dark:bg-slate-800"
                      : "bg-gray-50/50 border-gray-100 dark:border-slate-800/60 hover:bg-gray-100/50 text-gray-700 dark:text-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="font-mono text-gray-400 font-bold">{t.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                      t.status === "resolved" 
                        ? "bg-emerald-50 dark:bg-slate-800 text-brand-success" 
                        : "bg-amber-50 dark:bg-slate-800 text-amber-600"
                    }`}>
                      {t.status === "resolved" ? (isRtl ? "پاسخ داده شده" : "Resolved") : (isRtl ? "در انتظار پاسخ" : "Open")}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-gray-900 dark:text-white truncate">{t.subject}</h4>
                  <div className="flex justify-between items-center text-[9px] text-gray-400 pt-1">
                    <span>{t.category}</span>
                    <span>{t.createdAt}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Ticket Details or Creation Form */}
        <div className="lg:col-span-2">
          
          {/* Create Form */}
          {showCreateForm && (
            <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-6 rounded-2xl premium-shadow space-y-4">
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <h3 className="text-sm font-black text-gray-900 dark:text-white">{isRtl ? "ثبت درخواست پشتیبانی جدید" : "Submit New Ticket Request"}</h3>
                <button onClick={() => setShowCreateForm(false)} className="text-gray-400 hover:text-gray-600 text-xs font-bold">{isRtl ? "انصراف" : "Cancel"}</button>
              </div>

              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "موضوع درخواست" : "Subject"}</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    placeholder={isRtl ? "موضوع تیکت را کوتاه وارد کنید..." : "Short ticket subject..."}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary text-gray-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1 select-none">
                    <label className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "دسته‌بندی مربوطه" : "Ticket Category"}</label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none cursor-pointer text-gray-700 dark:text-slate-300"
                    >
                      <option value="طراحی محصول">{isRtl ? "طراحی محصول UI/UX" : "Product Design"}</option>
                      <option value="برنامه‌نویسی">{isRtl ? "برنامه‌نویسی و وب فلاتر" : "Coding & Development"}</option>
                      <option value="امور مالی">{isRtl ? "مالی، خرید و کیف پول" : "Financials & Payments"}</option>
                      <option value="سایر">{isRtl ? "سایر موارد کلی" : "General Questions"}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">{isRtl ? "توضیح کامل پیام" : "Message detail"}</label>
                  <textarea
                    required
                    rows={4}
                    value={initialMessage}
                    onChange={e => setInitialMessage(e.target.value)}
                    placeholder={isRtl ? "متن کامل پیام خود را با جزئیات بنویسید..." : "Write details about your question..."}
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary resize-none text-gray-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-brand-primary text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition"
                >
                  {isRtl ? "ارسال و ثبت درخواست در سامانه" : "Submit Ticket to Support Team"}
                </button>
              </form>
            </div>
          )}

          {/* Ticket Chat View */}
          {activeTicket ? (
            <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-850 p-5 rounded-2xl premium-shadow space-y-4 flex flex-col h-[480px]">
              {/* Ticket Top bar */}
              <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-400 font-mono font-bold">TICKET DETAILED FEED — {activeTicket.id}</span>
                  <h3 className="text-xs font-black text-gray-900 dark:text-white">{activeTicket.subject}</h3>
                </div>
                <span className="px-2.5 py-1 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-800 text-gray-500 dark:text-slate-300 text-[10px] font-bold rounded-xl">
                  {activeTicket.category}
                </span>
              </div>

              {/* Message Feed list */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 select-text">
                {activeTicket.messages.map((msg: any, idx: number) => (
                  <div key={idx} className={`flex ${msg.sender === "student" ? "justify-end" : "justify-start"}`}>
                    <div className="space-y-1 max-w-[80%]">
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "student"
                          ? "bg-brand-primary text-white rounded-br-none"
                          : "bg-gray-100 dark:bg-slate-800 border border-gray-150/50 dark:border-slate-700 text-gray-800 dark:text-slate-200 rounded-bl-none"
                      }`}>
                        <p>{msg.text}</p>
                      </div>
                      <div className={`text-[9px] text-gray-400 px-1 flex ${msg.sender === "student" ? "justify-end" : "justify-start"} items-center gap-1.5`}>
                        <span className="font-bold">{msg.sender === "student" ? (user?.name || "شما") : (isRtl ? "ادمین پشتیبانی لومینا" : "Lumina Admin")}</span>
                        <span className="font-mono text-gray-300">•</span>
                        <span className="font-mono">{msg.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Reply Form */}
              <form onSubmit={handleSendReply} className="flex gap-2 border-t border-gray-50 dark:border-slate-800/60 pt-3">
                <input
                  type="text"
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  placeholder={isRtl ? "پاسخ خود را بنویسید..." : "Write a response..."}
                  className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-150 dark:border-slate-800 text-xs rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-primary text-gray-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="p-2 bg-brand-primary text-white rounded-xl hover:bg-blue-700 transition active:scale-95 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          ) : (
            !showCreateForm && (
              <div className="bg-gray-50/50 dark:bg-slate-800/15 border border-dashed border-gray-200 dark:border-slate-800 rounded-2xl h-[480px] flex flex-col items-center justify-center p-8 text-center">
                <span className="text-3xl mb-2">✉️</span>
                <h4 className="text-xs font-bold text-gray-900 dark:text-white">{isRtl ? "مشاهده مکاتبات پشتیبانی" : "No Ticket Selected"}</h4>
                <p className="text-[10px] text-gray-400 mt-1 max-w-xs">{isRtl ? "یک تیکت را از لیست سمت راست انتخاب کنید یا دکمه ثبت تیکت جدید را برای مطرح کردن سوال خود بزنید." : "Choose a support ticket from the list or click the action button to log a new inquiry."}</p>
              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}

