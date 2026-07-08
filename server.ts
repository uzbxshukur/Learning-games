import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is missing.");
}

// Ensure Gemini client accessor
function getAIClient(): GoogleGenAI {
  if (!ai) {
    throw new Error("Gemini API key is not configured. Please add GEMINI_API_KEY in the Secrets panel.");
  }
  return ai;
}

// API Routes

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiConfigured: !!apiKey });
});

// Endpoint 1: Explain mistake dynamically using Gemini
app.post("/api/gemini/explain", async (req, res) => {
  try {
    const { gameId, question, correctAnswer, userAnswer } = req.body;
    const client = getAIClient();

    const prompt = `
      The user made a mistake in an English learning mini-game.
      Game Type: ${gameId}
      Question/Challenge: "${question}"
      Correct Answer: "${correctAnswer}"
      User's Incorrect Answer: "${userAnswer || "(blank)"}"

      Please provide an educational explanation for this mistake.
      Format the response exactly matching the specified JSON schema:
      - "rule": A simple, clear grammar/spelling explanation of why the correct answer is correct. Keep it friendly and concise.
      - "memoryTrick": A clever, memorable tip or memory trick to never make this mistake again.
      - "example": Another correct example sentence demonstrating this rule.
      - "encouragement": A positive, warm word of encouragement.
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rule: { type: Type.STRING, description: "A simple educational rule explanation." },
            memoryTrick: { type: Type.STRING, description: "A memory helper trick." },
            example: { type: Type.STRING, description: "An example sentence using this concept." },
            encouragement: { type: Type.STRING, description: "A word of encouragement." },
          },
          required: ["rule", "memoryTrick", "example", "encouragement"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Explain Error:", error);
    res.status(500).json({
      error: "Could not generate AI explanation.",
      details: error.message,
      // Fallback response so app never crashes
      rule: "The correct answer is indeed " + (req.body.correctAnswer || "different") + ".",
      memoryTrick: "Practice makes perfect! Write this down 3 times to lock it in.",
      example: "Take your time on the next question.",
      encouragement: "Keep trying! Mistakes are proof that you are trying and learning! 💪",
    });
  }
});

// Endpoint 2: Check Word Storm inputs (Topic Vocabulary)
app.post("/api/gemini/check-storm", async (req, res) => {
  try {
    const { topic, words } = req.body;
    const client = getAIClient();

    const wordsList = Array.isArray(words) ? words : [];
    const prompt = `
      The user is playing a topic-vocabulary spelling storm game.
      Topic: "${topic}"
      Words typed by user: ${JSON.stringify(wordsList)}

      Evaluate each word.
      1. Determine if the word is real and genuinely related to the topic: "${topic}".
      2. If it is related and spelled correctly (or minor tolerable typo), add it to "goodWords".
      3. If it is NOT related, misspelled, or not a real English word, add it to "wrongWords" with a friendly 1-sentence explanation of why it doesn't fit or what is wrong.
      4. Suggest at least 10 excellent, interesting, or essential words (both common and advanced) related to "${topic}" that the user DID NOT type. Place these in "missedOpportunities".

      Format the response exactly matching the specified JSON schema.
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            goodWords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of correct, topic-related words.",
            },
            wrongWords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  explanation: { type: Type.STRING, description: "Why this word doesn't fit the topic." },
                },
                required: ["word", "explanation"],
              },
              description: "List of incorrect or unrelated words with explanations.",
            },
            missedOpportunities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "10+ suggestions of words they missed.",
            },
          },
          required: ["goodWords", "wrongWords", "missedOpportunities"],
        },
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Word Storm Error:", error);
    // Dynamic local fallback based on simple dictionary filtering or default Nature list if Gemini is offline
    const wordsList: string[] = req.body.words || [];
    res.status(500).json({
      error: "Could not evaluate words via AI.",
      details: error.message,
      goodWords: wordsList.filter(w => w.trim().length > 1), // Accept everything as good in fallback mode
      wrongWords: [],
      missedOpportunities: ["forest", "mountain", "river", "ecosystem", "wildlife", "canopy", "glacier", "freshwater", "climate", "atmosphere", "meadow", "valleys"],
    });
  }
});

// Endpoint 3: Generate practice question on the fly (for Try Again)
app.post("/api/gemini/generate-practice", async (req, res) => {
  try {
    const { gameId, failedConcept } = req.body;
    const client = getAIClient();

    const prompt = `
      The user failed a question about "${failedConcept}" in the game "${gameId}".
      Please generate a brand new, highly relevant, and engaging practice question of this exact game type.
      Game ID is "${gameId}".

      Format the response exactly as a JSON object depending on the game type:

      If gameId is "Word Fixer":
      {
        "misspelled": "the misspelled word, e.g. untill",
        "correct": "until",
        "hint": "Shows first few letters",
        "explanation": "Brief tip"
      }

      If gameId is "Sentence Surgeon":
      {
        "incorrect": "incorrect sentence",
        "correct": "corrected sentence",
        "rule": "grammar rule",
        "explanation": "simple description"
      }

      If gameId is "Word Builder":
      {
        "sentence": "Sentence with a blank represented by ___",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correct": "The correct option from the list",
        "explanation": "Why this option fits"
      }

      If gameId is "Mix & Match":
      {
        "scrambled": "scrambled words separated by slashes, e.g., to / I / go / school",
        "correct": "I go to school",
        "explanation": "Explanation of sentence structure"
      }

      If gameId is "Error Hunter":
      {
        "sentence": "Sentence containing a single grammatical mistake",
        "error": "The exact word that is incorrect",
        "correct": "The corrected word",
        "explanation": "Why it is incorrect"
      }

      If gameId is "Word Mispronunciation":
      {
        "word": "a commonly mispronounced word",
        "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
        "correct": "The correct phonetic option or syllable division",
        "breakdown": "syllable breakdown, e.g. en-vi-ron-ment",
        "tip": "pronunciation advice"
      }

      If gameId is "Word Master":
      {
        "word": "an advanced English word",
        "sentence": "Example sentence in italics",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correct": "The correct dictionary definition",
        "wordFamily": "Verb/Noun/Adjective forms",
        "memory": "Memory trick"
      }
    `;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Generate Practice Error:", error);
    res.status(500).json({ error: "Could not generate practice question.", details: error.message });
  }
});

// Setup Vite Dev Server / Static Asset Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static files from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}

startServer();
