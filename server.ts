/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Global variable for Lazy-Initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON body parser with increased limit for mock uploads
  app.use(express.json({ limit: "10mb" }));

  // API endpoints FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // AI Educational Tutor Endpoint (Server-Side Gemini Integration)
  app.post("/api/ai/tutor", async (req, res) => {
    try {
      const { message, courseTitle, currentLesson, history = [] } = req.body;

      if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      const client = getAIClient();
      
      const systemInstruction = `You are Lumina Academy's premium AI Tutor ("کتابیار و پشتیبان هوش مصنوعی لومینا"), a world-class educational mentor matching the design caliber of Stripe, Notion, and Apple.
Your goal is to guide students elegantly, explain complex ideas simply, and write flawless code or design solutions.
Format your responses beautifully with Markdown: use headers, bold highlights, elegant spacing, and clear code blocks with proper syntax highlighting where appropriate.

Context of the student:
- Course: ${courseTitle || "General Learning"}
- Current Lesson: ${currentLesson || "Introductory Overview"}

Lumina Academy Platform Knowledge & Products:
1. "مسترکلاس جامع طراحی رابط و تجربه کاربری (UI/UX)":
   - Instructor: سارا احمدی (Sara Ahmadi), Product Designer at Google.
   - Price: $49 (Original $120).
   - Features: 24h 15m of contents, Figma, Design Thinking, UX Research, and interactive quizzes.
2. "مسترکلاس توسعه فرانت‌اند مدرن با React 19 و Tailwind v4":
   - Instructor: دکتر امیر علوی (Dr. Amir Alavi), Senior Engineer at Vercel.
   - Price: $39 (Original $99).
   - Features: 32h of front-end development, components, state, animations.
3. "برنامه‌نویسی و توسعه اپلیکیشن موبایل با Flutter & Dart":
   - Instructor: دکتر نیما راد (Dr. Nima Rad), Flutter Expert.
   - Price: $59 (Original $149).
   - Features: 28h of mobile app development, state management (Riverpod), and production deployment.

Tone: Extremely polite, encouraging, highly professional, clean, and modern.
Language Rule: If the user inputs in Persian (Farsi), reply in gorgeous, fluent, and perfect Persian (RTL layout ready). If in English, reply in English. Avoid overly complex technical jargon; explain simply. Provide helpful guides to courses or other products when relevant.`;

      // Construct chat structure or simple prompt
      const prompt = `Student Question: "${message}"\n\nPlease provide a clear, structured educational response.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Sorry, I couldn't generate a response. Please try again.";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error in /api/ai/tutor:", error);
      res.status(500).json({
        error: error.message || "An unexpected error occurred while contacting the AI Tutor."
      });
    }
  });

  // Global AI Support Chatbot Endpoint
  app.post("/api/ai/support", async (req, res) => {
    try {
      const { message, history = [] } = req.body;

      if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      const client = getAIClient();

      const systemInstruction = `You are Lumina Academy's premium Support Assistant ("پشتیبان هوشمند آکادمی لومینا").
Your job is to assist students with platform features, technical issues, certificate generation, course enrollments, subscription/wallet purchases, and general inquiries.
You have complete knowledge about all courses, webinars, pricing, and platform products to assist users effectively and boost platform conversions.

Lumina Academy Platform Knowledge & Products:
1. Course Catalog:
   - "مسترکلاس جامع طراحی رابط و تجربه کاربری (UI/UX)" by سارا احمدی ($49) - covers Figma, wireframing, Apple/Stripe case studies.
   - "مسترکلاس توسعه فرانت‌اند مدرن با React 19 و Tailwind v4" by دکتر امیر علوی ($39) - covers React hooks, high performance, tailwind styling.
   - "برنامه‌نویسی و توسعه اپلیکیشن موبایل با Flutter" by دکتر نیما راد ($59) - covers cross-platform mobile development, Riverpod state management.
2. Premium Subscription (Lumina Pro):
   - Monthly Plan: $19/mo (includes unlimited video access, live webinars, personal AI mentor support).
   - Annual Plan: $149/year (best value, saves 35%, includes official certificates, offline downloads, mentor code reviews).
3. Live Webinars & Events:
   - Weekly interactive live-stream sessions, error troubleshooting, and live feedback from authors.
4. Gamification:
   - Earn XP and Gold Coins by completing video lectures, homework submissions, and quiz challenges.
5. Technical Support Tickets:
   - Guaranteed response within 2 hours by senior administrative staff.

Maintain an incredibly polite, supportive, elegant, and professional tone.
Format your responses using Markdown (headers, bullet points, bold key terms) to make them beautiful and scannable.

Language Rule: If the user writes in Persian, reply in fluent, perfect Persian. If in English, reply in English.`;

      const prompt = `User question: "${message}"\n\nProvide an outstanding customer support response.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.6,
        }
      });

      const replyText = response.text || "I am here to help you. Let me know how I can assist.";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error in /api/ai/support:", error);
      res.status(500).json({
        error: error.message || "An unexpected error occurred while contacting the Support AI."
      });
    }
  });

  // AI-Powered Admin Reply to Support Ticket Endpoint
  app.post("/api/ai/admin-reply", async (req, res) => {
    try {
      const { ticketSubject, ticketCategory, ticketText } = req.body;

      if (!ticketText) {
        res.status(400).json({ error: "Ticket content is required" });
        return;
      }

      const client = getAIClient();

      const systemInstruction = `You are Lumina Academy's chief Administrative AI assistant.
Your job is to draft a helpful, professional, and reassuring support agent reply to a student ticket.
Show high empathy, explain step-by-step troubleshooting if needed, and confirm that Lumina Support is dedicated to their success.
Use markdown formatting with bolding, and bullet points.

Ticket details:
- Subject: ${ticketSubject || "General Support"}
- Category: ${ticketCategory || "General"}
- Student Message: "${ticketText}"

Language Rule: If the ticket content is in Persian, draft the reply in premium, polite Persian. If in English, draft in English.`;

      const prompt = `Generate a complete, ready-to-send support reply for this ticket.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.5,
        }
      });

      const replyText = response.text || "Thank you for reaching out. We are investigating your issue.";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error in /api/ai/admin-reply:", error);
      res.status(500).json({
        error: error.message || "An unexpected error occurred."
      });
    }
  });


  // Vite development middleware vs production build static file server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA fallback router
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Lumina Server] Running on http://0.0.0.0:${PORT} under NODE_ENV=${process.env.NODE_ENV || "development"}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server startup error:", err);
  process.exit(1);
});
