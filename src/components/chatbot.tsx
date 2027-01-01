"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  quickReplies?: string[];
}

const STORAGE_KEY = "tranquilpeeplz-chat-history";
const WELCOME_DELAY = 500;

const QUICK_REPLIES = {
  initial: [
    "Find a job",
    "Post a job",
    "How to apply",
    "Contact support",
  ],
  jobs: [
    "Search by location",
    "Filter by industry",
    "Remote jobs only",
    "Salary ranges",
  ],
  employers: [
    "Post a job",
    "Pricing plans",
    "Candidate screening",
    "Employer dashboard",
  ],
  application: [
    "Resume tips",
    "Interview prep",
    "Application status",
    "Withdraw application",
  ],
  general: [
    "About Tranquil Peeplz",
    "Privacy policy",
    "Contact us",
    "Back to main menu",
  ],
};

const RESPONSES: Record<string, { content: string; quickReplies?: string[] }> = {
  "find a job": {
    content: "I can help you find your perfect role! Use our **Job Search** page to filter by keyword, location, industry, and job type. You can also browse all open positions directly.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "post a job": {
    content: "Great! Employers can post jobs via our **Post a Job** page. It takes about 5 minutes — fill in the role details, requirements, and your contact info. Our team reviews and approves within 24 hours.",
    quickReplies: QUICK_REPLIES.employers,
  },
  "how to apply": {
    content: "Applying is simple:\n1. Find a job you like\n2. Click **Apply Now**\n3. Fill in your details & upload resume\n4. Submit — our team reviews every application personally\n\nYou'll hear back within 3-5 business days if there's a match.",
    quickReplies: QUICK_REPLIES.application,
  },
  "contact support": {
    content: "You can reach our support team via the **Contact Us** page, or email us directly at **support@tranquilpeeplz.com**. We typically respond within 24 hours.",
    quickReplies: QUICK_REPLIES.general,
  },
  "search by location": {
    content: "On the Job Search page, use the **Location** field — type a city (Bangalore, Mumbai, Delhi, etc.) or select **Remote** for work-from-home roles. The datalist suggests major cities as you type.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "filter by industry": {
    content: "The **Industry** filter lets you narrow results to specific sectors like Technology, Healthcare, Finance, Manufacturing, and more. Start typing to see suggestions.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "remote jobs only": {
    content: "Select **Remote** in the **Job Type** dropdown on the Job Search page. This filters to fully remote positions only. You can also combine with keyword/industry filters.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "salary ranges": {
    content: "Salary ranges are shown on job cards and detail pages when provided by the employer. Not all listings include this — you can always ask during the interview process.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "pricing plans": {
    content: "We offer flexible plans for employers:\n• **Single Job Post** — ₹4,999 (30 days)\n• **5-Job Pack** — ₹19,999 (60 days)\n• **Unlimited Monthly** — ₹49,999/mo\n\nAll include candidate screening, dashboard access, and featured placement options.",
    quickReplies: QUICK_REPLIES.employers,
  },
  "candidate screening": {
    content: "Our team manually reviews every application. We shortlist candidates matching your criteria and send you a curated list with resume highlights — saving you hours of screening time.",
    quickReplies: QUICK_REPLIES.employers,
  },
  "employer dashboard": {
    content: "Once you post a job, you get access to the **Employer Dashboard** where you can:\n• View all applications\n• Filter by status (New, Reviewing, Interview, Offered)\n• Download candidate CVs\n• Update job status\n• Message candidates directly",
    quickReplies: QUICK_REPLIES.employers,
  },
  "resume tips": {
    content: "Quick tips for a stronger resume:\n• Tailor keywords to the job description\n• Quantify achievements (\"increased sales by 23%\")\n• Keep it to 1-2 pages\n• Include relevant certifications\n• Use clean, scannable formatting",
    quickReplies: QUICK_REPLIES.application,
  },
  "interview prep": {
    content: "Our recruiters offer **free interview coaching** for candidates we represent. We'll brief you on the company culture, likely questions, and how to showcase your fit.",
    quickReplies: QUICK_REPLIES.application,
  },
  "application status": {
    content: "Log into your candidate account (or check email) for status updates. Stages: **Applied → Reviewing → Interview → Offered**. You'll get email notifications at each stage.",
    quickReplies: QUICK_REPLIES.application,
  },
  "withdraw application": {
    content: "To withdraw, go to your dashboard, find the application, and click **Withdraw**. You can also reply to any notification email with \"WITHDRAW\" and we'll handle it.",
    quickReplies: QUICK_REPLIES.application,
  },
  "about tranquil peeplz": {
    content: "Tranquil Peeplz is a recruitment agency transforming how organizations connect with talent. We combine technology with personal service — every application is reviewed by a human, not just an algorithm.",
    quickReplies: QUICK_REPLIES.general,
  },
  "privacy policy": {
    content: "Our **Privacy Policy** explains how we collect, use, and protect your data. Key points: we never sell your data, we only share with hiring companies after your consent, and you can request deletion anytime.",
    quickReplies: QUICK_REPLIES.general,
  },
  "contact us": {
    content: "Visit our **Contact Us** page for the form, or reach us directly:\n📧 support@tranquilpeeplz.com\n📞 +91-80-XXXX-XXXX\n📍 Bangalore, India",
    quickReplies: QUICK_REPLIES.general,
  },
  "back to main menu": {
    content: "How can I help you today?",
    quickReplies: QUICK_REPLIES.initial,
  },
};

