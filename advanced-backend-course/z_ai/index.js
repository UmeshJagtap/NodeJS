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

app.get('/', (req, res) => {
  return res.json({ message: 'Hello World! from AI Backend' });
});

app.get('/ai', async (req, res) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: 'Hello, how are you?',
  });
  console.log('AI Response:', response.text);
  return res.status(200).json({ 'AI:': response.text });
});

app.post('/ai', async (req, res) => {
  const { input } = req.body;
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: input,
  });
  console.log('AI Response:', response.text);
  return res.status(200).json({ 'AI:': response.text });
});

// !!! role 'system' not supported in this model, so we will use a different approach to simulate the assistant behavior.
app.post('/jarvis', async (req, res) => {
  const { input } = req.body;
  const response = await ai.models.generateContent({
    // model: 'gemini-3.5-flash',
    model: 'gemini-helium',
    contents: [
      {
        role: 'system',
        parts: [{ text: 'you are a assistant and your name is jarvis.' }],
      },
      {
        role: 'user',
        parts: [{ text: input }],
      },
    ],
  });
  console.log('Jarvis Response:', response.text);
  return res.status(200).json({ 'Jarvis:': response.text });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
