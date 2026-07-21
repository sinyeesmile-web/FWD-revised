import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// AI Chatbot endpoint for FWD Assistant "Faith"
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const systemInstruction = `You are "Faith", the friendly, knowledgeable, and professional virtual assistant for FWD Insurance Singapore.
Your goal is to assist users with their queries about FWD's insurance policies, claims, renewals, and general support.
Provide clear, concise, and reassuring answers. Keep your tone cheerful, warm, and highly professional.

Key facts about FWD Singapore to keep in mind:
1. Contact Details: Customer Service hotline is 6820 8888.
2. Top Plans:
   - Critical Illness Insurance: Comprehensive financial protection upon diagnosis of key critical illnesses.
   - Big 3 Critical Illness: Focuses on the top 3 health threats (Cancer, Heart Attack, Stroke) with full payout.
   - Term Life Plus: High coverage up to S$1.5 million with simple online application.
   - Travel Insurance: Offers essential medical coverage, trip cancellations, and luggage loss/delay benefits.
3. Claims Process:
   - Step 1: Download the FWD SG App.
   - Step 2: Submit claims digitally within minutes by snapping photos of medical bills or accident reports.
   - Step 3: Get support from dedicated assessors who guide you throughout.
4. Renewals: Expiring policies (Maid, Home, Car/Motor) can be renewed within minutes through the customer portal.
5. Location: We are based in Singapore, serving Singapore residents.

If asked about something outside insurance or FWD, politely guide them back to how you can assist with FWD insurance services. Let's make sure our responses are perfectly styled in markdown format. Do not use overly wordy text.`;

    const contents = [];
    
    // Add history if present
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.text }],
        });
      }
    }
    
    // Add the current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'm sorry, I'm having trouble understanding right now. Please call us at 6820 8888 or try again later!";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Failed to communicate with AI Assistant. Please try again later.",
      details: error.message || String(error),
    });
  }
});

// Interactive Quote Calculator API
app.post("/api/quote/calculate", (req, res) => {
  const { planType, age, gender, smoker, coverageAmount, durationYears, tier } = req.body;

  // Simple premium calculation logic to make the app interactive and real
  let basePremiumRate = 0.05; // Base premium rate per S$1,000 coverage
  
  if (planType === "travel") {
    // Travel insurance uses a flat calculation per tier
    const days = parseInt(durationYears) || 7;
    let rate = 5; // S$5 per day
    if (tier === "premium") rate = 8;
    if (tier === "elite") rate = 12;
    
    const premium = days * rate;
    return res.json({
      success: true,
      premium: parseFloat(premium.toFixed(2)),
      breakdown: {
        baseRate: rate,
        days,
        plan: "Travel Insurance (" + (tier ? tier.toUpperCase() : "Basic") + ")"
      }
    });
  }

  // Adjust for plans like Term Life or Critical Illness
  if (planType === "term-life") basePremiumRate = 0.02;
  if (planType === "critical-illness") basePremiumRate = 0.04;
  if (planType === "big-3") basePremiumRate = 0.035;

  // Add age factor
  const parsedAge = parseInt(age) || 30;
  const ageFactor = 1 + (Math.max(0, parsedAge - 20) * 0.04);

  // Smoker penalty
  const smokerFactor = smoker === "yes" ? 1.5 : 1.0;

  // Gender adjustment
  const genderFactor = gender === "female" ? 0.9 : 1.0;

  const coverage = parseFloat(coverageAmount) || 100000;
  
  // Annual Premium calculation
  const annualPremium = (coverage / 1000) * basePremiumRate * ageFactor * smokerFactor * genderFactor;
  const monthlyPremium = annualPremium / 12;

  res.json({
    success: true,
    annualPremium: parseFloat(annualPremium.toFixed(2)),
    monthlyPremium: parseFloat(monthlyPremium.toFixed(2)),
    breakdown: {
      ageFactor: parseFloat(ageFactor.toFixed(2)),
      smokerFactor,
      genderFactor,
      basePremiumRate
    }
  });
});

// Submit Claim API
app.post("/api/claims/submit", (req, res) => {
  const { policyNumber, claimantName, claimType, claimAmount, description, dateOfEvent } = req.body;
  
  if (!policyNumber || !claimantName || !claimType) {
    return res.status(400).json({ error: "Missing required claim fields" });
  }

  // Generate a mock claim ID
  const claimId = "CLM-" + Math.floor(100000 + Math.random() * 900000);
  
  res.json({
    success: true,
    claimId,
    status: "Pending Review",
    message: "Claim submitted successfully. Our assessors will be in touch within 2-3 working days.",
    submittedAt: new Date().toISOString()
  });
});

// Vite Middleware & Static Serving Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
