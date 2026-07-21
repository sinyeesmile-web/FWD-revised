import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp, Phone, Mail, Clock, HelpCircle, Send, CheckCircle } from "lucide-react";
import { FAQItem } from "../types";

export default function SupportPortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "plans" | "claims" | "renewals" | "general">("all");
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  
  // Contact Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const faqs: FAQItem[] = [
    {
      question: "How do I renew my maid or car policy?",
      answer: "You can renew your policies instantly under the 'Customer Portal' tab in our top navigation. Just enter your policy details or login, review the pre-filled parameters, and complete premium settlement in under 2 minutes.",
      category: "renewals"
    },
    {
      question: "What does the Big 3 Critical Illness Insurance cover?",
      answer: "It covers Singapore's top three health threats: Cancer, Heart Attack, and Stroke. If diagnosed, FWD will disburse a 100% full sum assured payout to support your recovery, medical bills, or daily living expenses.",
      category: "plans"
    },
    {
      question: "How long does standard claim assessment take?",
      answer: "Digital claims submitted via our mobile app or the Claims Center tab are processed quickly. Standard medical claims of less than S$500 are typically approved and paid within 24-48 hours. More complex claims take 3-5 working days.",
      category: "claims"
    },
    {
      question: "Can I adjust my coverage amounts after purchasing?",
      answer: "Yes. You can contact your advisor or access the Customer Portal to request adjustments to sum assured limits or update policy details, subject to underwriting terms.",
      category: "plans"
    },
    {
      question: "Are overseas medical events covered under Travel Insurance?",
      answer: "Absolutely. FWD Travel Insurance includes comprehensive cover for emergency medical expenses, hospital cash allowances, trip delays, and 24/7 global evacuation assistance.",
      category: "plans"
    },
    {
      question: "What is the SDIC protection limit?",
      answer: "Policies are protected under the Policy Owners' Protection Scheme, which is administered by the Singapore Deposit Insurance Corporation (SDIC). Coverage is automatic and protects up to standard statutory limits.",
      category: "general"
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate contact form submission
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1000);
  };

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  return (
    <div className="space-y-12 max-w-[1280px] mx-auto">
      {/* Intro section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-on-surface">Here for you, 24/7</h2>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Need immediate support? Browse FAQs, track current claims, submit inquiry forms, or call our customer care lines directly.
        </p>
      </div>

      {/* Grid containing FAQ search and Contact form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* FAQs Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary-container" /> Frequently Asked Questions
              </h3>
              
              {/* FAQ Search bar */}
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-outline-variant rounded-lg text-xs focus:border-primary-container outline-none"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pb-2">
              {[
                { id: "all", label: "All Topics" },
                { id: "plans", label: "Insurance Plans" },
                { id: "claims", label: "Claims Help" },
                { id: "renewals", label: "Renewals" },
                { id: "general", label: "General" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-primary-container text-white border-primary-container shadow-sm"
                      : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* FAQs List */}
            <div className="divide-y divide-outline-variant/40">
              {filteredFAQs.length === 0 ? (
                <p className="text-xs text-outline py-8 text-center">
                  No questions found matching your query. Try different terms.
                </p>
              ) : (
                filteredFAQs.map((faq, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <button
                      onClick={() => toggleFAQ(idx)}
                      className="w-full flex justify-between items-center text-left py-2 hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-on-surface leading-snug">{faq.question}</span>
                      {openFAQIndex === idx ? (
                        <ChevronUp className="w-4 h-4 text-outline shrink-0 ml-2" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-outline shrink-0 ml-2" />
                      )}
                    </button>
                    {openFAQIndex === idx && (
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2 pl-1 text-left animate-in fade-in slide-in-from-top-1 duration-200">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Contact Hotline & Query Form Column */}
        <div className="space-y-6">
          {/* Quick Contact hotline container */}
          <div className="bg-on-surface text-white rounded-2xl p-6 shadow-md space-y-4 border border-outline/20">
            <h4 className="font-bold text-sm tracking-tight">Immediate Assistance</h4>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] opacity-60">Customer Service Hotlines</p>
                  <p className="text-lg font-black text-primary-fixed">6820 8888</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs opacity-90 pl-1 pt-1">
                <Clock className="w-4 h-4 text-primary-container" />
                <span>Mon to Fri: 9am - 6pm | Sat: 9am - 1pm</span>
              </div>
            </div>
          </div>

          {/* Inquiry form container */}
          <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-md space-y-4">
            <h4 className="font-bold text-sm text-on-surface">Submit an Inquiry</h4>

            {formSubmitted ? (
              <div className="text-center py-6 space-y-3 animate-in fade-in duration-300">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-xs font-bold text-emerald-800">Inquiry Sent Successfully!</p>
                <p className="text-[10px] text-on-surface-variant leading-relaxed">
                  Thank you for writing to us. One of our support representatives will respond within 1 working day.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-2 rounded-lg font-bold text-[11px] cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sin Yee"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. customer@fwd.sg"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Question about Term Life Plus"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-on-surface-variant mb-1">
                    Message Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary-container hover:bg-fwd-orange-deep text-white py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
