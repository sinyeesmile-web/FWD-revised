import React, { useState, useEffect } from "react";
import { User, Shield, CreditCard, Clock, RotateCcw, ArrowRight, CheckCircle, ListTodo, Plus, Trash2, Heart, Sparkles, Mail, Key } from "lucide-react";

interface PortalDashboardProps {
  userEmail?: string;
  onSuccessMessage: (msg: string) => void;
}

export default function PortalDashboard({ userEmail = "sinyeesmile@gmail.com", onSuccessMessage }: PortalDashboardProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phone, setPhone] = useState("8123 4567");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // Portal State
  const [activePolicies, setActivePolicies] = useState<any[]>([]);
  const [savedQuotes, setSavedQuotes] = useState<any[]>([]);
  const [renewPolicyNumber, setRenewPolicyNumber] = useState("");
  const [renewLoading, setRenewLoading] = useState(false);
  const [renewResult, setRenewResult] = useState<any | null>(null);

  // Tab State inside portal
  const [portalTab, setPortalTab] = useState<"policies" | "quotes" | "renew">("policies");

  useEffect(() => {
    // Load policies and saved quotes from local storage
    const policies = JSON.parse(localStorage.getItem("fwd_active_policies") || "[]");
    const quotes = JSON.parse(localStorage.getItem("fwd_saved_quotes") || "[]");

    if (policies.length === 0) {
      const initialPolicies = [
        {
          policyNo: "POL-773821",
          type: "Motor / Car Insurance",
          status: "Expiring soon",
          renewPremium: 380.00,
          expiryDate: "1 October 2025",
          sumAssured: "S$120,000"
        },
        {
          policyNo: "POL-112394",
          type: "Critical Illness Protection",
          status: "Active",
          renewPremium: 150.00,
          expiryDate: "15 December 2026",
          sumAssured: "S$150,000"
        }
      ];
      localStorage.setItem("fwd_active_policies", JSON.stringify(initialPolicies));
      setActivePolicies(initialPolicies);
    } else {
      setActivePolicies(policies);
    }

    setSavedQuotes(quotes);
  }, [portalTab, isLoggedIn]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      onSuccessMessage("Demo OTP sent! Enter any 4-digit number to log in.");
    }, 800);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
      onSuccessMessage("Successfully logged in as Sin Yee!");
    }, 600);
  };

  const handleInstantLogin = () => {
    setIsLoggedIn(true);
    onSuccessMessage("Logged in with pre-verified demo credentials.");
  };

  const handleRenewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRenewLoading(true);

    setTimeout(() => {
      setRenewLoading(false);
      
      const foundIdx = activePolicies.findIndex(p => p.policyNo === renewPolicyNumber);
      if (foundIdx !== -1) {
        const copy = [...activePolicies];
        copy[foundIdx] = {
          ...copy[foundIdx],
          status: "Active",
          expiryDate: "1 October 2026", // Extended by 1 year
        };
        localStorage.setItem("fwd_active_policies", JSON.stringify(copy));
        setActivePolicies(copy);
        
        setRenewResult({
          policyNo: renewPolicyNumber,
          type: copy[foundIdx].type,
          premiumPaid: copy[foundIdx].renewPremium,
          newExpiry: "1 October 2026",
          receiptNo: "REC-" + Math.floor(100000 + Math.random() * 900000)
        });
        
        onSuccessMessage(`Policy ${renewPolicyNumber} renewed successfully!`);
      } else {
        // Mock a general renew if not found in pre-seeded
        const newPolicy = {
          policyNo: renewPolicyNumber || "POL-993821",
          type: "Maid & Home Shield Protection",
          status: "Active",
          renewPremium: 120.00,
          expiryDate: "1 October 2026",
          sumAssured: "S$50,000"
        };
        const updated = [newPolicy, ...activePolicies];
        localStorage.setItem("fwd_active_policies", JSON.stringify(updated));
        setActivePolicies(updated);
        
        setRenewResult({
          policyNo: newPolicy.policyNo,
          type: newPolicy.type,
          premiumPaid: 120.00,
          newExpiry: "1 October 2026",
          receiptNo: "REC-" + Math.floor(100000 + Math.random() * 900000)
        });
        
        onSuccessMessage(`Maid policy ${newPolicy.policyNo} renewed instantly.`);
      }
    }, 1200);
  };

  const purchaseSavedQuote = (quoteId: string) => {
    const quotes = JSON.parse(localStorage.getItem("fwd_saved_quotes") || "[]");
    const foundQuote = quotes.find((q: any) => q.id === quoteId);
    
    if (foundQuote) {
      // Create new active policy
      const newPolicy = {
        policyNo: "POL-" + Math.floor(100000 + Math.random() * 900000),
        type: foundQuote.planTitle,
        status: "Active",
        renewPremium: typeof foundQuote.premium === "number" ? foundQuote.premium * 12 : 250,
        expiryDate: "1 October 2026",
        sumAssured: foundQuote.coverage
      };

      const policies = JSON.parse(localStorage.getItem("fwd_active_policies") || "[]");
      const updatedPolicies = [newPolicy, ...policies];
      localStorage.setItem("fwd_active_policies", JSON.stringify(updatedPolicies));
      setActivePolicies(updatedPolicies);

      // Remove from saved quotes
      const updatedQuotes = quotes.filter((q: any) => q.id !== quoteId);
      localStorage.setItem("fwd_saved_quotes", JSON.stringify(updatedQuotes));
      setSavedQuotes(updatedQuotes);

      onSuccessMessage(`Saved quote bought successfully! Policy number is ${newPolicy.policyNo}.`);
      setPortalTab("policies");
    }
  };

  const deleteSavedQuote = (quoteId: string) => {
    const updated = savedQuotes.filter(q => q.id !== quoteId);
    localStorage.setItem("fwd_saved_quotes", JSON.stringify(updated));
    setSavedQuotes(updated);
    onSuccessMessage("Saved quote removed.");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOtpSent(false);
    setOtp("");
  };

  return (
    <div className="max-w-[1280px] mx-auto min-h-[500px]">
      {!isLoggedIn ? (
        /* Login screen */
        <div className="max-w-md mx-auto bg-white border border-outline-variant rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
          <div className="bg-fwd-orange-tint px-6 py-8 text-center border-b border-outline-variant space-y-2">
            <User className="w-12 h-12 text-primary-container mx-auto" />
            <h3 className="text-xl font-bold text-on-surface">FWD Customer Login</h3>
            <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
              Securely access your active policies, review quotes, and complete instant renewals.
            </p>
          </div>

          <div className="p-6 space-y-5">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                    Singapore Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <span className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm text-on-surface font-semibold flex items-center shrink-0">
                      +65
                    </span>
                    <input
                      type="tel"
                      pattern="[0-9]{8}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                      placeholder="8123 4567"
                      required
                    />
                  </div>
                </div>

                <div className="text-[10px] text-outline leading-relaxed flex items-start gap-1.5">
                  <Shield className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    We will send a one-time passcode to this mobile number to verify your identity.
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary-container hover:bg-fwd-orange-deep text-white py-3 rounded-lg font-bold text-xs shadow-md cursor-pointer transition-all disabled:opacity-50"
                >
                  {loading ? "Sending OTP..." : "Get OTP Verification"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                    Enter 4-Digit One-Time Password
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm text-center font-bold tracking-widest focus:border-primary-container outline-none"
                    placeholder="• • • •"
                    required
                  />
                  <p className="text-[10px] text-outline text-right mt-1.5">
                    Demo Mode: Enter any 4 numbers!
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary-container hover:bg-fwd-orange-deep text-white py-3 rounded-lg font-bold text-xs shadow-md cursor-pointer transition-all disabled:opacity-50"
                >
                  {loading ? "Verifying..." : "Verify & Log In"}
                </button>
              </form>
            )}

            {/* Quick Demo Bypass */}
            <div className="relative pt-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-outline-variant/50" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-outline font-semibold">Or Bypass Demo</span>
              </div>
            </div>

            <button
              onClick={handleInstantLogin}
              className="w-full border border-primary-container/20 hover:bg-fwd-orange-tint text-primary-container py-3 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Instant Demo Login (Preserves State)
            </button>
          </div>
        </div>
      ) : (
        /* Logged-In Portal Dashboard */
        <div className="bg-white border border-outline-variant rounded-2xl shadow-xl overflow-hidden animate-in fade-in duration-300">
          {/* Welcome User Panel */}
          <div className="bg-on-surface text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="bg-primary-container text-white text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full inline-block">
                Verified Portal Client
              </span>
              <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                Welcome back, Sin Yee
                <Sparkles className="w-5 h-5 text-primary-container shrink-0 animate-pulse" />
              </h3>
              <p className="text-xs opacity-75">Account: {userEmail}</p>
            </div>
            
            <button
              onClick={handleLogout}
              className="border border-white/20 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors"
            >
              Sign Out
            </button>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-outline-variant bg-surface-container-low text-xs font-bold">
            <button
              onClick={() => {
                setPortalTab("policies");
                setRenewResult(null);
              }}
              className={`flex-1 md:flex-none px-6 py-4 text-center border-b-2 transition-all cursor-pointer ${
                portalTab === "policies"
                  ? "border-primary text-primary bg-white"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              My Policies ({activePolicies.length})
            </button>
            <button
              onClick={() => {
                setPortalTab("quotes");
                setRenewResult(null);
              }}
              className={`flex-1 md:flex-none px-6 py-4 text-center border-b-2 transition-all cursor-pointer ${
                portalTab === "quotes"
                  ? "border-primary text-primary bg-white"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              Saved Quotes ({savedQuotes.length})
            </button>
            <button
              onClick={() => {
                setPortalTab("renew");
                setRenewResult(null);
              }}
              className={`flex-1 md:flex-none px-6 py-4 text-center border-b-2 transition-all cursor-pointer ${
                portalTab === "renew"
                  ? "border-primary text-primary bg-white"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              Renew Policy (Car/Maid)
            </button>
          </div>

          <div className="p-6 md:p-8">
            {portalTab === "policies" && (
              <div className="space-y-6">
                <h4 className="font-bold text-sm text-on-surface">Your Active Coverages</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activePolicies.map((p) => {
                    const isExpiring = p.status === "Expiring soon";
                    return (
                      <div
                        key={p.policyNo}
                        className={`border rounded-xl p-5 bg-white space-y-4 shadow-sm hover:shadow-md transition-shadow relative ${
                          isExpiring ? "border-amber-400 bg-amber-50/10" : "border-outline-variant"
                        }`}
                      >
                        {isExpiring && (
                          <div className="absolute right-4 top-4 bg-amber-100 text-amber-800 border border-amber-200 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                            EXPIRING
                          </div>
                        )}
                        <div className="space-y-1">
                          <span className="text-[10px] text-outline font-bold">{p.policyNo}</span>
                          <h5 className="font-bold text-sm text-on-surface leading-tight">{p.type}</h5>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-xs pt-1 border-t border-outline-variant/25">
                          <div>
                            <p className="text-[10px] text-outline">Sum Assured</p>
                            <p className="font-bold text-on-surface">{p.sumAssured}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-outline">Expiry Date</p>
                            <p className="font-bold text-on-surface">{p.expiryDate}</p>
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <span
                            className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                              p.status === "Active"
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                                : "bg-amber-100 text-amber-800 border border-amber-200"
                            }`}
                          >
                            {p.status}
                          </span>
                          
                          {isExpiring && (
                            <button
                              onClick={() => {
                                setRenewPolicyNumber(p.policyNo);
                                setPortalTab("renew");
                              }}
                              className="bg-primary-container hover:bg-fwd-orange-deep text-white px-4 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                            >
                              Renew Now <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {portalTab === "quotes" && (
              <div className="space-y-6">
                <h4 className="font-bold text-sm text-on-surface">Your Saved Premium Quotes</h4>
                <p className="text-xs text-on-surface-variant max-w-xl leading-relaxed">
                  These quotes are lock-in guaranteed for 14 days. You can purchase or issue policy instantly with saved parameters.
                </p>

                {savedQuotes.length === 0 ? (
                  <div className="border border-dashed border-outline-variant rounded-xl p-10 text-center text-xs text-on-surface-variant space-y-2">
                    <Heart className="w-10 h-10 text-outline mx-auto" />
                    <p className="font-bold">No saved quotes found.</p>
                    <p className="text-outline">Calculate and save a quote via our "Get Quotes" page first.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedQuotes.map((q) => (
                      <div
                        key={q.id}
                        className="border border-outline-variant rounded-xl p-5 bg-white hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-primary">{q.id}</span>
                            <span className="text-[10px] text-outline">• Saved on {q.date}</span>
                          </div>
                          <h5 className="font-bold text-sm text-on-surface leading-snug">{q.planTitle}</h5>
                          <p className="text-[11px] text-on-surface-variant">Coverage: <span className="font-semibold">{q.coverage}</span></p>
                        </div>

                        <div className="flex items-center gap-4 self-end sm:self-center">
                          <div className="text-right">
                            <p className="text-lg font-black text-primary-container">S${q.premium.toFixed(2)}</p>
                            <p className="text-[9px] text-outline font-bold">
                              {q.premiumType === "monthly" ? "per month" : "total payment"}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => purchaseSavedQuote(q.id)}
                              className="bg-primary-container hover:bg-fwd-orange-deep text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all shadow-sm"
                            >
                              Buy Now
                            </button>
                            <button
                              onClick={() => deleteSavedQuote(q.id)}
                              className="border border-outline-variant text-outline hover:text-red-500 hover:border-red-200 p-2 rounded-lg cursor-pointer transition-colors"
                              title="Delete Quote"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {portalTab === "renew" && (
              <div className="max-w-xl mx-auto space-y-6">
                <h4 className="font-bold text-sm text-on-surface text-center">Policy Renewal in Minutes</h4>

                {renewResult ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 animate-in fade-in duration-300">
                    <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />
                    <h5 className="text-lg font-bold text-emerald-900">Renewal Completed Successfully!</h5>
                    
                    <div className="bg-white border border-emerald-100 rounded-xl p-4 text-left divide-y divide-slate-100 text-xs text-on-surface-variant max-w-sm mx-auto">
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">Policy Renewed:</span>
                        <span className="font-bold">{renewResult.policyNo}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">Plan:</span>
                        <span>{renewResult.type}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">Premium Paid:</span>
                        <span className="font-bold text-primary">S${renewResult.premiumPaid.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">New Expiry:</span>
                        <span className="font-semibold text-emerald-700">{renewResult.newExpiry}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="font-semibold">Receipt Number:</span>
                        <span>{renewResult.receiptNo}</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-emerald-700 leading-relaxed">
                      A confirmation SMS and receipt email have been sent to you. Your extended coverage parameters are now fully updated in the active policies panel.
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setRenewResult(null);
                          setRenewPolicyNumber("");
                          setPortalTab("policies");
                        }}
                        className="bg-primary-container text-white px-6 py-2 rounded-lg font-bold text-xs hover:bg-fwd-orange-deep cursor-pointer"
                      >
                        Back to Policy List
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRenewSubmit} className="space-y-4 bg-surface-container-low border border-outline-variant rounded-2xl p-6">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                        Select Maid / Car Policy to Renew
                      </label>
                      <select
                        value={renewPolicyNumber}
                        onChange={(e) => setRenewPolicyNumber(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container outline-none bg-white font-semibold"
                        required
                      >
                        <option value="">-- Choose policy to renew --</option>
                        {activePolicies.map(p => (
                          <option key={p.policyNo} value={p.policyNo}>
                            {p.policyNo} - {p.type} (${p.renewPremium} Premium)
                          </option>
                        ))}
                        <option value="POL-NEW-MAID">Other Maid Policy - (S$120.00 standard rate)</option>
                      </select>
                    </div>

                    <div className="bg-white rounded-xl border border-outline-variant p-4 space-y-2 text-xs">
                      <h5 className="font-bold text-on-surface">Payment Options:</h5>
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <CreditCard className="w-4 h-4 text-primary" />
                        <span>Direct Credit / Debit Card, PayNow, or Giro transfer accepted.</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={renewLoading}
                      className="w-full bg-primary-container hover:bg-fwd-orange-deep text-white py-3 rounded-lg font-bold text-xs shadow-md cursor-pointer transition-all disabled:opacity-50"
                    >
                      {renewLoading ? "Processing secure renewal..." : "Complete Instant Policy Renewal"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
