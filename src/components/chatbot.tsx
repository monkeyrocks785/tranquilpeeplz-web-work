"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  quickReplies?: QuickReplyCategory;
}

const STORAGE_KEY = "tranquilpeeplz-chat-history";
const WELCOME_DELAY = 600;

const QUICK_REPLIES = {
  initial: [
    { label: "Find a job", icon: "search" },
    { label: "Post a job", icon: "briefcase" },
    { label: "How to apply", icon: "user-plus" },
    { label: "Contact support", icon: "headphones" },
  ],
  jobs: [
    { label: "Search by location", icon: "map-pin" },
    { label: "Filter by industry", icon: "filter" },
    { label: "Remote jobs only", icon: "home" },
    { label: "Salary ranges", icon: "dollar-sign" },
  ],
  employers: [
    { label: "Post a job", icon: "briefcase" },
    { label: "Pricing plans", icon: "credit-card" },
    { label: "Candidate screening", icon: "check-circle" },
    { label: "Employer dashboard", icon: "layout-dashboard" },
  ],
  application: [
    { label: "Resume tips", icon: "file-text" },
    { label: "Interview prep", icon: "lightbulb" },
    { label: "Application status", icon: "clock" },
    { label: "Withdraw application", icon: "x-circle" },
  ],
  general: [
    { label: "About Tranquil Peeplz", icon: "info" },
    { label: "Privacy policy", icon: "shield" },
    { label: "Contact us", icon: "mail" },
    { label: "Back to main menu", icon: "arrow-left" },
  ],
} as const;

type QuickReplyCategory = keyof typeof QUICK_REPLIES;

interface QuickReplyItem {
  label: string;
  icon: string;
}

const ICONS: Record<string, React.ReactNode> = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
  briefcase: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M13 2v6M3 10h18M5 21a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/></svg>,
  "user-plus": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
  headphones: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
  "map-pin": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  filter: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  "dollar-sign": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  "credit-card": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  "check-circle": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11"/></svg>,
  "layout-dashboard": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  "file-text": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  lightbulb: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><path d="M13 18H7a2 2 0 0 1-2-2v-2"/></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  "x-circle": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  "arrow-left": <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
};

