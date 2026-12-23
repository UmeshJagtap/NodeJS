import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = 5000 || process.env.PORT;

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEN_AI_API_KEY,
  // model: 'chat-bison-001',
});

const main = async () => {
  const response = await ai.models.generateContent({
    model: 'chat-bison-001',
    input: 'Hello, how are you?',
  });
  console.log('AI Response:', response);
};
app.get('/', (req, res) => {
  return res.json({ message: 'Hello World! from AI Backend' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
