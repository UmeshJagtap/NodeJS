import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
  return res.json({ message: 'Hello World! from AI Backend' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
