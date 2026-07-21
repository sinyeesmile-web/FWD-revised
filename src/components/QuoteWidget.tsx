import React, { useState } from "react";
import { ArrowRight, Calculator, Check, Shield, Info, ArrowLeft, Heart, Sparkles } from "lucide-react";
import { PlanType, QuoteRequest, QuoteResponse } from "../types";

interface QuoteWidgetProps {
  onSuccess: (quote: any) => void;
  setCurrentView: (view: string) => void;
}

export default function QuoteWidget({ onSuccess, setCurrentView }: QuoteWidgetProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("critical-illness");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);

  // Form inputs
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [smoker, setSmoker] = useState<"yes" | "no">("no");
  const [coverageAmount, setCoverageAmount] = useState<number>(200000);
  const [durationYears, setDurationYears] = useState<number>(10); // used as travel days if travel plan
  const [travelTier, setTravelTier] = useState<"basic" | "premium" | "elite">("premium");

  const [loading, setLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<QuoteResponse | null>(null);

  const plans = [
    { id: "critical-illness", title: "Critical Illness Insurance", limits: [50000, 300000], defaultCover: 150000, suffix: "coverage" },
    { id: "big-3", title: "Big 3 Critical Illness", limits: [50000, 250000], defaultCover: 100000, suffix: "coverage" },
    { id: "term-life", title: "Term Life Plus", limits: [100000, 1500000], defaultCover: 500000, suffix: "coverage" },
    { id: "travel", title: "Travel Insurance", limits: [3, 90], defaultCover: 7, suffix: "days duration" },
  ];

  const handlePlanSelect = (id: PlanType) => {
    setSelectedPlan(id);
    const plan = plans.find((p) => p.id === id);
    if (plan) {
      if (id === "travel") {
        setDurationYears(7);
      } else {
        setCoverageAmount(plan.defaultCover);
        setDurationYears(10);
      }
    }
  };

  const openQuoteModal = () => {
    setIsModalOpen(true);
    setStep(1);
    setQuoteResult(null);
  };

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: QuoteRequest = {
        planType: selectedPlan,
        age,
        gender,
        smoker,
        coverageAmount,
        durationYears,
        tier: selectedPlan === "travel" ? travelTier : undefined,
      };

      const res = await fetch("/api/quote/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setQuoteResult(data);
      setStep(3); // Go to results step
    } catch (err) {
      console.error("Calculation Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const saveToPortal = () => {
    if (!quoteResult) return;
    
    // Save quote to localStorage to access in the portal
    const savedQuotes = JSON.parse(localStorage.getItem("fwd_saved_quotes") || "[]");
    const activePlan = plans.find(p => p.id === selectedPlan);
    
    const newQuote = {
      id: "QT-" + Math.floor(100000 + Math.random() * 900000),
      planId: selectedPlan,
      planTitle: activePlan?.title || selectedPlan,
      coverage: selectedPlan === "travel" ? "Multi-Trip Cover" : `$${coverageAmount.toLocaleString()}`,
      premium: selectedPlan === "travel" ? quoteResult.premium : quoteResult.monthlyPremium,
      premiumType: selectedPlan === "travel" ? "total" : "monthly",
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem("fwd_saved_quotes", JSON.stringify([newQuote, ...savedQuotes]));
    setIsModalOpen(false);
    onSuccess(newQuote);
    setCurrentView("portal"); // Switch to customer portal so they can see their saved quotes!
  };

  const activePlanInfo = plans.find((p) => p.id === selectedPlan);

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-outline-variant">
      <h2 className="text-xl md:text-2xl font-bold text-on-surface mb-6 font-sans flex items-center gap-2">
        Trending plans
        <span className="bg-fwd-orange-tint text-primary-container text-[11px] font-extrabold px-2 py-0.5 rounded-full border border-primary-container/15">
          HOT
        </span>
      </h2>

      <div className="space-y-3">
        {plans.map((p) => (
          <button
            key={p.id}
            onClick={() => handlePlanSelect(p.id as PlanType)}
            className={`w-full flex items-center justify-between p-4 border rounded-xl transition-all duration-200 text-left cursor-pointer group ${
              selectedPlan === p.id
                ? "border-primary bg-fwd-orange-tint text-primary"
                : "border-outline-variant hover:border-primary hover:bg-fwd-orange-tint/40 text-on-surface"
            }`}
          >
            <span className="font-bold text-sm tracking-tight">{p.title}</span>
            <ArrowRight
              className={`w-4 h-4 text-primary group-hover:translate-x-1 transition-transform ${
                selectedPlan === p.id ? "translate-x-1" : ""
              }`}
            />
          </button>
        ))}
      </div>

      <button
        onClick={openQuoteModal}
        className="w-full mt-6 bg-primary-container hover:bg-fwd-orange-deep text-white py-4 rounded-xl font-bold hover:scale-[1.01] transition-all shadow-lg hover:shadow-primary-container/20 flex items-center justify-center gap-2 cursor-pointer text-sm"
      >
        <Calculator className="w-5 h-5" />
        Get a quote
      </button>

      {/* Quote Stepper Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-outline-variant overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-fwd-orange-tint px-6 py-4 border-b border-outline-variant flex justify-between items-center">
              <div>
                <span className="text-[10px] text-primary uppercase font-extrabold tracking-wider">
                  Interactive Calculator
                </span>
                <h3 className="text-base font-bold text-on-surface">
                  Quote: {activePlanInfo?.title}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-on-surface-variant hover:text-primary-container font-bold text-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Stepper Status Bar */}
            <div className="bg-surface-container-low px-6 py-2 flex items-center justify-between border-b border-outline-variant text-[11px] font-semibold text-on-surface-variant">
              <span className={step >= 1 ? "text-primary font-bold" : ""}>1. Parameters</span>
              <span className="text-outline-variant">➔</span>
              <span className={step >= 2 ? "text-primary font-bold" : ""}>2. Coverage Details</span>
              <span className="text-outline-variant">➔</span>
              <span className={step >= 3 ? "text-primary font-bold" : ""}>3. Premium Summary</span>
            </div>

            {/* Form */}
            <form onSubmit={handleCalculate} className="p-6 space-y-5">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                        Age
                      </label>
                      <input
                        type="number"
                        min="18"
                        max="75"
                        value={age}
                        onChange={(e) => setAge(parseInt(e.target.value) || 30)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                        Gender
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setGender("male")}
                          className={`py-2 text-xs font-bold border rounded-lg cursor-pointer ${
                            gender === "male"
                              ? "bg-primary-container text-white border-primary-container"
                              : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                          }`}
                        >
                          Male
                        </button>
                        <button
                          type="button"
                          onClick={() => setGender("female")}
                          className={`py-2 text-xs font-bold border rounded-lg cursor-pointer ${
                            gender === "female"
                              ? "bg-primary-container text-white border-primary-container"
                              : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                          }`}
                        >
                          Female
                        </button>
                      </div>
                    </div>
                  </div>

                  {selectedPlan !== "travel" && (
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                        Are you a smoker?
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSmoker("no")}
                          className={`py-2 text-xs font-bold border rounded-lg cursor-pointer ${
                            smoker === "no"
                              ? "border-primary bg-fwd-orange-tint text-primary"
                              : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                          }`}
                        >
                          No (Non-Smoker)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSmoker("yes")}
                          className={`py-2 text-xs font-bold border rounded-lg cursor-pointer ${
                            smoker === "yes"
                              ? "border-primary bg-fwd-orange-tint text-primary"
                              : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                          }`}
                        >
                          Yes (Smoker)
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant flex items-start gap-3">
                    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      We calculate customized rates based on demographic risk factors. All premium data is subject to standard terms.
                    </p>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="bg-primary-container hover:bg-fwd-orange-deep text-white px-6 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  {selectedPlan === "travel" ? (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                          Select Plan Category
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {(["basic", "premium", "elite"] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTravelTier(t)}
                              className={`py-2 text-xs font-bold border rounded-lg uppercase cursor-pointer ${
                                travelTier === t
                                  ? "bg-primary-container text-white border-primary-container"
                                  : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1.5">
                          <span>Trip Duration</span>
                          <span className="text-primary">{durationYears} days</span>
                        </div>
                        <input
                          type="range"
                          min="3"
                          max="90"
                          value={durationYears}
                          onChange={(e) => setDurationYears(parseInt(e.target.value))}
                          className="w-full accent-primary-container"
                        />
                        <div className="flex justify-between text-[10px] text-outline">
                          <span>3 days</span>
                          <span>90 days max</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1.5">
                          <span>Coverage Amount</span>
                          <span className="text-primary font-extrabold">
                            S${coverageAmount.toLocaleString()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={activePlanInfo?.limits[0] || 50000}
                          max={activePlanInfo?.limits[1] || 1000000}
                          step={25000}
                          value={coverageAmount}
                          onChange={(e) => setCoverageAmount(parseInt(e.target.value))}
                          className="w-full accent-primary-container"
                        />
                        <div className="flex justify-between text-[10px] text-outline">
                          <span>S${(activePlanInfo?.limits[0] || 50000).toLocaleString()}</span>
                          <span>S${(activePlanInfo?.limits[1] || 1000000).toLocaleString()} max</span>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1.5">
                          <span>Policy Period</span>
                          <span className="text-primary">{durationYears} years</span>
                        </div>
                        <input
                          type="range"
                          min="5"
                          max="40"
                          value={durationYears}
                          onChange={(e) => setDurationYears(parseInt(e.target.value))}
                          className="w-full accent-primary-container"
                        />
                        <div className="flex justify-between text-[10px] text-outline">
                          <span>5 years</span>
                          <span>40 years max</span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="border border-outline-variant text-on-surface-variant px-5 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer hover:bg-surface-container-low"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-primary-container hover:bg-fwd-orange-deep text-white px-8 py-2.5 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                    >
                      {loading ? "Calculating..." : "Calculate Premium"}
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && quoteResult && (
                <div className="space-y-4">
                  <div className="bg-fwd-orange-tint border border-primary-container/20 rounded-2xl p-6 text-center space-y-2">
                    <Sparkles className="w-8 h-8 text-primary-container mx-auto" />
                    <p className="text-xs text-on-surface-variant font-semibold">
                      Your Customized Premium Quote
                    </p>
                    
                    {selectedPlan === "travel" ? (
                      <div>
                        <h4 className="text-3xl font-black text-primary-container">
                          S${quoteResult.premium?.toFixed(2)}
                        </h4>
                        <p className="text-[11px] text-outline font-bold mt-1">One-time single-trip payment</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4 divide-x divide-outline-variant/30 pt-2">
                        <div>
                          <h4 className="text-2xl font-black text-primary-container">
                            S${quoteResult.monthlyPremium?.toFixed(2)}
                          </h4>
                          <p className="text-[10px] text-outline font-bold">per month</p>
                        </div>
                        <div>
                          <h4 className="text-2xl font-black text-on-surface">
                            S${quoteResult.annualPremium?.toFixed(2)}
                          </h4>
                          <p className="text-[10px] text-outline font-bold">per year (save 10%)</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing Factors Checklist */}
                  <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low space-y-2">
                    <h5 className="text-[11px] font-bold text-on-surface uppercase tracking-wider mb-2">
                      Factor Adjustments Applied:
                    </h5>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-on-surface-variant">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Age: {age} Years</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-on-surface-variant">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="capitalize">Gender: {gender}</span>
                      </div>
                      {selectedPlan !== "travel" && (
                        <div className="flex items-center gap-1.5 text-on-surface-variant col-span-2">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>Smoking Factor adjustment: {quoteResult.breakdown.smokerFactor}x</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="border border-outline-variant text-on-surface-variant px-5 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-surface-container-low sm:flex-1"
                    >
                      <ArrowLeft className="w-4 h-4" /> Recalculate
                    </button>
                    <button
                      type="button"
                      onClick={saveToPortal}
                      className="bg-primary-container hover:bg-fwd-orange-deep text-white px-5 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md sm:flex-1 animate-pulse"
                    >
                      <Heart className="w-4 h-4" /> Save & Access Portal
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