const RESPONSES: Record<string, { content: string; quickReplies?: QuickReplyCategory }> = {
  "find a job": {
    content: "I can help you find your perfect role! Use our **Job Search** page to filter by keyword, location, industry, and job type. You can also browse all open positions directly.",
    quickReplies: "jobs",
  },
  "post a job": {
    content: "Great! Employers can post jobs via our **Post a Job** page. It takes about 5 minutes — fill in the role details, requirements, and your contact info. Our team reviews and approves within 24 hours.",
    quickReplies: "employers",
  },
  "how to apply": {
    content: "Applying is simple:\n1. Find a job you like\n2. Click **Apply Now**\n3. Fill in your details & upload resume\n4. Submit — our team reviews every application personally\n\nYou'll hear back within 3-5 business days if there's a match.",
    quickReplies: "application",
  },
  "contact support": {
    content: "You can reach our support team via the **Contact Us** page, or email us directly at **support@tranquilpeeplz.com**. We typically respond within 24 hours.",
    quickReplies: "general",
  },
  "search by location": {
    content: "On the Job Search page, use the **Location** field — type a city (Bangalore, Mumbai, Delhi, etc.) or select **Remote** for work-from-home roles. The datalist suggests major cities as you type.",
    quickReplies: "jobs",
  },
  "filter by industry": {
    content: "The **Industry** filter lets you narrow results to specific sectors like Technology, Healthcare, Finance, Manufacturing, and more. Start typing to see suggestions.",
    quickReplies: "jobs",
  },
  "remote jobs only": {
    content: "Select **Remote** in the **Job Type** dropdown on the Job Search page. This filters to fully remote positions only. You can also combine with keyword/industry filters.",
    quickReplies: "jobs",
  },
  "salary ranges": {
    content: "Salary ranges are shown on job cards and detail pages when provided by the employer. Not all listings include this — you can always ask during the interview process.",
    quickReplies: "jobs",
  },
  "pricing plans": {
    content: "We offer flexible plans for employers:\n• **Single Job Post** — ₹4,999 (30 days)\n• **5-Job Pack** — ₹19,999 (60 days)\n• **Unlimited Monthly** — ₹49,999/mo\n\nAll include candidate screening, dashboard access, and featured placement options.",
    quickReplies: "employers",
  },
  "candidate screening": {
    content: "Our team manually reviews every application. We shortlist candidates matching your criteria and send you a curated list with resume highlights — saving you hours of screening time.",
    quickReplies: "employers",
  },
  "employer dashboard": {
    content: "Once you post a job, you get access to the **Employer Dashboard** where you can:\n• View all applications\n• Filter by status (New, Reviewing, Interview, Offered)\n• Download candidate CVs\n• Update job status\n• Message candidates directly",
    quickReplies: "employers",
  },
  "resume tips": {
    content: "Quick tips for a stronger resume:\n• Tailor keywords to the job description\n• Quantify achievements (\"increased sales by 23%\")\n• Keep it to 1-2 pages\n• Include relevant certifications\n• Use clean, scannable formatting",
    quickReplies: "application",
  },
  "interview prep": {
    content: "Our recruiters offer **free interview coaching** for candidates we represent. We'll brief you on the company culture, likely questions, and how to showcase your fit.",
    quickReplies: "application",
  },
  "application status": {
    content: "Log into your candidate account (or check email) for status updates. Stages: **Applied → Reviewing → Interview → Offered**. You'll get email notifications at each stage.",
    quickReplies: "application",
  },
  "withdraw application": {
    content: "To withdraw, go to your dashboard, find the application, and click **Withdraw**. You can also reply to any notification email with \"WITHDRAW\" and we'll handle it.",
    quickReplies: "application",
  },
  "about tranquil peeplz": {
    content: "Tranquil Peeplz is a recruitment agency transforming how organizations connect with talent. We combine technology with personal service — every application is reviewed by a human, not just an algorithm.",
    quickReplies: "general",
  },
  "privacy policy": {
    content: "Our **Privacy Policy** explains how we collect, use, and protect your data. Key points: we never sell your data, we only share with hiring companies after your consent, and you can request deletion anytime.",
    quickReplies: "general",
  },
  "contact us": {
    content: "Visit our **Contact Us** page for the form, or reach us directly:\n📧 support@tranquilpeeplz.com\n📞 +91-80-XXXX-XXXX\n📍 Bangalore, India",
    quickReplies: "general",
  },
  "back to main menu": {
    content: "How can I help you today?",
    quickReplies: "initial",
  },
};

function normalizeInput(input: string): string {
  return input.toLowerCase().trim().replace(/[?.!,]/g, "");
}

function getBotResponse(userInput: string): { content: string; quickReplies?: QuickReplyCategory } {
  const normalized = normalizeInput(userInput);
  
  if (RESPONSES[normalized]) return RESPONSES[normalized];
  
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
  
  return {
    content: "I'm not sure I understand. Could you rephrase or choose from the quick replies below?",
    quickReplies: "initial",
  };
}

