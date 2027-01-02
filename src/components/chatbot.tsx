"use client";

import { Fragment, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { INDUSTRIES, LOCATIONS } from "@/lib/filters";

/**
 * A quick-reply button. Without `href` it sends its label back to the bot;
 * with `href` it performs the action itself — the bot does it for the user
 * (navigates to the filtered page) instead of telling them where to go.
 */
type Reply = {
  label: string;
  href?: string;
  /** Assistant bubble shown right before navigating. */
  confirm?: string;
};

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  quickReplies?: Reply[];
}

const STORAGE_KEY = "tranquilpeeplz-chat-history";
const WELCOME_DELAY = 500;

const QUICK_REPLIES: Record<string, Reply[]> = {
  initial: [
    { label: "Find a job" },
    { label: "Post a job" },
    { label: "How to apply" },
    { label: "Contact support" },
  ],
  jobs: [
    { label: "Browse all jobs", href: "/job-search", confirm: "Here are all our open roles 👇" },
    { label: "Filter by city" },
    { label: "Filter by industry" },
    { label: "Remote jobs only", href: "/job-search?job_type=Remote", confirm: "Showing fully remote roles 👇" },
  ],
  employers: [
    { label: "Open posting form", href: "/post-a-job", confirm: "Opening the job posting form — I'll wait right here 👇" },
    { label: "Pricing plans" },
    { label: "Candidate screening" },
    { label: "Employer dashboard" },
  ],
  application: [
    { label: "Browse open roles", href: "/job-search", confirm: "Here are the roles you can apply to 👇" },
    { label: "Resume tips" },
    { label: "Interview prep" },
    { label: "Application status" },
    { label: "Withdraw application" },
  ],
  general: [
    { label: "About Tranquil Peeplz", href: "/about-us", confirm: "Opening our story 👇" },
    { label: "Privacy policy", href: "/privacy-policy", confirm: "Opening the privacy policy 👇" },
    { label: "Contact us", href: "/contact-us", confirm: "Opening the contact form 👇" },
    { label: "Back to main menu" },
  ],
};

/** Every city as a one-click action into the filtered job search. */
function cityReplies(): Reply[] {
  return [
    ...LOCATIONS.map((city) => ({
      label: city,
      href: `/job-search?location=${encodeURIComponent(city)}`,
      confirm: `Here are the open roles in ${city} 👇`,
    })),
    { label: "All locations", href: "/job-search", confirm: "Showing every open role 👇" },
  ];
}

/** Every industry as a one-click action into the filtered job search. */
function industryReplies(): Reply[] {
  return [
    ...INDUSTRIES.map((ind) => ({
      label: ind,
      href: `/job-search?category=${encodeURIComponent(ind)}`,
      confirm: `Here are the ${ind} roles 👇`,
    })),
    { label: "All industries", href: "/job-search", confirm: "Showing every open role 👇" },
  ];
}

/**
 * Where the conversation should go AFTER an action lands — keeps the flow
 * going instead of dead-ending on the confirm bubble.
 */
function followUpsFor(href: string): Reply[] {
  if (href.startsWith("/job-search")) {
    return [
      { label: "Filter by city" },
      { label: "Filter by industry" },
      { label: "Back to main menu" },
    ];
  }
  if (href.startsWith("/post-a-job")) {
    return [
      { label: "Pricing plans" },
      { label: "Candidate screening" },
      { label: "Back to main menu" },
    ];
  }
  if (href.startsWith("/contact-us")) {
    return [
      { label: "Find a job" },
      { label: "Post a job" },
      { label: "Back to main menu" },
    ];
  }
  // about / privacy / anything else
  return [
    { label: "Find a job" },
    { label: "Contact support" },
    { label: "Back to main menu" },
  ];
}

const RESPONSES: Record<string, { content: string; quickReplies?: Reply[] }> = {
  "find a job": {
    content: "Sure — what are you after? You can browse everything that's open, or let me narrow it down by city or industry for you.",
    quickReplies: QUICK_REPLIES.jobs,
  },
  "post a job": {
    content: "Happy to help 🙌 Posting takes about 5 minutes — pick **Open posting form** below and I'll take you there. Just fill in the role details, requirements, and your contact info; our team reviews everything within 24 hours.",
    quickReplies: QUICK_REPLIES.employers,
  },
  "how to apply": {
    content: "Applying takes four quick steps:\n1. Find a job you like\n2. Click **Apply Now**\n3. Fill in your details and upload your resume\n4. Submit — a real person on our team reviews every application\n\nYou'll hear back within 3-5 business days if there's a match.",
    quickReplies: QUICK_REPLIES.application,
  },
  "contact support": {
    content: "Of course — pick **Contact us** below and I'll open the form for you, or email **support@tranquilpeeplz.com** directly. We usually reply within a day.",
    quickReplies: QUICK_REPLIES.general,
  },
  "search by location": {
    content: "Which city should I look in? Pick one below and I'll open the results for you.",
    quickReplies: cityReplies(),
  },
  "filter by city": {
    content: "Which city should I look in? Pick one below and I'll open the results for you.",
    quickReplies: cityReplies(),
  },
  "filter by industry": {
    content: "Which industry interests you? Pick one below and I'll filter the roles for you.",
    quickReplies: industryReplies(),
  },
  "remote jobs only": {
    content: "Got it — I'll show you everything that's fully remote.",
    quickReplies: [
      { label: "Show remote jobs", href: "/job-search?job_type=Remote", confirm: "Showing fully remote roles 👇" },
      { label: "Filter by city" },
      { label: "Filter by industry" },
    ],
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
    content: "You can reach us right here — pick **Contact us** below and I'll open the form, or email 📧 support@tranquilpeeplz.com / call 📞 +91-80-XXXX-XXXX. We're based in 📍 Bangalore, India.",
    quickReplies: QUICK_REPLIES.general,
  },
  "back to main menu": {
    content: "No problem — what would you like to do?",
    quickReplies: QUICK_REPLIES.initial,
  },
};

