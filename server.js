import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/generate-sql", async (req, res) => {
  try {
    const { question, dbType } = req.body;

    // TEMP SAFE RESPONSE (to confirm route works)
   const completion = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "system",
      content: "You are an expert SQL developer. Return ONLY the SQL query.",
    },
    {
      role: "user",
      content: `Database: ${dbType}\nQuestion: ${question}`,
    },
  ],
});

res.json({
  sql: completion.choices[0].message.content.trim(),
});


  } catch (error) {
    res.status(500).json({
      sql: "Server error"
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
