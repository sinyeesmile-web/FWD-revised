import React, { useState } from "react";
import { ArrowRight, Calculator, Check, Shield, Info, ArrowLeft, Heart, Sparkles, Plane, CreditCard, Lock, Smartphone } from "lucide-react";
import { PlanType, QuoteRequest, QuoteResponse } from "../types";

interface QuoteWidgetProps {
  onSuccess: (quote: any) => void;
  setCurrentView: (view: string) => void;
  selectedPlanId?: PlanType;
  onPlanSelect?: (planId: PlanType) => void;
  triggerModalCounter?: number;
}

export default function QuoteWidget({ onSuccess, setCurrentView, selectedPlanId, onPlanSelect, triggerModalCounter }: QuoteWidgetProps) {
  const [selectedPlanState, setSelectedPlanState] = useState<PlanType>("critical-illness");
  const selectedPlan = selectedPlanId !== undefined ? selectedPlanId : selectedPlanState;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);

  // Form inputs
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [smoker, setSmoker] = useState<"yes" | "no">("no");
  const [coverageAmount, setCoverageAmount] = useState<number>(200000);
  const [durationYears, setDurationYears] = useState<number>(10); // used as travel days if travel plan
  const [travelTier, setTravelTier] = useState<"basic" | "premium" | "elite">("premium");
  const [destinationCountry, setDestinationCountry] = useState<string>("Japan");

  const [loading, setLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<QuoteResponse | null>(null);

  // Checkout state inputs
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paynow">("card");
  const [cardNumber, setCardNumber] = useState<string>("");
  const [cardExpiry, setCardExpiry] = useState<string>("");
  const [cardCvv, setCardCvv] = useState<string>("");
  const [cardName, setCardName] = useState<string>("");
  const [checkoutLoading, setCheckoutLoading] = useState<boolean>(false);

  const plans = [
    { id: "critical-illness", title: "Critical Illness Insurance", limits: [50000, 300000], defaultCover: 150000, suffix: "coverage" },
    { id: "big-3", title: "Big 3 Critical Illness", limits: [50000, 250000], defaultCover: 100000, suffix: "coverage" },
    { id: "term-life", title: "Term Life Plus", limits: [100000, 1500000], defaultCover: 500000, suffix: "coverage" },
    { id: "travel", title: "Travel Insurance", limits: [3, 90], defaultCover: 7, suffix: "days duration" },
  ];

  // Keep inputs synchronized with props if controlled
  React.useEffect(() => {
    const activeId = selectedPlanId || selectedPlanState;
    const plan = plans.find((p) => p.id === activeId);
    if (plan) {
      if (activeId === "travel") {
        setDurationYears(7);
      } else {
        setCoverageAmount(plan.defaultCover);
        setDurationYears(10);
      }
    }
  }, [selectedPlanId]);

  React.useEffect(() => {
    if (triggerModalCounter !== undefined && triggerModalCounter > 0) {
      openQuoteModal();
    }
  }, [triggerModalCounter]);

  const handlePlanSelect = (id: PlanType) => {
    if (onPlanSelect) {
      onPlanSelect(id);
    } else {
      setSelectedPlanState(id);
    }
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
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setCardName("");
    setPaymentMethod("card");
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

      let data: QuoteResponse;
      try {
        const res = await fetch("/api/quote/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error("Server-side calculator not active");
        }
        data = await res.json();
      } catch (err) {
        console.warn("Using demo client-side calculation fallback:", err);
        // Fallback calculations for demo purposes
        let baseRate = 0.002;
        if (selectedPlan === "big-3") baseRate = 0.0015;
        if (selectedPlan === "term-life") baseRate = 0.0008;

        const ageFactor = 1 + (Math.max(18, age) - 18) * 0.03;
        const smokerFactor = smoker === "yes" ? 1.5 : 1.0;
        const genderFactor = gender === "female" ? 0.9 : 1.1;

        if (selectedPlan === "travel") {
          let destinationMultiplier = 1.0;
          if (destinationCountry === "United States" || destinationCountry === "Worldwide") {
            destinationMultiplier = 1.8;
          } else if (destinationCountry === "Europe (Schengen)" || destinationCountry === "Australia" || destinationCountry === "Japan") {
            destinationMultiplier = 1.4;
          } else if (destinationCountry === "South Korea" || destinationCountry === "Taiwan") {
            destinationMultiplier = 1.2;
          }
          const dayRate = travelTier === "elite" ? 8 : travelTier === "premium" ? 5 : 3;
          const calculatedPremium = dayRate * durationYears * ageFactor * destinationMultiplier;
          data = {
            success: true,
            premium: parseFloat(calculatedPremium.toFixed(2)),
            breakdown: {
              baseRate: dayRate,
              ageFactor,
              plan: "travel",
              destination: destinationCountry
            }
          };
        } else {
          const rawAnnual = coverageAmount * baseRate * ageFactor * smokerFactor * genderFactor;
          const annualPremium = parseFloat(rawAnnual.toFixed(2));
          const monthlyPremium = parseFloat((annualPremium / 12).toFixed(2));
          data = {
            success: true,
            annualPremium,
            monthlyPremium,
            breakdown: {
              baseRate,
              ageFactor,
              smokerFactor,
              genderFactor,
              plan: selectedPlan
            }
          };
        }
      }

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
      coverage: selectedPlan === "travel" 
        ? `${durationYears} days to ${destinationCountry}` 
        : `S$${coverageAmount.toLocaleString()}`,
      premium: selectedPlan === "travel" ? quoteResult.premium : quoteResult.monthlyPremium,
      premiumType: selectedPlan === "travel" ? "total" : "monthly",
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem("fwd_saved_quotes", JSON.stringify([newQuote, ...savedQuotes]));
    setIsModalOpen(false);
    onSuccess(newQuote);
    setCurrentView("portal"); // Switch to customer portal so they can see their saved quotes!
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLoading(true);
    
    setTimeout(() => {
      setCheckoutLoading(false);
      
      const activePlan = plans.find(p => p.id === selectedPlan);
      const policyNo = "POL-" + Math.floor(100000 + Math.random() * 900000);
      
      const newPolicy = {
        policyNo: policyNo,
        type: activePlan?.title || selectedPlan,
        status: "Active",
        renewPremium: selectedPlan === "travel" 
          ? (quoteResult?.premium || 50) 
          : (quoteResult?.annualPremium || 300),
        expiryDate: selectedPlan === "travel" 
          ? `${durationYears} days in ${destinationCountry}` 
          : `${new Date().getDate()} ${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear() + 1}`,
        sumAssured: selectedPlan === "travel" 
          ? "Single Trip Travel Cover" 
          : `S$${coverageAmount.toLocaleString()}`
      };

      const activePolicies = JSON.parse(localStorage.getItem("fwd_active_policies") || "[]");
      localStorage.setItem("fwd_active_policies", JSON.stringify([newPolicy, ...activePolicies]));
      
      setIsModalOpen(false);
      onSuccess({ id: policyNo, isCheckout: true }); 
      setCurrentView("portal"); 
    }, 1500);
  };

  const activePlanInfo = plans.find((p) => p.id === selectedPlan);

  const planDetails = {
    "critical-illness": {
      category: "Life & Health",
      title: "Critical Illness Insurance",
      description: "Covers late-stage severe illnesses with full lump-sum payouts.",
      coverageLabel: "Default Coverage: S$150,000",
      features: [
        "100% payout for covered illnesses",
        "No medical screening required",
        "Add-on premium waiver options"
      ],
      icon: Heart
    },
    "big-3": {
      category: "Life & Health",
      title: "Big 3 Critical Illness",
      description: "High-value coverage for Cancer, Heart Attack, and Stroke.",
      coverageLabel: "Default Coverage: S$100,000",
      features: [
        "Focus on the top 3 critical conditions",
        "Highly affordable monthly premiums",
        "Instant approval questionnaire"
      ],
      icon: Shield
    },
    "term-life": {
      category: "Life & Health",
      title: "Term Life Plus",
      description: "Ensure your loved ones are protected with high death coverage.",
      coverageLabel: "Default Coverage: S$500,000",
      features: [
        "High payout up to S$1.5 million",
        "Flexible term periods",
        "Includes Terminal Illness coverage"
      ],
      icon: Sparkles
    },
    "travel": {
      category: "Travel Cover",
      title: "Travel Cover Insurance",
      description: "World-class protection covering flight delays and medical emergencies.",
      coverageLabel: "Default Duration: 7 days",
      features: [
        "Unlimited emergency medical evacuation",
        "Baggage delay & trip cancellation cover",
        "Includes active sports & hiking"
      ],
      icon: Plane
    }
  };

  const details = planDetails[selectedPlan as keyof typeof planDetails] || planDetails["critical-illness"];
  const PlanIcon = details.icon;

  return (
    <>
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
            <div className="bg-surface-container-low px-6 py-2 flex items-center justify-between border-b border-outline-variant text-[10px] sm:text-[11px] font-semibold text-on-surface-variant gap-0.5">
              <span className={step >= 1 ? "text-primary font-bold" : ""}>1. Inputs</span>
              <span className="text-outline-variant text-[8px] sm:text-[9px]">➔</span>
              <span className={step >= 2 ? "text-primary font-bold" : ""}>2. Coverage</span>
              <span className="text-outline-variant text-[8px] sm:text-[9px]">➔</span>
              <span className={step >= 3 ? "text-primary font-bold" : ""}>3. Summary</span>
              <span className="text-outline-variant text-[8px] sm:text-[9px]">➔</span>
              <span className={step >= 4 ? "text-primary font-bold" : ""}>4. Checkout</span>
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
                          Country Destination
                        </label>
                        <select
                          value={destinationCountry}
                          onChange={(e) => setDestinationCountry(e.target.value)}
                          className="w-full border border-outline-variant rounded-lg px-3 py-2.5 text-xs font-medium focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none bg-white cursor-pointer"
                        >
                          <option value="Malaysia">Malaysia</option>
                          <option value="Thailand">Thailand</option>
                          <option value="Indonesia">Indonesia (Bali)</option>
                          <option value="Japan">Japan</option>
                          <option value="South Korea">South Korea</option>
                          <option value="Australia">Australia</option>
                          <option value="Taiwan">Taiwan</option>
                          <option value="Vietnam">Vietnam</option>
                          <option value="United States">United States</option>
                          <option value="Europe (Schengen)">Europe (Schengen Area)</option>
                          <option value="Worldwide">Worldwide (Other)</option>
                        </select>
                      </div>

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
                          <span>Length of Stay</span>
                          <span className="text-primary font-extrabold">{durationYears} days</span>
                        </div>
                        <div className="flex gap-4 items-center">
                          <input
                            type="range"
                            min="3"
                            max="90"
                            value={durationYears}
                            onChange={(e) => setDurationYears(parseInt(e.target.value))}
                            className="flex-1 accent-primary-container cursor-pointer"
                          />
                          <input
                            type="number"
                            min="3"
                            max="90"
                            value={durationYears}
                            onChange={(e) => setDurationYears(Math.min(90, Math.max(3, parseInt(e.target.value) || 3)))}
                            className="w-16 border border-outline-variant rounded-lg px-2 py-1.5 text-xs text-center focus:border-primary-container outline-none font-extrabold text-primary"
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-outline mt-1">
                          <span>3 days min</span>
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
                      {selectedPlan === "travel" && (
                        <>
                          <div className="flex items-center gap-1.5 text-on-surface-variant">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Destination: {destinationCountry}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-on-surface-variant">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Stay Duration: {durationYears} days</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="w-full bg-primary hover:bg-fwd-orange-deep text-white py-3 px-5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-primary/20 hover:scale-[1.01] transition-all"
                    >
                      <CreditCard className="w-4.5 h-4.5 animate-bounce" />
                      Buy Now
                    </button>
                    
                    <button
                      type="button"
                      onClick={saveToPortal}
                      className="w-full border-2 border-primary hover:bg-fwd-orange-tint/20 text-primary py-2.5 px-5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    >
                      <Heart className="w-4 h-4" />
                      Save & Access Portal
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full text-on-surface-variant hover:text-primary hover:underline py-1 rounded-lg font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Recalculate parameters
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && quoteResult && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant text-xs space-y-2">
                    <div className="flex justify-between font-bold text-on-surface">
                      <span>Plan Selected:</span>
                      <span className="text-primary">{activePlanInfo?.title}</span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Coverage Level:</span>
                      <span>
                        {selectedPlan === "travel" ? "Multi-Trip Cover" : `S$${coverageAmount.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Age & Gender:</span>
                      <span>{age} years ({gender})</span>
                    </div>
                    {selectedPlan === "travel" && (
                      <>
                        <div className="flex justify-between text-on-surface-variant">
                          <span>Destination:</span>
                          <span className="font-semibold text-on-surface">{destinationCountry}</span>
                        </div>
                        <div className="flex justify-between text-on-surface-variant">
                          <span>Length of Stay:</span>
                          <span className="font-semibold text-on-surface">{durationYears} days</span>
                        </div>
                      </>
                    )}
                    <div className="border-t border-outline-variant/30 pt-2 flex justify-between font-extrabold text-sm text-on-surface">
                      <span>Total Amount Due:</span>
                      <span className="text-primary text-base">
                        S$
                        {selectedPlan === "travel" 
                          ? quoteResult.premium?.toFixed(2) 
                          : quoteResult.monthlyPremium?.toFixed(2)}
                        <span className="text-[10px] text-outline font-normal">
                          {selectedPlan === "travel" ? " once" : "/mo"}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1.5">
                      Payment Method
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`py-2 px-3 text-xs font-bold border rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                          paymentMethod === "card"
                            ? "border-primary bg-fwd-orange-tint text-primary"
                            : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        Credit / Debit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("paynow")}
                        className={`py-2 px-3 text-xs font-bold border rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                          paymentMethod === "paynow"
                            ? "border-primary bg-fwd-orange-tint text-primary"
                            : "border-outline-variant hover:bg-surface-container-low text-on-surface-variant"
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        PayNow QR
                      </button>
                    </div>
                  </div>

                  {paymentMethod === "card" ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Sin Yee"
                          className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                          Card Number
                        </label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => {
                            // Simple format spacing
                            const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                            const matches = v.match(/\d{4,16}/g);
                            const match = matches && matches[0] || '';
                            const parts = [];
                            for (let i = 0, len = match.length; i < len; i += 4) {
                              parts.push(match.substring(i, i + 4));
                            }
                            if (parts.length > 0) {
                              setCardNumber(parts.join(' '));
                            } else {
                              setCardNumber(v);
                            }
                          }}
                          placeholder="4512 3456 7890 1234"
                          maxLength={19}
                          className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            required
                            value={cardExpiry}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, "");
                              if (val.length <= 2) {
                                setCardExpiry(val);
                              } else {
                                setCardExpiry(`${val.slice(0, 2)}/${val.slice(2, 4)}`);
                              }
                            }}
                            placeholder="12/28"
                            maxLength={5}
                            className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none text-center"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                            Security Code (CVV)
                          </label>
                          <input
                            type="password"
                            required
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                            placeholder="•••"
                            maxLength={3}
                            className="w-full border border-outline-variant rounded-lg px-3 py-2 text-xs focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none text-center"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant flex flex-col items-center justify-center space-y-3 py-6">
                      <div className="w-32 h-32 bg-white p-2 rounded-xl border border-outline-variant/60 flex items-center justify-center relative shadow-sm">
                        {/* Generates a stylized look for PayNow QR code */}
                        <div className="absolute inset-2 border-2 border-primary/20 flex flex-col items-center justify-center p-2 rounded">
                          <div className="w-full h-1 bg-primary/40 animate-bounce mb-2" />
                          <div className="grid grid-cols-5 gap-1 w-full opacity-60">
                            {Array.from({ length: 25 }).map((_, i) => (
                              <div key={i} className={`h-2 rounded-[1px] ${(i % 3 === 0 || i % 4 === 1) ? "bg-primary" : "bg-neutral-200"}`} />
                            ))}
                          </div>
                        </div>
                        <span className="absolute bottom-1 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                          PayNow
                        </span>
                      </div>
                      <p className="text-[10px] text-on-surface-variant text-center max-w-xs">
                        Scan the QR code with any mobile banking app (DBS, OCBC, UOB) to authorize instant checkout.
                      </p>
                    </div>
                  )}

                  <div className="bg-neutral-50 p-3 rounded-lg border border-outline-variant/40 flex items-center justify-center gap-1.5 text-outline text-[10px]">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Secure 256-Bit SSL Encrypted checkout</span>
                  </div>

                  <div className="pt-2 flex justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="border border-outline-variant text-on-surface-variant px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer hover:bg-surface-container-low"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={handleCheckoutSubmit}
                      disabled={checkoutLoading || (paymentMethod === "card" && (!cardName || cardNumber.length < 15 || cardExpiry.length < 5 || cardCvv.length < 3))}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      {checkoutLoading ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          {paymentMethod === "card" ? "Pay Now & Activate" : "I've Paid with PayNow"}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
