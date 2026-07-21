import React from "react";
import { Phone, Shield, FileText, Sparkles } from "lucide-react";

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-surface-container py-16 border-t border-outline-variant text-on-surface">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-6">
          <button 
            onClick={() => handleNavClick("home")}
            className="text-2xl font-black text-primary uppercase tracking-tighter hover:opacity-80 transition-opacity text-left block"
          >
            FWD
          </button>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            FWD is the insurance business of investment group, Pacific Century Group. We focus on creating fresh customer experiences with easy-to-understand products, supported by digital technology.
          </p>
          <div className="flex items-center gap-2 p-3 bg-fwd-orange-tint rounded-lg border border-primary-container/20">
            <Shield className="w-5 h-5 text-primary-container shrink-0" />
            <span className="text-[11px] text-on-secondary-container font-semibold">
              SDIC Protected up to standard limits.
            </span>
          </div>
        </div>

        {/* Product Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-sm text-on-surface tracking-tight">Products</h5>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>
              <button onClick={() => handleNavClick("quotes")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Critical Illness Insurance
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("quotes")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Big 3 Critical Illness
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("quotes")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Term Life Plus
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("quotes")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Travel Insurance
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("quotes")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Invest & Save
              </button>
            </li>
          </ul>
        </div>

        {/* Links Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-sm text-on-surface tracking-tight">Useful Links</h5>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>
              <button onClick={() => handleNavClick("support")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Help centre
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("claims")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Claim forms
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("support")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Dispute resolution
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("support")} className="hover:text-primary transition-colors cursor-pointer text-left">
                Speak to an adviser
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                Blogs & News
              </a>
            </li>
          </ul>
        </div>

        {/* Corporate Column */}
        <div className="space-y-4">
          <h5 className="font-bold text-sm text-on-surface tracking-tight">About</h5>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                Our team
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                Newsroom
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                Career
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-colors block text-left">
                Terms of Use
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 mt-12 pt-8 border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-surface-variant">
          <p>© 2026 FWD Singapore Pte. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Data Protection</a>
            <a href="#" className="hover:text-primary transition-colors">Online Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
