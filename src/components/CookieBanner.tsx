import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("fwd_cookie_consent");
    if (!consent) {
      // Delay slightly to make the entrance feel professional
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("fwd_cookie_consent", "accepted");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed bottom-0 left-0 w-full bg-on-surface text-white z-[100] shadow-2xl border-t border-outline/20"
        >
          <div className="max-w-[1280px] mx-auto px-6 lg:px-20 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-primary-container shrink-0 mt-0.5" />
              <p className="text-xs opacity-90 leading-relaxed max-w-4xl">
                We use cookies to give the best possible web experience for you. By continuing the use of our website, you consent to the use of cookies. Learn more about the use of cookies in our{" "}
                <a href="#" className="underline hover:text-primary-fixed font-semibold transition-colors">
                  Privacy Notice
                </a>
                .
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-end">
              <button
                onClick={handleAccept}
                className="w-full md:w-auto bg-white text-on-surface px-12 py-2.5 rounded-lg font-bold text-sm hover:bg-surface-container-high active:scale-95 transition-all cursor-pointer shadow-md"
              >
                OK
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
