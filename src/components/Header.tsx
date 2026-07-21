import React, { useState } from "react";
import { Search, Menu, X, ArrowRight, User } from "lucide-react";

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  openLoginModal: () => void;
}

export default function Header({ currentView, setCurrentView, openLoginModal }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "quotes", label: "Get Quotes" },
    { id: "claims", label: "Claims Center" },
    { id: "support", label: "Support & FAQs" },
    { id: "portal", label: "Customer Portal" },
  ];

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-outline-variant shadow-sm">
      {/* Top Banner Alert */}
      <div className="bg-surface-container-high py-2 px-4 text-center">
        <div className="max-w-[1280px] mx-auto flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
          <p className="text-xs font-semibold text-on-surface-variant leading-tight">
            Exciting news! Starting 1 October 2025, we'll be enhancing our Customer Portal.{" "}
            <button 
              onClick={() => handleNavClick("support")}
              className="text-primary hover:underline font-bold"
            >
              Learn more
            </button>
          </p>
        </div>
      </div>

      <nav className="flex justify-between items-center w-full px-6 lg:px-20 h-20 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-8">
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick("home")}
            className="text-2xl font-black text-on-surface uppercase tracking-tighter hover:text-primary-container transition-colors cursor-pointer"
          >
            FWD
          </button>
          
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative pb-1 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleNavClick("support")}
            className="text-on-surface-variant hover:text-primary p-2 cursor-pointer transition-colors"
            title="Search Help"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button 
            onClick={openLoginModal}
            className="hidden md:inline-flex items-center gap-1.5 text-primary font-bold text-sm hover:underline cursor-pointer"
          >
            <User className="w-4 h-4" />
            Advisor Login
          </button>
          
          <button 
            onClick={openLoginModal}
            className="bg-primary-container text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-fwd-orange-deep transition-colors shadow-sm hover:shadow-md cursor-pointer"
          >
            Access Portal
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-outline-variant shadow-lg z-40 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col p-6 gap-4">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2 text-base font-bold transition-colors ${
                    isActive ? "text-primary pl-2 border-l-4 border-primary" : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="border-t border-outline-variant pt-4 mt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openLoginModal();
                }}
                className="flex items-center justify-between text-left text-on-surface-variant font-bold text-sm py-2 hover:text-primary"
              >
                <span>Advisor Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