function renderContent(content: string): React.ReactNode {
  // Simple markdown-like rendering for **bold** and • bullets
  const parts = content.split(/(\*\*[^*]+\*\*)/);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    // Handle bullet points
    if (part.trim().startsWith("•")) {
      return (
        <div key={i} style={{ paddingLeft: "16px", marginTop: "4px" }}>
          <span style={{ color: "#ff6b35", marginRight: "8px" }}>•</span>
          {part.trim().slice(1).trim()}
        </div>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function QuickReplyButton({ label, icon, onClick }: { label: string; icon: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="chatbot-quick-reply" role="listitem">
      <span className="chatbot-quick-reply-icon">{ICONS[icon]}</span>
      <span className="chatbot-quick-reply-label">{label}</span>
    </button>
  );
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((m: Message) => ({ ...m, timestamp: new Date(m.timestamp) }));
      }
    } catch {}
    return [];
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [welcomeShown, setWelcomeShown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Save history to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-50)));
    }
  }, [messages]);

  // Scroll to bottom smoothly
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const addMessage = useCallback((role: "user" | "assistant", content: string, quickReplies?: QuickReplyCategory) => {
    const message: Message = {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date(),
      quickReplies,
    };
    setMessages((prev) => [...prev, message]);
  }, []);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isTyping) return;
    const userMessage = input.trim();
    setInput("");
    addMessage("user", userMessage);

    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 700 + Math.random() * 500));
    setIsTyping(false);

    const { content, quickReplies } = getBotResponse(userMessage);
    addMessage("assistant", content, quickReplies);
  }, [input, isTyping, addMessage]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickReply = (reply: QuickReplyCategory) => {
    if (reply === "initial") {
      // Already handled by content
      return;
    }
    const item = QUICK_REPLIES[reply][0];
    if (item) {
      setInput(item.label);
      handleSend();
    }
  };

  const handleClose = () => setIsOpen(false);
  const handleOpen = () => {
    setIsOpen(true);
    if (!welcomeShown && messages.length === 0) {
      setWelcomeShown(true);
      setTimeout(() => {
        addMessage("assistant", "Hi! 👋 I'm the Tranquil Peeplz assistant. How can I help you today?", "initial");
      }, WELCOME_DELAY);
    }
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
    setWelcomeShown(false);
    setTimeout(() => {
      addMessage("assistant", "Hi! 👋 I'm the Tranquil Peeplz assistant. How can I help you today?", "initial");
      setWelcomeShown(true);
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
        <span className="chatbot-toggle-bg" aria-hidden="true" />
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
        <span className="chatbot-badge" aria-hidden="true">
          <span className="chatbot-badge-pulse" aria-hidden="true" />
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window" ref={messagesContainerRef} role="dialog" aria-label="Chatbot" aria-modal="true">
          <div className="chatbot-header">
            <div className="chatbot-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22c9.5 0 17-7.5 17-17S21.5 5 12 5 5 12.5 5 22s7.5 17 17 17z" />
                <path d="M12 14c-2.5 0-4.5 1.8-4.5 4s2 4 4.5 4 4.5-1.8 4.5-4-2-4-4.5-4z" />
              </svg>
            </div>
            <div className="chatbot-title">
              <h3>Tranquil Peeplz Assistant</h3>
              <span className="chatbot-status">
                <span className="chatbot-status-dot" aria-hidden="true" />
                Online • Typically replies in minutes
              </span>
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

          <div className="chatbot-messages" ref={messagesContainerRef}>
            {messages.length === 0 && (
              <div className="chatbot-empty">
                <div className="chatbot-empty-illustration" aria-hidden="true">
                  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="60" cy="60" r="50" stroke="#e8e8e8" strokeWidth="2"/>
                    <path d="M60 30v25M60 55h0M45 80c0-13.8 11.2-25 25-25s25 11.2 25 25" stroke="#ff6b35" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <circle cx="50" cy="50" r="3" fill="#ff6b35"/>
                    <circle cx="70" cy="50" r="3" fill="#ff6b35"/>
                    <path d="M50 70c0 8.3 6.7 15 15 15s15-6.7 15-15" stroke="#ff6b35" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="chatbot-empty-title">Ready to help!</p>
                <p className="chatbot-empty-text">Ask me about jobs, hiring, applications, or anything else.</p>
                <div className="chatbot-empty-quick-replies" role="list" aria-label="Quick start">
                  {(QUICK_REPLIES.initial as readonly QuickReplyItem[]).map((item) => (
                    <QuickReplyButton
                      key={item.label}
                      label={item.label}
                      icon={item.icon}
                      onClick={() => { setInput(item.label); handleSend(); }}
                    />
                  ))}
                </div>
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
                    <div className="chatbot-message-text">{renderContent(msg.content)}</div>
                    <time className="chatbot-message-time" dateTime={msg.timestamp.toISOString()}>
                      {formatTime(msg.timestamp)}
                    </time>
                  </div>
                  {msg.quickReplies && (QUICK_REPLIES as Record<QuickReplyCategory, readonly QuickReplyItem[]>)[msg.quickReplies] && (
                    <div className="chatbot-quick-replies" role="list" aria-label="Quick replies">
                      {(QUICK_REPLIES as Record<QuickReplyCategory, readonly QuickReplyItem[]>)[msg.quickReplies].map((item) => (
                        <QuickReplyButton
                          key={item.label}
                          label={item.label}
                          icon={item.icon}
                          onClick={() => { setInput(item.label); handleSend(); }}
                        />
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
              <div className="chatbot-input-wrapper">
                <input
                  ref={inputRef}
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
              </div>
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