function normalizeInput(input: string): string {
  return input.toLowerCase().trim().replace(/[?.!,]/g, "");
}

function getBotResponse(userInput: string): { content: string; quickReplies?: Reply[] } {
  const normalized = normalizeInput(userInput);

  // Direct matches
  if (RESPONSES[normalized]) return RESPONSES[normalized];

  // Exact city or industry typed by the user → offer the one-click action
  const city = LOCATIONS.find((c) => c.toLowerCase() === normalized);
  if (city) {
    return {
      content: `${city} it is — pick below and I'll open those roles for you.`,
      quickReplies: [
        { label: `${city} jobs`, href: `/job-search?location=${encodeURIComponent(city)}`, confirm: `Here are the open roles in ${city} 👇` },
        { label: "Pick another city" },
        { label: "Browse all jobs", href: "/job-search", confirm: "Showing every open role 👇" },
      ],
    };
  }
  const industry = INDUSTRIES.find((i) => i.toLowerCase() === normalized);
  if (industry) {
    return {
      content: `${industry} — good area. Pick below and I'll pull up those roles.`,
      quickReplies: [
        { label: `${industry} jobs`, href: `/job-search?category=${encodeURIComponent(industry)}`, confirm: `Here are the ${industry} roles 👇` },
        { label: "Pick another industry" },
      ],
    };
  }
  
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
    content: "Hmm, I didn't quite get that 🤔 Could you rephrase it — or pick one of these:",
    quickReplies: QUICK_REPLIES.initial,
  };
}

function makeId(): string {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `m-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Render **bold** spans without pulling in a markdown library. */
function renderContent(content: string) {
  return content.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{part}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Chatbot() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Session-only chat: every page refresh starts fresh. Also wipe any
  // persisted history left behind by older versions on mount.
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage unavailable — nothing to clean
    }
  }, []);

  // Scroll to bottom whenever the conversation (or typing state) changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const addMessage = (role: "user" | "assistant", content: string, quickReplies?: Reply[]) => {
    const message: Message = {
      id: makeId(),
      role,
      content,
      timestamp: new Date(),
      quickReplies,
    };
    // Only the newest message may offer chips — older options retire the
    // moment the conversation moves on (like a real assistant widget).
    setMessages((prev) => [
      ...prev.map((m) => (m.quickReplies ? { ...m, quickReplies: undefined } : m)),
      message,
    ]);
  };

  const handleSend = async (text?: string) => {
    if (isTyping) return;
    // `text` lets quick replies send their label directly; typed input comes
    // from the input box (cleared on send, so a draft survives a reply click).
    const userMessage = (text ?? input).trim();
    if (!userMessage) return;
    if (text === undefined) setInput("");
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

  const handleQuickReply = async (reply: Reply) => {
    if (isTyping) return;
    if (reply.href) {
      // The bot does it: log the choice, take a beat to "look it up",
      // confirm, then navigate there with follow-up options ready.
      addMessage("user", reply.label);
      setIsTyping(true);
      await new Promise((r) => setTimeout(r, 700));
      setIsTyping(false);
      addMessage("assistant", reply.confirm ?? "Here you go 👇", followUpsFor(reply.href));
      router.push(reply.href);
      return;
    }
    await handleSend(reply.label);
  };

  const handleClose = () => setIsOpen(false);
  const handleOpen = () => {
    setIsOpen(true);
    // Add welcome message if first visit — with a typing beat so the
    // greeting feels like someone actually showing up.
    if (messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addMessage(
          "assistant",
          "Hi! 👋 I'm the Tranquil Peeplz assistant. I can help you find a role, apply for jobs, or answer questions about hiring — what can I do for you?",
          QUICK_REPLIES.initial,
        );
      }, WELCOME_DELAY);
    }
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(
        "assistant",
        "Hi! 👋 I'm the Tranquil Peeplz assistant. I can help you find a role, apply for jobs, or answer questions about hiring — what can I do for you?",
        QUICK_REPLIES.initial,
      );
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
              <button onClick={handleClose} className="chatbot-btn" aria-label="Close chat" title="Close chat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="chatbot-messages" ref={chatContainerRef}>
            {messages.length === 0 && !isTyping && (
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
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  )}
                </div>
                <div className="chatbot-message-content">
                  <div className="chatbot-message-bubble">
                    <div className="chatbot-message-text">{renderContent(msg.content)}</div>
                    <time className="chatbot-message-time" dateTime={msg.timestamp.toISOString()}>
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </time>
                  </div>
                  {Array.isArray(msg.quickReplies) && msg.quickReplies.length > 0 && (
                    <div className="chatbot-quick-replies" role="list" aria-label="Quick replies">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply.label}
                          onClick={() => handleQuickReply(reply)}
                          className="chatbot-quick-reply"
                          role="listitem"
                        >
                          {reply.label}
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
            <p className="chatbot-hint">Press Enter to send</p>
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