import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
});

app.get('/ai', async (req, res) => {
  // const { input } = req.body;
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: 'Hello, how are you?',
  });
  console.log('AI Response:', response.text);
  return res.status(200).json({ 'ai:': response.text });
});

app.get('/', (req, res) => {
  return res.json({ message: 'Hello World! from AI Backend' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({});
