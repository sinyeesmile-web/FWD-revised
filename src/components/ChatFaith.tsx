import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle, Phone, ArrowUpRight } from "lucide-react";
import { ChatMessage } from "../types";

export default function ChatFaith() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Show tooltip with delay after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, loading]);

  // Seed initial greeting message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "init-msg",
          role: "assistant",
          text: "Hi there! I'm **Faith**, your FWD Singapore Virtual Assistant. 🌸\n\nI can help you with:\n* **Trending Plans** (Critical Illness, Term Life Plus, Travel Cover)\n* **Policy Renewals** in minutes\n* **Digital Claims** submissions and status tracking\n\nWhat can I help you protect today?",
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage.trim();
    setInputMessage("");
    setError(null);

    // Append User Message
    const userMessage: ChatMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      text: userText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      // Map history for the API
      const history = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history }),
      });

      if (!res.ok) {
        throw new Error("Failed to receive response from Faith");
      }

      const data = await res.json();

      // Append Assistant Message
      setMessages((prev) => [
        ...prev,
        {
          id: "reply-" + Date.now(),
          role: "assistant",
          text: data.reply,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      console.error("Chat Error:", err);
      setError("Failed to connect. Please try again or call us at 6820 8888!");
    } finally {
      setLoading(false);
    }
  };

  // Simple Markdown formatting parser inside React
  const formatText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Check for bullet points
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const cleaned = line.replace(/^[\s*-]+/, "").trim();
        return (
          <li key={idx} className="list-disc ml-4 text-xs leading-relaxed my-1">
            {parseBoldText(cleaned)}
          </li>
        );
      }
      return (
        <p key={idx} className="text-xs leading-relaxed min-h-[12px] my-1.5">
          {parseBoldText(line)}
        </p>
      );
    });
  };

  const parseBoldText = (line: string) => {
    const parts = line.split(/\*\*([^*]+)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-extrabold text-primary-container">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="fixed right-6 bottom-6 z-[150] flex flex-col items-end gap-3 font-sans">
      {/* Faith Tooltip */}
      {showTooltip && !isOpen && (
        <div className="bg-white text-on-surface px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold border border-outline-variant/60 max-w-xs animate-bounce flex items-center gap-2 relative">
          <Sparkles className="w-4 h-4 text-primary shrink-0 animate-pulse" />
          <span>Hi there! I'm Faith. Can I help you?</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-[10px] text-outline hover:text-primary ml-1"
          >
            ✕
          </button>
          <div className="absolute right-6 -bottom-2 w-4 h-4 bg-white border-r border-b border-outline-variant/60 rotate-45" />
        </div>
      )}

      {/* Main Chat Drawer */}
      {isOpen ? (
        <div className="bg-white w-[340px] md:w-[380px] h-[500px] rounded-2xl shadow-2xl border border-outline-variant overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-200">
          {/* Header */}
          <div className="bg-primary-container text-white px-4 py-4 flex items-center justify-between shadow">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/25 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-xs">Faith AI Assistant</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] opacity-80 font-medium">Always active</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface/50">
            {messages.map((m) => {
              const isAssistant = m.role === "assistant";
              return (
                <div
                  key={m.id}
                  className={`flex ${isAssistant ? "justify-start" : "justify-end"} items-start gap-2.5`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-fwd-orange-tint border border-primary-container/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs shadow-sm ${
                      isAssistant
                        ? "bg-white border border-outline-variant/60 text-on-surface text-left"
                        : "bg-primary-container text-white text-left"
                    }`}
                  >
                    {formatText(m.text)}
                    <span
                      className={`text-[9px] block text-right mt-1 opacity-60 ${
                        isAssistant ? "text-outline" : "text-white"
                      }`}
                    >
                      {new Date(m.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-fwd-orange-tint border border-primary-container/20 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary animate-spin" />
                </div>
                <div className="bg-white border border-outline-variant/60 text-outline px-4 py-3 rounded-2xl text-[11px] shadow-sm flex items-center gap-1.5 font-semibold">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl flex items-start gap-2 text-xs">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>{error}</p>
                  <a
                    href="tel:68208888"
                    className="inline-flex items-center gap-0.5 text-primary hover:underline font-bold"
                  >
                    Call 6820 8888 <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="border-t border-outline-variant p-3 flex gap-2 bg-white">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask Faith about FWD Singapore..."
              className="flex-1 px-3 py-2 border border-outline-variant rounded-xl text-xs outline-none focus:border-primary-container"
              disabled={loading}
              required
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="bg-primary-container hover:bg-fwd-orange-deep text-white p-2.5 rounded-xl cursor-pointer shadow-md disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        /* Floating Button */
        <button
          onClick={() => {
            setIsOpen(true);
            setShowTooltip(false);
          }}
          className="w-14 h-14 rounded-full bg-primary-container hover:bg-fwd-orange-deep hover:scale-105 shadow-2xl flex items-center justify-center cursor-pointer transition-all border border-white/20 animate-pulse relative"
          title="Talk with Faith Assistant"
        >
          <Bot className="w-6 h-6 text-white" />
        </button>
      )}
    </div>
  );
}
