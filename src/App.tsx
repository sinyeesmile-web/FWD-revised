import React, { useState } from "react";
import { ArrowRight, Phone, MessageSquare, ShieldAlert, Sparkles, CheckCircle, Info, Landmark, HelpCircle, X, ExternalLink } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import QuoteWidget from "./components/QuoteWidget";
import ClaimsPortal from "./components/ClaimsPortal";
import SupportPortal from "./components/SupportPortal";
import PortalDashboard from "./components/PortalDashboard";
import ChatFaith from "./components/ChatFaith";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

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

  return (
    <div className="bg-surface text-on-surface font-sans min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-white">
      {/* Header component */}
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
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
            <section className="relative overflow-hidden hero-pattern min-h-[580px] flex items-center">
              <div className="max-w-[1280px] mx-auto px-6 lg:px-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 relative z-10">
                {/* Hero Content */}
                <div className="text-white space-y-6">
                  <span className="bg-white/10 backdrop-blur-md text-[10px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full border border-white/10 inline-block">
                    FWD Singapore
                  </span>
                  <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
                    Celebrate living.<br />We’ve got your back.
                  </h1>
                  <p className="text-sm md:text-base opacity-90 max-w-xl leading-relaxed">
                    We believe that insurance is a source of empowerment. Enjoy life and celebrate it – and if anything unexpected happens, have the confidence that we’ve got your back.
                  </p>
                  
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    <button 
                      onClick={() => {
                        setCurrentView("quotes");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-white/15 hover:bg-white/25 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      Life & Health
                    </button>
                    <button 
                      onClick={() => {
                        setCurrentView("portal");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-white/15 hover:bg-white/25 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      Home & Maid
                    </button>
                    <button 
                      onClick={() => {
                        setCurrentView("quotes");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-white/15 hover:bg-white/25 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      Motor & Car
                    </button>
                    <button 
                      onClick={() => {
                        setCurrentView("quotes");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-white/15 hover:bg-white/25 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      Travel Cover
                    </button>
                  </div>
                </div>

                {/* Interactive Quote Widget */}
                <div className="flex justify-center lg:justify-end">
                  <QuoteWidget 
                    onSuccess={(q) => showNotification(`Saved Quote ${q.id} to your Portal account!`)} 
                    setCurrentView={setCurrentView}
                  />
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
          <section className="py-16 max-w-[1280px] mx-auto px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl border border-outline-variant p-8 md:p-10 shadow-md space-y-6 text-left">
                  <h2 className="text-2xl font-extrabold text-on-surface">Choose Your Assurance Plan</h2>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    FWD Singapore offers customized, clear-cut insurance coverage. Adjust the sliders in the Trending Plans calculator widget to set your sum assured, policy length, and view premiums instantly.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-xs">
                    <div className="p-4 bg-fwd-orange-tint/50 border border-primary-container/10 rounded-xl space-y-2">
                      <h4 className="font-bold text-primary text-sm">✓ Fast Claims Approval</h4>
                      <p className="text-on-surface-variant">Claims are checked instantly via standard photo uploads.</p>
                    </div>
                    <div className="p-4 bg-fwd-orange-tint/50 border border-primary-container/10 rounded-xl space-y-2">
                      <h4 className="font-bold text-primary text-sm">✓ SDIC Protected</h4>
                      <p className="text-on-surface-variant">Automatic sum coverage protection under statutory terms.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quotes Calculator widget column */}
              <div>
                <QuoteWidget 
                  onSuccess={(q) => showNotification(`Saved Quote ${q.id} to your Portal account!`)} 
                  setCurrentView={setCurrentView}
                />
              </div>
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
      </main>

      {/* Footer component */}
      <Footer setCurrentView={setCurrentView} />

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

