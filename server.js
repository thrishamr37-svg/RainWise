require("dotenv").config();

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "RainWise server is running!"
    });
});

app.post("/api/ask", async (req, res) => {

    const { question, language } = req.body;

    if (!question || !question.trim()) {
        return res.status(400).json({
            error: "Please enter a question."
        });
    }

    try {
        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const prompt = `
You are RainWise, an assistant for a rainwater harvesting
awareness and feasibility website.

Answer questions about rainwater harvesting clearly and accurately.
Give practical, beginner-friendly guidance.
Do not invent measurements or construction requirements.
Recommend professional site assessment when necessary.

Reply in ${language === "kn" ? "Kannada" : "English"}.

User's question: ${question}
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Unable to get an answer right now. Please try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(`RainWise server running at http://localhost:${PORT}`);
});