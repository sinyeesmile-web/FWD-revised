import React, { useState } from "react";
import { ArrowRight, Phone, MessageSquare, ShieldAlert, Sparkles, CheckCircle, Info, Landmark, HelpCircle, X, ExternalLink, Heart, Home, Car, Plane, FileText, ShieldCheck, Activity, Users } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import QuoteWidget from "./components/QuoteWidget";
import ClaimsPortal from "./components/ClaimsPortal";
import SupportPortal from "./components/SupportPortal";
import PortalDashboard from "./components/PortalDashboard";
import ChatFaith from "./components/ChatFaith";
import SocialHub from "./components/SocialHub";
import { DiscussionEmbed } from "disqus-react";
import { PlanType } from "./types";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Quotes category & plan states
  const [selectedQuoteCategory, setSelectedQuoteCategory] = useState<"life-health" | "home-maid" | "motor-car" | "travel">("life-health");
  const [activePlanId, setActivePlanId] = useState<PlanType>("critical-illness");
  const [triggerModalCounter, setTriggerModalCounter] = useState<number>(0);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleOpenLogin = () => {
    setIsLoginModalOpen(true);
  };

  const handleCloseLogin = () => {
    setIsLoginModalOpen(false);
  };

  const handleSetCurrentView = (view: string) => {
    if (view === "social") {
      setCurrentView("home");
      setTimeout(() => {
        const element = document.getElementById("community-forum");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="bg-surface text-on-surface font-sans min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-white">
      {/* Header component */}
      <Header 
        currentView={currentView} 
        setCurrentView={handleSetCurrentView} 
        openLoginModal={handleOpenLogin} 
      />

      {/* Floating notifications */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[250] bg-on-surface text-white px-6 py-3 rounded-xl shadow-2xl border border-outline/20 text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Main content container with route views */}
      <main className="flex-1">
        {currentView === "home" && (
          <div className="space-y-0">
            {/* Hero Section */}
            <section className="relative overflow-hidden hero-pattern min-h-[500px] flex items-center justify-center">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20 w-full py-20 relative z-10 flex flex-col items-center text-center">
                {/* Hero Content */}
                <div className="text-white space-y-6 max-w-2xl">
                  <span className="bg-white/10 backdrop-blur-md text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full border border-white/10 inline-block">
                    FWD Singapore
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                    Celebrate living.<br />We’ve got your back.
                  </h1>
                  <p className="text-sm md:text-base opacity-90 leading-relaxed mx-auto">
                    We believe that insurance is a source of empowerment. Enjoy life and celebrate it – and if anything unexpected happens, have the confidence that we’ve got your back.
                  </p>
                  

                </div>
              </div>

              {/* Decorative Vector Shape */}
              <div className="absolute right-0 bottom-0 w-[45%] h-full hidden lg:block opacity-10 pointer-events-none">
                <svg className="w-full h-full text-white" viewBox="0 0 500 500" fill="currentColor">
                  <path d="M414.5,310Q390,370,320,403Q250,436,180,403Q110,370,85.5,310Q61,250,85.5,190Q110,130,180,97Q250,64,320,97Q390,130,414.5,190Q439,250,414.5,310Z"></path>
                </svg>
              </div>
            </section>

            {/* Quick Links / Renewal Section */}
            <section className="py-20 bg-white">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Renew Card */}
                  <div className="bg-fwd-orange-tint p-8 md:p-10 rounded-2xl border border-primary-container/10 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="relative z-10 space-y-4 max-w-md">
                      <span className="text-primary-container font-extrabold text-xs uppercase tracking-wider block">
                        Policy Expiring?
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight">
                        Renew your coverage within minutes
                      </h3>
                      <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                        Don't let your protection lapse. Quick online renewal for car, maid, and home insurance.
                      </p>
                      <button 
                        onClick={() => {
                          setCurrentView("portal");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 text-primary-container font-bold text-xs hover:underline cursor-pointer group-hover:gap-2.5 transition-all"
                      >
                        Renew now <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Term Life Promo */}
                  <div className="bg-surface-container-low p-8 md:p-10 rounded-2xl border border-outline-variant/60 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="relative z-10 space-y-4 max-w-md">
                      <span className="text-primary font-extrabold text-xs uppercase tracking-wider block">
                        High Coverage
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight">
                        Term Life Plus Protect
                      </h3>
                      <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                        Get comprehensive coverage up to S$1.5 million with extremely simple online application terms.
                      </p>
                      <button 
                        onClick={() => {
                          setCurrentView("quotes");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-1.5 text-primary font-bold text-xs hover:underline cursor-pointer group-hover:gap-2.5 transition-all"
                      >
                        Buy now <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Claims Steps Section */}
            <section className="py-20 bg-surface border-y border-outline-variant/30">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20 text-center mb-16 space-y-4">
                <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">
                  Claims made easy
                </h2>
                <p className="text-sm text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                  We keep things simple when the going gets tough. Submit and track your claims directly from your phone.
                </p>
              </div>

              <div className="max-w-[1280px] mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Step 1 */}
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 bg-primary-container text-white rounded-full flex items-center justify-center text-lg font-extrabold mx-auto shadow-sm">
                    1
                  </div>
                  <h4 className="font-bold text-base text-on-surface">Download the FWD SG App</h4>
                  <div className="flex justify-center gap-3">
                    <div className="bg-black text-white px-4 py-2 rounded-lg text-[10px] font-bold cursor-pointer hover:opacity-80 flex items-center gap-1.5">
                      App Store
                    </div>
                    <div className="bg-black text-white px-4 py-2 rounded-lg text-[10px] font-bold cursor-pointer hover:opacity-80 flex items-center gap-1.5">
                      Google Play
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 bg-primary-container text-white rounded-full flex items-center justify-center text-lg font-extrabold mx-auto shadow-sm">
                    2
                  </div>
                  <h4 className="font-bold text-base text-on-surface">Submit in minutes</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Snap a photo of your medical bill or accident report and upload it instantly.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 bg-primary-container text-white rounded-full flex items-center justify-center text-lg font-extrabold mx-auto shadow-sm">
                    3
                  </div>
                  <h4 className="font-bold text-base text-on-surface">Stay supported</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Our dedicated claims assessors will get in touch to support you every step of the way.
                  </p>
                </div>
              </div>

              <div className="text-center mt-12">
                <button 
                  onClick={() => {
                    setCurrentView("claims");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg font-bold text-xs transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  Read more about claims
                </button>
              </div>
            </section>

            {/* Support Lifestyle Bento cards */}
            <section className="py-24 bg-white">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
                  <div className="max-w-xl space-y-3">
                    <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">Here for you, 24/7</h2>
                    <p className="text-sm text-on-surface-variant">
                      Questions? Forms? Policy updates? We've gathered everything you need in one place.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setCurrentView("support");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-primary hover:text-fwd-orange-deep font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    View all support <ExternalLink className="w-4 h-4" />
                  </button>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1 */}
                  <button 
                    onClick={() => {
                      setCurrentView("support");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-outline-variant/40 block text-left cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                    <img 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLuVkrHDXX11zgrfurJK8Zr0E-gF4E-OvW_LMuxplHL49oFWCmUXWu9LNcpJADZxLdadOZSHQTggIa1BnlB7M7dR6NXYcqg9zKafwdlrWWnpOtKaZGwEmYUPkUBzgPmCVGP1CI8ljYEqDCTHhBig4GlBIU8RoS8CuHauHD4Qa69xcgaCFaeU28J-K5fJKNE7q0_DyWI1F-FG6nvOqsm-7eOcE4vQNoEtch6d-VDY_DLogyFt22HJXaM-hLoR"
                      alt="Need a policy form?"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 left-0 p-6 z-20 w-full space-y-2">
                      <span className="bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full inline-block">
                        Support
                      </span>
                      <h4 className="text-white text-lg font-bold group-hover:text-primary-container transition-colors">
                        Need a policy form?
                      </h4>
                      <p className="text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Find the exact document you need in a jiffy.
                      </p>
                    </div>
                  </button>

                  {/* Card 2 */}
                  <button 
                    onClick={() => {
                      setCurrentView("support");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-outline-variant/40 block text-left cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                    <img 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLvmH-Z0QuAqCOqBWH2B9M2wMyevR8LmvKsm9LZ50ossbdJGl0bepRHIp4YQMClWSM2mXT_fMexbwmduE-LTvS0ZD8zW_nPsgvlHx0Em2tvwBk1AMlIj-XmCJNt7NDOOu6BWvLyA7dezmFXCrcaB0TCKO5t4eLj0u4yuHwynz7AJfRgyTwUcPqju3wG7Aek7tIL-cpzfUVY75PRsm7kg3lam-xfsndhisKr3_kAYlgCuB4y03mo5x2LTAXNT"
                      alt="Have a question?"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 left-0 p-6 z-20 w-full space-y-2">
                      <span className="bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full inline-block">
                        FAQs
                      </span>
                      <h4 className="text-white text-lg font-bold group-hover:text-primary-container transition-colors">
                        Have a question?
                      </h4>
                      <p className="text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Browse answers to top queries from customers like you.
                      </p>
                    </div>
                  </button>

                  {/* Card 3 */}
                  <button 
                    onClick={() => {
                      setCurrentView("portal");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-outline-variant/40 block text-left cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                    <img 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLsBqx8Vq1M1cNfJ1IhVKSEZcz80qMEc6GhHBcLn9bSuen3qB6YNCuq8l-xTNTKb79B4DB7ziu9j5DV7emRxI1ywXMruHMQz7tsNfp6KaTLqysxs0sozcpBOtaRQ8-fgrYlvzBPW1lLgPDxCb_WkfwGscsxe6MuGknAzT_dkQbAateUEKPP2xzZE8pm0gCJmwUS2rr7wEd1ZW3NcL34uN96cDwuEdg7MgJM2J_5LSdPk2zZ3abBTfMeztLVl"
                      alt="Checking details?"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 left-0 p-6 z-20 w-full space-y-2">
                      <span className="bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full inline-block">
                        Portal
                      </span>
                      <h4 className="text-white text-lg font-bold group-hover:text-primary-container transition-colors">
                        Checking details?
                      </h4>
                      <p className="text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Login to customer portal or download the FWD SG App.
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </section>

            {/* Community Forum Section */}
            <section id="community-forum" className="py-20 bg-surface border-t border-outline-variant/30">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20">
                <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/60 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
                    <div className="space-y-1 text-left">
                      <h3 className="font-extrabold text-lg text-on-surface tracking-tight">Community Forum</h3>
                      <p className="text-xs text-on-surface-variant">Post questions, leave reviews, or share your thoughts.</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-primary bg-fwd-orange-tint px-2.5 py-1 rounded-full border border-primary/10 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Live Forum
                    </span>
                  </div>

                  <div className="pt-2 min-h-[400px]">
                    <DiscussionEmbed 
                      shortname="https-fwd-revised-6yys-vercel-app" 
                      config={{
                        url: typeof window !== "undefined" ? window.location.origin + "/social" : "https://fwd-revised-6yys.vercel.app/social",
                        identifier: "fwd-social-tab-general",
                        title: "FWD Insurance Community Forum",
                        language: "Eng",
                        remoteAuthS3: "",
                        apiKey: "",
                        sso: {
                          name: "SampleNews",
                          button: "http://example.com/images/samplenews.gif",
                          icon: "http://example.com/favicon.png",
                          url: "http://example.com/login/",
                          logout: "http://example.com/logout/",
                          profile_url: "http://example.com/profileUrlTemplate/{username}",
                          width: "800",
                          height: "400",
                        }
                      }} 
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Newsletter / Contact strip */}
            <section className="py-12 bg-on-surface text-white">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white animate-bounce" />
                  </div>
                  <div>
                    <p className="text-[10px] opacity-70 uppercase tracking-wider font-semibold">
                      Customer Care Service Hotline
                    </p>
                    <p className="text-xl font-bold tracking-tight text-white">6820 8888</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs opacity-80 mr-2">Connect with us:</span>
                  <div className="flex gap-2.5">
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-container transition-colors font-bold text-sm">
                      fb
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-container transition-colors font-bold text-sm">
                      ig
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-container transition-colors font-bold text-sm">
                      yt
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Dedicated Quotes View */}
        {currentView === "quotes" && (
          <section className="py-12 max-w-[1280px] mx-auto px-6 lg:px-20">
            {/* Title & Introduction */}
            <div className="text-center mb-10 space-y-3">
              <span className="bg-primary-container/10 text-primary-container text-[11.5px] font-extrabold tracking-wider uppercase px-3.5 py-1 rounded-full border border-primary-container/10 inline-block">
                Assurance Marketplace
              </span>
              <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">
                Choose Your Assurance Plan
              </h2>
              <p className="text-xs md:text-sm text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                Explore our simple, modern protection products. Select a category below to see premium details, submit other claims, or calculate a customizable quote instantly.
              </p>
            </div>

            {/* Interactive Category Selector Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {[
                { id: "life-health", label: "Life & Health", icon: Heart, desc: "CI & Life terms" },
                { id: "home-maid", label: "Home & Maid", icon: Home, desc: "Property protection" },
                { id: "motor-car", label: "Motor & Car", icon: Car, desc: "Vehicle cover" },
                { id: "travel", label: "Travel Cover", icon: Plane, desc: "Worldwide insurance" },
              ].map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedQuoteCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedQuoteCategory(cat.id as any);
                      if (cat.id === "life-health") {
                        setActivePlanId("critical-illness");
                      } else if (cat.id === "travel") {
                        setActivePlanId("travel");
                      }
                    }}
                    className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 group flex flex-col justify-between h-[130px] ${
                      isSelected
                        ? "border-primary bg-fwd-orange-tint shadow-md"
                        : "border-outline-variant/60 bg-white hover:border-primary-container hover:bg-fwd-orange-tint/10"
                    }`}
                  >
                    <div className={`p-2 rounded-xl w-10 h-10 flex items-center justify-center transition-colors ${
                      isSelected ? "bg-primary-container text-white" : "bg-surface-container-low text-primary group-hover:bg-primary-container group-hover:text-white"
                    }`}>
                      <Icon className="w-5 h-5 shrink-0" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-on-surface block truncate">{cat.label}</h4>
                      <p className="text-[10px] text-on-surface-variant opacity-80 block truncate mt-0.5">{cat.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Main view content */}
            <div className="space-y-6">
              <div>
                
                {/* Category Details View */}
                {selectedQuoteCategory === "life-health" && (
                  <div className="bg-white rounded-2xl border border-outline-variant p-8 md:p-10 shadow-md space-y-6 text-left animate-in fade-in duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-fwd-orange-tint text-primary-container flex items-center justify-center">
                        <Heart className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-primary tracking-wider">Assurance Categories</span>
                        <h3 className="text-xl font-extrabold text-on-surface">Life & Health Insurance</h3>
                      </div>
                    </div>
                    
                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      We offer simple, high-coverage plans designed to keep your family financially protected when illness strikes. Select a plan below and click **Get Quote** to calculate premium options instantly.
                    </p>

                    <div className="space-y-4 pt-2">
                      <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider">Available Life & Health Plans:</h4>
                      <div className="space-y-4">
                        {[
                          { 
                            id: "critical-illness", 
                            title: "Critical Illness Insurance", 
                            desc: "Comprehensive protection covering late-stage severe illnesses. Receive a full lump-sum payout to support your recovery and cover living expenses.",
                            benefits: ["Up to S$300,000 lump sum payout", "No medical check-up required for selected limits", "Covers major critical illnesses"] 
                          },
                          { 
                            id: "big-3", 
                            title: "Big 3 Critical Illness", 
                            desc: "Specialized high-value protection focusing exclusively on the top three health threats: Cancer, Heart Attack, and Stroke.",
                            benefits: ["Full 100% payout for any of the 3 conditions", "Coverage options from S$50k to S$250k", "Highly affordable premium rates"]
                          },
                          { 
                            id: "term-life", 
                            title: "Term Life Plus", 
                            desc: "Ensure your loved ones are protected with high coverage for death and terminal illness. Flexible policy durations to suit your family's needs.",
                            benefits: ["High coverage up to S$1,500,000", "Simple, instant online questionnaire", "Option to add Total & Permanent Disability (TPD) rider"]
                          }
                        ].map((p) => (
                          <div
                            key={p.id}
                            className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                              activePlanId === p.id 
                                ? "border-primary bg-fwd-orange-tint/20 shadow-sm" 
                                : "border-outline-variant bg-white hover:border-primary/50"
                            }`}
                          >
                            <div className="space-y-2 text-left md:max-w-md">
                              <h5 className="font-bold text-sm text-on-surface">{p.title}</h5>
                              <p className="text-[11px] text-on-surface-variant leading-relaxed">{p.desc}</p>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {p.benefits.map((b, idx) => (
                                  <span key={idx} className="bg-surface-container-low text-[9px] text-on-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/30 font-medium">
                                    ✓ {b}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center">
                              <button
                                onClick={() => {
                                  setActivePlanId(p.id as any);
                                  setTriggerModalCounter(prev => prev + 1);
                                }}
                                className="w-full md:w-auto bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:scale-[1.02]"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                Get Quote
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/30 text-xs">
                      <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/10 rounded-xl space-y-1">
                        <h4 className="font-bold text-primary text-xs">✓ Fast Claims Approval</h4>
                        <p className="text-on-surface-variant text-[11px]">Claims are checked instantly via standard photo uploads.</p>
                      </div>
                      <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/10 rounded-xl space-y-1">
                        <h4 className="font-bold text-primary text-xs">✓ SDIC Protected</h4>
                        <p className="text-on-surface-variant text-[11px]">Automatic sum coverage protection under statutory terms.</p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedQuoteCategory === "home-maid" && (
                  <div className="bg-white rounded-2xl border border-outline-variant p-8 md:p-10 shadow-md space-y-6 text-left animate-in fade-in duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-fwd-orange-tint text-primary-container flex items-center justify-center">
                        <Home className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-primary tracking-wider">Assurance Categories</span>
                        <h3 className="text-xl font-extrabold text-on-surface">Home & Maid Protection</h3>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      Secure your household, renovate with peace of mind, or protect your domestic helpers. FWD Home & Maid Insurance covers accidents, liability, and physical properties with customizable, easy-to-understand protection terms.
                    </p>

                    <div className="space-y-4 pt-2">
                      <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider">Available Home & Maid Plans:</h4>
                      <div className="space-y-4">
                        {[
                          { 
                            id: "home-shield", 
                            title: "FWD Home Shield", 
                            desc: "Complete coverage for home renovations, contents, and appliances up to S$150,000. Includes free 24/7 home emergency assistance.",
                            benefits: ["Covers home contents & renovations", "Free emergency plumbing & electrical help", "Alternative accommodation support"] 
                          },
                          { 
                            id: "maid-shield", 
                            title: "FWD Maid Shield", 
                            desc: "Mandatory Ministry of Manpower (MOM) medical insurance for your helper with coverage up to S$60,000, daily hospital allowances, and liability protection.",
                            benefits: ["Meets legal MOM guidelines", "S$60,000 hospitalization cover", "Daily helper hospital allowance"]
                          }
                        ].map((p) => (
                          <div
                            key={p.id}
                            className="p-5 rounded-2xl border border-outline-variant bg-white hover:border-primary/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
                          >
                            <div className="space-y-2 text-left md:max-w-md">
                              <h5 className="font-bold text-sm text-on-surface">{p.title}</h5>
                              <p className="text-[11px] text-on-surface-variant leading-relaxed">{p.desc}</p>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {p.benefits.map((b, idx) => (
                                  <span key={idx} className="bg-surface-container-low text-[9px] text-on-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/30 font-medium">
                                    ✓ {b}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center">
                              <button
                                onClick={() => {
                                  setCurrentView("portal");
                                  showNotification(`Redirected to Customer Portal! Manage or renew ${p.title} policies easily.`);
                                  window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className="w-full md:w-auto bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:scale-[1.02]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Renew Plan
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/15 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-xs text-primary">Need Customized General Assistance?</h4>
                        <p className="text-[11px] text-on-surface-variant">Ask our Faith AI Chatbot or submit support requests in the help dashboard.</p>
                      </div>
                      <button
                        onClick={() => {
                          setCurrentView("support");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-primary-container hover:bg-fwd-orange-deep text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs"
                      >
                        Help Portal
                      </button>
                    </div>
                  </div>
                )}

                {selectedQuoteCategory === "motor-car" && (
                  <div className="bg-white rounded-2xl border border-outline-variant p-8 md:p-10 shadow-md space-y-6 text-left animate-in fade-in duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-fwd-orange-tint text-primary-container flex items-center justify-center">
                        <Car className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-primary tracking-wider">Assurance Categories</span>
                        <h3 className="text-xl font-extrabold text-on-surface">Motor & Car Insurance</h3>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      Hit the road with total confidence. FWD Motor Insurance guarantees maximum protection for you, your passengers, and your vehicle. Choose between Comprehensive or Third Party Only (TPO) coverage.
                    </p>

                    <div className="space-y-4 pt-2">
                      <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider">Available Motor Plans:</h4>
                      <div className="space-y-4">
                        {[
                          { 
                            id: "comprehensive-car", 
                            title: "Comprehensive Car Protection", 
                            desc: "Complete coverage for vehicle damage, passenger injury, and third-party liabilities with lifetime No Claims Discount (NCD) guarantee.",
                            benefits: ["Lifetime 50% NCD guarantee", "Repair at any workshop of choice", "24/7 towing and roadside help"] 
                          },
                          { 
                            id: "tpo-car", 
                            title: "Third Party Only (TPO) Motor", 
                            desc: "Essential economical coverage protecting against third-party injuries and third-party property damage. Seamless, paperless online processing.",
                            benefits: ["Extremely affordable premiums", "Covers legal damage fee obligations", "Quick digital claim clearance"]
                          }
                        ].map((p) => (
                          <div
                            key={p.id}
                            className="p-5 rounded-2xl border border-outline-variant bg-white hover:border-primary/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
                          >
                            <div className="space-y-2 text-left md:max-w-md">
                              <h5 className="font-bold text-sm text-on-surface">{p.title}</h5>
                              <p className="text-[11px] text-on-surface-variant leading-relaxed">{p.desc}</p>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {p.benefits.map((b, idx) => (
                                  <span key={idx} className="bg-surface-container-low text-[9px] text-on-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/30 font-medium">
                                    ✓ {b}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center">
                              <button
                                onClick={() => {
                                  setCurrentView("portal");
                                  showNotification(`Redirected to Customer Portal! Manage or renew your ${p.title} policies instantly.`);
                                  window.scrollTo({ top: 0, behavior: "smooth" });
                                }}
                                className="w-full md:w-auto bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:scale-[1.02]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Renew Plan
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/15 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-xs text-primary">Policy Expiring? Quick Car Renewal</h4>
                        <p className="text-[11px] text-on-surface-variant">Submit your policy renewal or request quotes via the customer portal.</p>
                      </div>
                      <button
                        onClick={() => {
                          setCurrentView("portal");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-primary-container hover:bg-fwd-orange-deep text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs"
                      >
                        Renew Policy
                      </button>
                    </div>
                  </div>
                )}

                {selectedQuoteCategory === "travel" && (
                  <div className="bg-white rounded-2xl border border-outline-variant p-8 md:p-10 shadow-md space-y-6 text-left animate-in fade-in duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-fwd-orange-tint text-primary-container flex items-center justify-center">
                        <Plane className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-primary tracking-wider">Assurance Categories</span>
                        <h3 className="text-xl font-extrabold text-on-surface">Travel Cover Insurance</h3>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                      Travel worldwide without worries. FWD Travel Cover covers flight delays, baggage losses, medical expenses, and adventure activities (like scuba diving and snow sports) so you can focus on making memories.
                    </p>

                    <div className="space-y-4 pt-2">
                      <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider">Available Travel Plans:</h4>
                      <div className="space-y-4">
                        {[
                          { 
                            id: "travel", 
                            title: "Travel Cover Insurance", 
                            desc: "Complete worldwide travel protection covering flight delays, medical emergency expenses, baggage loss, and adventurous activities.",
                            benefits: ["Unlimited medical evacuation support", "Instant PayNow cashout for flight delays > 6 hrs", "Optional COVID-19 coverage add-on"] 
                          }
                        ].map((p) => (
                          <div
                            key={p.id}
                            className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                              activePlanId === "travel" 
                                ? "border-primary bg-fwd-orange-tint/20 shadow-sm" 
                                : "border-outline-variant bg-white hover:border-primary/50"
                            }`}
                          >
                            <div className="space-y-2 text-left md:max-w-md">
                              <h5 className="font-bold text-sm text-on-surface">{p.title}</h5>
                              <p className="text-[11px] text-on-surface-variant leading-relaxed">{p.desc}</p>
                              <div className="flex flex-wrap gap-2 pt-1">
                                {p.benefits.map((b, idx) => (
                                  <span key={idx} className="bg-surface-container-low text-[9px] text-on-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/30 font-medium">
                                    ✓ {b}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="shrink-0 flex items-center">
                              <button
                                onClick={() => {
                                  setActivePlanId("travel");
                                  setTriggerModalCounter(prev => prev + 1);
                                }}
                                className="w-full md:w-auto bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:scale-[1.02]"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                Get Quote
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/30 text-xs">
                      <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/10 rounded-xl space-y-1">
                        <h4 className="font-bold text-primary text-xs">✓ Instant Flight Delays Payout</h4>
                        <p className="text-on-surface-variant text-[11px]">Flight delays over 6 hours are paid instantly to your bank via PayNow.</p>
                      </div>
                      <div className="p-4 bg-fwd-orange-tint/40 border border-primary-container/10 rounded-xl space-y-1">
                        <h4 className="font-bold text-primary text-xs">✓ Adventure Sports Cover</h4>
                        <p className="text-on-surface-variant text-[11px]">No extra charges for scuba diving, snowboarding, or hiking.</p>
                      </div>
                    </div>
                  </div>
                )}
                
              </div>

              <QuoteWidget 
                selectedPlanId={activePlanId}
                triggerModalCounter={triggerModalCounter}
                onPlanSelect={(planId) => {
                  setActivePlanId(planId);
                  if (planId === "travel") {
                    setSelectedQuoteCategory("travel");
                  } else {
                    setSelectedQuoteCategory("life-health");
                  }
                }}
                onSuccess={(q) => {
                  if (q.isCheckout) {
                    showNotification(`Purchase successful! Policy ${q.id} has been activated in your Portal.`);
                  } else {
                    showNotification(`Saved Quote ${q.id} to your Portal account!`);
                  }
                }}
                setCurrentView={setCurrentView}
              />
            </div>
          </section>
        )}

        {/* Claims View Router */}
        {currentView === "claims" && (
          <section className="py-16 px-6 lg:px-20">
            <ClaimsPortal />
          </section>
        )}

        {/* Support & FAQs View Router */}
        {currentView === "support" && (
          <section className="py-16 px-6 lg:px-20">
            <SupportPortal />
          </section>
        )}

        {/* Customer Portal Dashboard View Router */}
        {currentView === "portal" && (
          <section className="py-16 px-6 lg:px-20">
            <PortalDashboard 
              userEmail="sinyeesmile@gmail.com" 
              onSuccessMessage={(msg) => showNotification(msg)} 
            />
          </section>
        )}

        {/* Social Discussion Forum Router */}
        {currentView === "social" && (
          <section className="py-6">
            <SocialHub />
          </section>
        )}
      </main>

      {/* Footer component */}
      <Footer setCurrentView={handleSetCurrentView} />

      {/* Cookie consent overlay banner */}
      <CookieBanner />

      {/* Floating AI chatbot drawer (Faith Assistant) */}
      <ChatFaith />

      {/* Advisor Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[220] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl border border-outline-variant overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-fwd-orange-tint px-6 py-5 border-b border-outline-variant flex justify-between items-center">
              <h3 className="font-bold text-sm text-on-surface">FWD Portal Assistance</h3>
              <button onClick={handleCloseLogin} className="text-outline hover:text-primary text-lg cursor-pointer font-bold">
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4 text-center">
              <Landmark className="w-12 h-12 text-primary-container mx-auto" />
              <h4 className="font-bold text-sm text-on-surface">Demo Portal Access</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                To manage active policies, buy saved quotes, or renew your car/maid insurance in minutes, please use the integrated Customer Portal.
              </p>
              <button
                onClick={() => {
                  handleCloseLogin();
                  setCurrentView("portal");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full bg-primary-container hover:bg-fwd-orange-deep text-white py-2.5 rounded-lg font-bold text-xs cursor-pointer shadow-md"
              >
                Go to Portal Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