function normalizeInput(input: string): string {
  return input.toLowerCase().trim().replace(/[?.!,]/g, "");
}

function getBotResponse(userInput: string): { content: string; quickReplies?: string[] } {
  const normalized = normalizeInput(userInput);
  
  // Direct matches
  if (RESPONSES[normalized]) return RESPONSES[normalized];
  
  // Keyword matching
  const keywords = [
    { keys: ["job", "find", "search", "role", "position"], response: "find a job" },
    { keys: ["post", "hire", "recruit", "employer"], response: "post a job" },
    { keys: ["apply", "application", "resume", "cv"], response: "how to apply" },
    { keys: ["contact", "support", "help", "talk", "human"], response: "contact support" },
    { keys: ["location", "city", "where"], response: "search by location" },
    { keys: ["industry", "sector", "field"], response: "filter by industry" },
    { keys: ["remote", "work from home", "wfh"], response: "remote jobs only" },
    { keys: ["salary", "pay", "compensation", "ctc"], response: "salary ranges" },
    { keys: ["price", "cost", "plan", "pricing"], response: "pricing plans" },
    { keys: ["screen", "filter", "shortlist"], response: "candidate screening" },
    { keys: ["dashboard", "portal", "manage"], response: "employer dashboard" },
    { keys: ["interview", "prepare", "prep"], response: "interview prep" },
    { keys: ["status", "pending", "update"], response: "application status" },
    { keys: ["withdraw", "cancel", "remove"], response: "withdraw application" },
    { keys: ["about", "company", "who"], response: "about tranquil peeplz" },
    { keys: ["privacy", "data", "gdpr"], response: "privacy policy" },
    { keys: ["back", "menu", "start over", "main"], response: "back to main menu" },
  ];
  
  for (const { keys, response } of keywords) {
    if (keys.some(k => normalized.includes(k))) {
      return RESPONSES[response];
    }
  }
  
  // Default fallback
  return {
    content: "I'm not sure I understand. Could you rephrase or choose from the quick replies below?",
    quickReplies: QUICK_REPLIES.initial,
  };
}

