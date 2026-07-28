import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Meezan Bank Portal API" });
  });

  // MeezanGPT Assistant AI endpoint
  app.post("/api/meezangpt", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        // Fallback Islamic Banking responses when API key is not present
        const fallbackReply = getFallbackResponse(message);
        return res.json({ reply: fallbackReply });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are MeezanGPT, the official virtual AI assistant for Meezan Bank - Pakistan's Premier Islamic Bank.
Your persona is warm, professional, respectful, and helpful. You greet users with 'Assalamu Alaikum'.
Provide accurate info about Meezan Bank services:
- Internet Banking: Login, Password Reset, OTP verification, Mobile App (Meezan Digital)
- Accounts: Asaan Digital Account, Senior Citizen Account, Women First Account, Current & Savings (Labbaik, Bachat, Premier)
- Islamic Banking: Riba-free Murabaha, Ijarah, Car Ijarah, Easy Home Financing, Takaful
- Branch Locator: Over 1000+ branches across 300+ cities in Pakistan
- Customer Support: 24/7 Helpline 111-331-331 or 111-331-332
Keep responses concise, polite, clear, and well-structured with bullet points where appropriate.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }] }
        ]
      });

      const reply = response.text || "Assalamu Alaikum! How can I assist you with Meezan Bank services today?";
      res.json({ reply });
    } catch (error: any) {
      console.error("MeezanGPT error:", error);
      const fallbackReply = getFallbackResponse(req.body.message || "");
      res.json({ reply: fallbackReply });
    }
  });

  // Helper for fallback responses
  function getFallbackResponse(msg: string): string {
    const q = (msg || "").toLowerCase();
    if (q.includes("login") || q.includes("internet banking") || q.includes("password")) {
      return "Assalamu Alaikum! To log in to Meezan Internet Banking, click the 'Internet Banking Login' button at the top right corner. You can use your User ID and Password. If you forgot your password, click 'Forgot Password' on the login screen to receive an OTP on your registered mobile number.";
    }
    if (q.includes("branch") || q.includes("atm") || q.includes("location") || q.includes("address")) {
      return "Assalamu Alaikum! Meezan Bank has over 1,000+ branches and 1,100+ ATMs across 300+ cities in Pakistan. You can use our 'Locate a Branch' feature at the bottom ribbon to find your nearest branch or ATM.";
    }
    if (q.includes("contact") || q.includes("helpline") || q.includes("number") || q.includes("phone")) {
      return "Assalamu Alaikum! You can contact our 24/7 Call Center anytime at 111-331-331 or 111-331-332 (International: +92-21-111-331-331). You can also email info@meezanbank.com.";
    }
    if (q.includes("account") || q.includes("open") || q.includes("asaan")) {
      return "Assalamu Alaikum! You can open a Meezan Digital Account right from your phone without visiting a branch. Options include Asaan Digital Account, Freelancer Account, and Remittance Account.";
    }
    return "Assalamu Alaikum! Welcome to Meezan Bank - The Premier Islamic Bank. How can I help you today with Internet Banking, Branch Locations, Accounts, or Loans/Financing?";
  }

  // Vite development middleware vs Static Production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Meezan Bank server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
