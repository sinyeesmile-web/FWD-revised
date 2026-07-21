import React, { useState, useEffect } from "react";
import { Upload, CheckCircle, Clock, AlertTriangle, Search, Landmark, FileText, ArrowRight, ShieldCheck, Phone, ShieldAlert } from "lucide-react";
import { ClaimRequest, ClaimResponse } from "../types";

export default function ClaimsPortal() {
  const [activeTab, setActiveTab] = useState<"submit" | "track">("submit");
  
  // Submit Form State
  const [policyNumber, setPolicyNumber] = useState("");
  const [claimantName, setClaimantName] = useState("");
  const [claimType, setClaimType] = useState("medical");
  const [claimAmount, setClaimAmount] = useState("");
  const [description, setDescription] = useState("");
  const [dateOfEvent, setDateOfEvent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [submitResult, setSubmitResult] = useState<ClaimResponse | null>(null);
  
  // Track Claims State
  const [trackPolicy, setTrackPolicy] = useState("");
  const [historicClaims, setHistoricClaims] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Load claims from local storage on mount
  useEffect(() => {
    const claims = JSON.parse(localStorage.getItem("fwd_submitted_claims") || "[]");
    // Seed some initial data if empty to look alive
    if (claims.length === 0) {
      const initialClaims = [
        {
          claimId: "CLM-834920",
          policyNumber: "POL-773821",
          claimantName: "Sin Yee",
          claimType: "medical",
          claimAmount: 185.50,
          status: "Approved & Paid",
          submittedAt: "2026-07-10T10:30:00.000Z",
          step: 4
        },
        {
          claimId: "CLM-194012",
          policyNumber: "POL-112394",
          claimantName: "Sin Yee",
          claimType: "travel",
          claimAmount: 420.00,
          status: "Under Review",
          submittedAt: "2026-07-19T14:15:00.000Z",
          step: 2
        }
      ];
      localStorage.setItem("fwd_submitted_claims", JSON.stringify(initialClaims));
      setHistoricClaims(initialClaims);
    } else {
      setHistoricClaims(claims);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      // Simulate file preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: ClaimRequest = {
        policyNumber,
        claimantName,
        claimType,
        claimAmount: parseFloat(claimAmount) || 0,
        description,
        dateOfEvent,
      };

      const res = await fetch("/api/claims/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      
      if (data.success) {
        setSubmitResult(data);
        
        // Add to historic claims list in localStorage
        const newClaim = {
          claimId: data.claimId,
          policyNumber,
          claimantName,
          claimType,
          claimAmount: parseFloat(claimAmount) || 0,
          status: "Under Review",
          submittedAt: data.submittedAt,
          step: 1
        };

        const updatedClaims = [newClaim, ...historicClaims];
        localStorage.setItem("fwd_submitted_claims", JSON.stringify(updatedClaims));
        setHistoricClaims(updatedClaims);

        // Reset form
        setPolicyNumber("");
        setClaimantName("");
        setClaimAmount("");
        setDescription("");
        setDateOfEvent("");
        setSelectedFile(null);
        setFilePreview(null);
      }
    } catch (err) {
      console.error("Claim Submission Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    if (status === "Approved & Paid") return "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (status === "Under Review") return "bg-amber-100 text-amber-800 border-amber-200";
    return "bg-slate-100 text-slate-800 border-slate-200";
  };

  const filteredClaims = historicClaims.filter(
    (c) =>
      c.claimId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.policyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.claimType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-[1280px] mx-auto space-y-10 animate-in fade-in duration-300 text-left">
      {/* Claims Center Header */}
      <div className="text-center space-y-3">
        <span className="bg-primary-container/10 text-primary-container text-[11.5px] font-extrabold tracking-wider uppercase px-3.5 py-1 rounded-full border border-primary-container/10 inline-block">
          Claims Center
        </span>
        <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">
          Submit & Track Your Claims
        </h2>
        <p className="text-xs md:text-sm text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Need to submit or check on a claim? We keep things remarkably simple when the going gets tough. FWD Singapore supports fast digital claims processing for all coverage categories with step-by-step assistance.
        </p>
      </div>

      {/* Overview Cards (Checklist, Speed & Hotlines) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white border border-outline-variant rounded-2xl shadow-sm space-y-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-on-surface">Claims Checklist & Speed</h4>
          </div>
          <ul className="text-xs text-on-surface-variant space-y-2.5 leading-relaxed text-left">
            <li>• <strong className="text-on-surface">Snap & upload</strong>: Upload clear photos of medical invoices, receipts, or accident reports.</li>
            <li>• <strong className="text-on-surface">PayNow cashout</strong>: Approved claims are credited directly to your bank account via PayNow.</li>
            <li>• <strong className="text-on-surface">Live tracking</strong>: Check the active status of your claim anytime in the tracker tab below.</li>
          </ul>
        </div>

        <div className="p-6 bg-white border border-outline-variant rounded-2xl shadow-sm space-y-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-red-500" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-on-surface">24/7 Emergency Hotline Assistance</h4>
          </div>
          <ul className="text-xs text-on-surface-variant space-y-2.5 leading-relaxed text-left">
            <li>• <strong className="text-on-surface">Accident Support</strong>: Emergency towing call hotline at <span className="font-semibold text-primary">+65 6820 8888</span>.</li>
            <li>• <strong className="text-on-surface">Overseas Medical Emergency</strong>: Hotline at <span className="font-semibold text-primary">+65 6535 1811</span> (24 Hours).</li>
            <li>• <strong className="text-on-surface">Faith AI Help</strong>: Need help? Click the chat drawer at the bottom right to talk to Faith.</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant shadow-xl overflow-hidden max-w-[1280px] mx-auto">
        {/* Portal Header tabs */}
      <div className="border-b border-outline-variant flex bg-surface-container-low">
        <button
          onClick={() => {
            setActiveTab("submit");
            setSubmitResult(null);
          }}
          className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            activeTab === "submit"
              ? "border-primary-container text-primary-container bg-white"
              : "border-transparent text-on-surface-variant hover:text-primary-container"
          }`}
        >
          Submit a Digital Claim
        </button>
        <button
          onClick={() => setActiveTab("track")}
          className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-colors cursor-pointer ${
            activeTab === "track"
              ? "border-primary-container text-primary-container bg-white"
              : "border-transparent text-on-surface-variant hover:text-primary-container"
          }`}
        >
          Track Claim Status ({historicClaims.length})
        </button>
      </div>

      <div className="p-6 md:p-10">
        {activeTab === "submit" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form Column */}
            <div className="lg:col-span-2 space-y-6">
              {submitResult ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 animate-in fade-in duration-300">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />
                  <h3 className="text-xl font-bold text-emerald-900">Claim Submitted Successfully!</h3>
                  <div className="max-w-md mx-auto bg-white border border-emerald-100 rounded-xl p-4 text-left divide-y divide-slate-100 text-xs text-on-surface-variant">
                    <div className="flex justify-between py-2">
                      <span className="font-semibold">Claim ID:</span>
                      <span className="font-bold text-primary">{submitResult.claimId}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="font-semibold">Current Status:</span>
                      <span className="text-amber-600 font-bold">{submitResult.status}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="font-semibold">Hotline Support:</span>
                      <span>6820 8888 (Hotline 2)</span>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    {submitResult.message} You can monitor this claim in the "Track Claim Status" tab.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitResult(null)}
                      className="bg-primary-container text-white px-6 py-2 rounded-lg font-bold text-xs hover:bg-fwd-orange-deep cursor-pointer"
                    >
                      File Another Claim
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitClaim} className="space-y-5">
                  <h3 className="text-lg font-bold text-on-surface">File Your Insurance Claim</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">
                        Policy Number
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. POL-123456"
                        value={policyNumber}
                        onChange={(e) => setPolicyNumber(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">
                        Claimant Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Sin Yee"
                        value={claimantName}
                        onChange={(e) => setClaimantName(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">
                        Claim Type
                      </label>
                      <select
                        value={claimType}
                        onChange={(e) => setClaimType(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none bg-white"
                      >
                        <option value="medical">Medical / Critical Illness Claim</option>
                        <option value="travel">Travel Inconvenience / Medical Claim</option>
                        <option value="motor">Motor Accident Claim</option>
                        <option value="maid">Maid / Home Care Claim</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">
                        Claim Amount (S$)
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 250.00"
                        value={claimAmount}
                        onChange={(e) => setClaimAmount(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">
                        Date of Incident / Treatment
                      </label>
                      <input
                        type="date"
                        value={dateOfEvent}
                        onChange={(e) => setDateOfEvent(e.target.value)}
                        className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">
                      Brief Description of Event
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Explain what happened (e.g. treatment received, luggage delayed details...)"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:border-primary-container outline-none"
                      required
                    />
                  </div>

                  {/* Drag and Drop File Upload Container */}
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">
                      Upload Medical Receipt or Accident Report
                    </label>
                    <div className="mt-1 border-2 border-dashed border-outline-variant rounded-xl p-6 text-center hover:bg-surface-container-low transition-colors relative cursor-pointer group">
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="space-y-2">
                        <Upload className="w-8 h-8 text-outline group-hover:text-primary transition-colors mx-auto" />
                        <div className="text-xs font-semibold text-on-surface-variant">
                          <span className="text-primary hover:underline">Click to upload</span> or drag and drop files here
                        </div>
                        <p className="text-[10px] text-outline">PNG, JPG, or PDF up to 10MB</p>
                      </div>
                    </div>

                    {filePreview && (
                      <div className="mt-3 p-3 border border-outline-variant bg-surface-container-low rounded-xl flex items-center justify-between gap-3 animate-in fade-in duration-300">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <img
                            src={filePreview}
                            alt="Receipt Preview"
                            className="w-12 h-12 rounded object-cover border border-outline-variant"
                          />
                          <div className="text-left overflow-hidden">
                            <p className="text-xs font-bold text-on-surface truncate">
                              {selectedFile ? selectedFile.name : "uploaded_receipt.jpg"}
                            </p>
                            <p className="text-[10px] text-outline">Ready for submit</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null);
                            setFilePreview(null);
                          }}
                          className="text-xs text-red-500 font-bold hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto bg-primary-container hover:bg-fwd-orange-deep text-white px-10 py-3 rounded-lg font-bold text-xs shadow-md transition-all cursor-pointer disabled:opacity-50"
                    >
                      {loading ? "Submitting..." : "Submit Claim Instantly"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Help/Instruction Column */}
            <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 self-start space-y-6">
              <h4 className="font-bold text-sm text-on-surface">Claims Made Easy Guidelines</h4>
              
              <div className="space-y-4 text-xs text-on-surface-variant">
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary-container text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h5 className="font-bold text-on-surface mb-0.5">Prepare Supporting Documents</h5>
                    <p className="leading-relaxed">Keep invoice receipts, medical certs, and police accident reports handy to upload.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary-container text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h5 className="font-bold text-on-surface mb-0.5">Check Limit Allowances</h5>
                    <p className="leading-relaxed">Check your policy limits in the portal to ensure correct co-payment amounts.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary-container text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h5 className="font-bold text-on-surface mb-0.5">Hotline Immediate Report</h5>
                    <p className="leading-relaxed">For urgent overseas emergency medical evacuations, call FWD 24/7 hotline 6820 8888 immediately.</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-outline-variant pt-6 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-primary" />
                <span className="text-[10px] text-outline font-semibold">
                  Direct Bank transfer payout standard.
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <h3 className="text-lg font-bold text-on-surface shrink-0">Your Submitted Claims Tracker</h3>
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                <input
                  type="text"
                  placeholder="Search Claim ID or Policy"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-outline-variant rounded-lg text-xs focus:border-primary-container outline-none"
                />
              </div>
            </div>

            {filteredClaims.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-outline-variant rounded-xl bg-surface-container-low text-on-surface-variant text-xs space-y-2">
                <FileText className="w-12 h-12 text-outline mx-auto" />
                <p className="font-semibold">No claims matched your query.</p>
                <p className="text-outline">File a new claim under the "Submit a Digital Claim" tab.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredClaims.map((claim) => (
                  <div
                    key={claim.claimId}
                    className="border border-outline-variant rounded-xl p-5 hover:shadow-md transition-shadow bg-white space-y-4"
                  >
                    {/* Claim Title Line */}
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm text-primary">{claim.claimId}</span>
                          <span className="text-[10px] bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded uppercase">
                            {claim.claimType}
                          </span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">
                          Policy: <span className="font-semibold">{claim.policyNumber}</span> • Claimant:{" "}
                          <span className="font-semibold">{claim.claimantName}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-black text-on-surface">S${claim.claimAmount.toFixed(2)}</span>
                        <p className="text-[10px] text-outline">
                          Filed on: {new Date(claim.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Stepper Status Visual */}
                    <div className="pt-2">
                      <div className="grid grid-cols-4 gap-2">
                        {/* Step 1 */}
                        <div className="space-y-1">
                          <div className={`h-1.5 rounded-full ${claim.step >= 1 ? "bg-emerald-500" : "bg-slate-200"}`} />
                          <p className="text-[9px] font-bold text-on-surface-variant text-center">Submitted</p>
                        </div>
                        {/* Step 2 */}
                        <div className="space-y-1">
                          <div className={`h-1.5 rounded-full ${claim.step >= 2 ? "bg-emerald-500" : "bg-slate-200"}`} />
                          <p className="text-[9px] font-bold text-on-surface-variant text-center">Verification</p>
                        </div>
                        {/* Step 3 */}
                        <div className="space-y-1">
                          <div className={`h-1.5 rounded-full ${claim.step >= 3 ? "bg-emerald-500" : "bg-slate-200"}`} />
                          <p className="text-[9px] font-bold text-on-surface-variant text-center">Assessor</p>
                        </div>
                        {/* Step 4 */}
                        <div className="space-y-1">
                          <div className={`h-1.5 rounded-full ${claim.step >= 4 ? "bg-emerald-500" : "bg-slate-200"}`} />
                          <p className="text-[9px] font-bold text-on-surface-variant text-center">Disbursement</p>
                        </div>
                      </div>
                    </div>

                    {/* Status Badge & Alert */}
                    <div className="flex justify-between items-center border-t border-outline-variant/30 pt-3">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${getStatusColor(claim.status)}`}>
                        {claim.status}
                      </span>
                      {claim.step < 4 ? (
                        <span className="text-[10px] text-primary flex items-center gap-1 font-semibold">
                          <Clock className="w-3.5 h-3.5 animate-spin" /> Processing standard: 2 days remaining
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-600 flex items-center gap-1 font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" /> Payout processed to DBS/POSB account
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
  );
}