function makeId(): string {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `m-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * History written by older chatbot versions may have a different shape
 * (e.g. quickReplies stored as a category string like "jobs" instead of
 * an array). Coerce everything to the current Message shape so stale
 * localStorage can never crash rendering.
 */
function sanitizeMessage(raw: unknown): Message | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as Record<string, unknown>;
  if (typeof m.content !== "string") return null;
  const role = m.role === "user" ? "user" : "assistant";
  const ts = new Date(m.timestamp as string | number | Date);
  const timestamp = isNaN(ts.getTime()) ? new Date() : ts;
  const id =
    typeof m.id === "string" && m.id
      ? m.id
      : `m-${timestamp.getTime()}-${Math.random().toString(36).slice(2)}`;
  let quickReplies: string[] | undefined;
  if (Array.isArray(m.quickReplies)) {
    const arr = m.quickReplies.filter((r): r is string => typeof r === "string" && r.length > 0);
    quickReplies = arr.length > 0 ? arr : undefined;
  } else if (typeof m.quickReplies === "string" && m.quickReplies in QUICK_REPLIES) {
    // legacy (overhaul-era) history stored a category name
    quickReplies = QUICK_REPLIES[m.quickReplies as keyof typeof QUICK_REPLIES];
  }
  return { id, role, content: m.content, timestamp, quickReplies };
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const msgs = parsed.map(sanitizeMessage).filter((m): m is Message => m !== null);
          if (msgs.length > 0) return msgs;
        }
      }
    } catch {
      // Ignore parse errors — start fresh
    }
    return [];
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Save history to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-50))); // Keep last 50
    }
  }, [messages]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (role: "user" | "assistant", content: string, quickReplies?: string[]) => {
    const message: Message = {
      id: makeId(),
      role,
      content,
      timestamp: new Date(),
      quickReplies,
    };
    setMessages((prev) => [...prev, message]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput("");
    addMessage("user", userMessage);

    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600)); // Simulate thinking
    setIsTyping(false);

    const { content, quickReplies } = getBotResponse(userMessage);
    addMessage("assistant", content, quickReplies);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    handleSend();
  };

  const handleClose = () => setIsOpen(false);
  const handleOpen = () => {
    setIsOpen(true);
    // Add welcome message if first visit
    if (messages.length === 0) {
      setTimeout(() => {
        addMessage("assistant", "Hi! 👋 I'm the Tranquil Peeplz assistant. How can I help you today?", QUICK_REPLIES.initial);
      }, WELCOME_DELAY);
    }
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
    setTimeout(() => {
      addMessage("assistant", "Hi! 👋 I'm the Tranquil Peeplz assistant. How can I help you today?", QUICK_REPLIES.initial);
    }, WELCOME_DELAY);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={isOpen ? handleClose : handleOpen}
        className={`chatbot-toggle ${isOpen ? "open" : ""}`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        <svg className="chatbot-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {isOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M15 10h-.01M15 14h-.01" />
            </>
          )}
        </svg>
        <span className="chatbot-badge" aria-hidden="true">1</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window" ref={chatContainerRef} role="dialog" aria-label="Chatbot" aria-modal="true">
          <div className="chatbot-header">
            <div className="chatbot-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22c9.5 0 17-7.5 17-17S21.5 5 12 5 5 12.5 5 22s7.5 17 17 17z" />
                <path d="M12 14c-2.5 0-4.5 1.8-4.5 4s2 4 4.5 4 4.5-1.8 4.5-4-2-4-4.5-4z" />
              </svg>
            </div>
            <div className="chatbot-title">
              <h3>Tranquil Peeplz Assistant</h3>
              <span className="chatbot-status">Online • Typically replies in minutes</span>
            </div>
            <div className="chatbot-actions">
              <button onClick={clearHistory} className="chatbot-btn" aria-label="Clear chat history" title="Clear history">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
              <button onClick={handleClose} className="chatbot-btn" aria-label="Close chat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="chatbot-messages" ref={chatContainerRef}>
            {messages.length === 0 && (
              <div className="chatbot-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <p>Start a conversation — ask me anything about jobs, hiring, or applications!</p>
              </div>
            )}
            {messages.map((msg) => (
              <div key={msg.id} className={`chatbot-message ${msg.role}`}>
                <div className="chatbot-message-avatar" aria-hidden="true">
                  {msg.role === "assistant" ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22c9.5 0 17-7.5 17-17S21.5 5 12 5 5 12.5 5 22s7.5 17 17 17z" />
                      <path d="M12 14c-2.5 0-4.5 1.8-4.5 4s2 4 4.5 4 4.5-1.8 4.5-4-2-4-4.5-4z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22c9.5 0 17-7.5 17-17S21.5 5 12 5 5 12.5 5 22s7.5 17 17 17z" />
                      <path d="M12 14c-2.5 0-4.5 1.8-4.5 4s2 4 4.5 4 4.5-1.8 4.5-4-2-4-4.5-4z" />
                    </svg>
                  )}
                </div>
                <div className="chatbot-message-content">
                  <div className="chatbot-message-bubble">
                    <div className="chatbot-message-text">{msg.content}</div>
                    <time className="chatbot-message-time" dateTime={msg.timestamp.toISOString()}>
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </time>
                  </div>
                  {Array.isArray(msg.quickReplies) && msg.quickReplies.length > 0 && (
                    <div className="chatbot-quick-replies" role="list" aria-label="Quick replies">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply}
                          onClick={() => handleQuickReply(reply)}
                          className="chatbot-quick-reply"
                          role="listitem"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chatbot-message assistant typing">
                <div className="chatbot-message-avatar" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22c9.5 0 17-7.5 17-17S21.5 5 12 5 5 12.5 5 22s7.5 17 17 17z" />
                    <path d="M12 14c-2.5 0-4.5 1.8-4.5 4s2 4 4.5 4 4.5-1.8 4.5-4-2-4-4.5-4z" />
                  </svg>
                </div>
                <div className="chatbot-message-content">
                  <div className="chatbot-typing-indicator">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="chatbot-input"
                aria-label="Chat message"
                autoComplete="off"
                maxLength={500}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="chatbot-send-btn"
                aria-label="Send message"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
            <p className="chatbot-hint">Press Enter to send • Shift+Enter for new line</p>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div className="chatbot-backdrop" onClick={handleClose} aria-hidden="true" />
      )}
    </>
  );
}