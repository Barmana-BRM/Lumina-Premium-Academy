/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  title: string;
  titleFa: string;
  description: string;
  descriptionFa: string;
  image: string;
  rating: number;
  reviewsCount: number;
  duration: string; // e.g. "12h 45m"
  level: "Beginner" | "Intermediate" | "Advanced" | "مبتدی" | "متوسط" | "پیشرفته";
  progress: number; // 0 to 100
  price: number; // in USD or Tomans
  originalPrice: number;
  instructor: Instructor;
  categoryId: string;
  requirements: string[];
  requirementsFa: string[];
  certificateAvailable: boolean;
  faq: FAQItem[];
  curriculum: CurriculumSection[];
}

export interface Instructor {
  name: string;
  nameFa: string;
  role: string;
  roleFa: string;
  avatar: string;
  bio: string;
  bioFa: string;
  rating: number;
  studentsCount: number;
}

export interface FAQItem {
  q: string;
  qFa: string;
  a: string;
  aFa: string;
}

export interface CurriculumSection {
  id: string;
  title: string;
  titleFa: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  titleFa: string;
  duration: string;
  videoUrl: string;
  isCompleted: boolean;
  isLocked: boolean;
  notes?: string;
  transcript?: string;
  transcriptFa?: string;
}

export type QuestionType = "multiple_choice" | "drag_drop" | "matching" | "fill_blank" | "essay";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  questionFa: string;
  options?: string[]; // Multiple choice / Drag-drop options
  optionsFa?: string[];
  correctAnswer: string; // Correct choice, correct drop, correct matching order, or word
  matchingPairs?: { left: string; right: string; leftFa: string; rightFa: string }[];
}

export interface Quiz {
  id: string;
  title: string;
  titleFa: string;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface Assignment {
  id: string;
  title: string;
  titleFa: string;
  description: string;
  descriptionFa: string;
  dueDate: string;
  status: "Pending" | "Submitted" | "Graded";
  grade?: string;
  feedback?: string;
}

export interface DiscussionComment {
  id: string;
  userName: string;
  userAvatar: string;
  role: "Student" | "Mentor" | "Admin";
  content: string;
  date: string;
  likes: number;
  likedByMe?: boolean;
  replies: DiscussionComment[];
}

export interface LiveClass {
  id: string;
  title: string;
  titleFa: string;
  instructorName: string;
  instructorAvatar: string;
  date: string; // Date string
  startTime: string; // "18:00"
  duration: string; // "90 mins"
  countdownSeconds: number;
  isLive: boolean;
}

export interface Certificate {
  id: string;
  courseTitle: string;
  courseTitleFa: string;
  recipientName: string;
  recipientNameFa: string;
  issuedDate: string;
  credentialId: string;
  qrCodeUrl: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  rank: number;
  isFriend: boolean;
}

export interface WalletTransaction {
  id: string;
  type: "purchase" | "subscription" | "refund";
  amount: number;
  date: string;
  title: string;
  titleFa: string;
  status: "Success" | "Failed" | "Pending" | "موفق" | "ناموفق" | "در انتظار";
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameFa: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  featuresFa: string[];
  popular?: boolean;
}

export interface Badge {
  id: string;
  name: string;
  nameFa: string;
  description: string;
  descriptionFa: string;
  icon: string; // Lucide icon name
  unlockedAt?: string;
}

export interface GamificationState {
  xp: number;
  coins: number;
  level: number;
  streak: number;
  dailyGoalProgress: number; // e.g. 80 out of 100 XP
  missionsCompleted: string[]; // mission ids
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: "open" | "resolved";
  createdAt: string;
  category: string;
  messages: {
    sender: "student" | "admin" | "ai";
    text: string;
    timestamp: string;
  }[];
}

