import express from "express";
import fs from "fs";
import cors from "cors";  

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const questionsData = JSON.parse(fs.readFileSync("./data/questions.json", "utf-8"));

app.get("/questions", (req, res) => {
  res.json(questionsData.questions);
});

app.post("/answer", (req, res) => {
  const { id, answer } = req.body;
  const question = questionsData.questions.find((q) => q.id === id);

  if (!question) {
    return res.status(404).json({ message: "Question introuvable" });
  }

  const isCorrect = question.correctAnswer === answer;

  res.json({
    questionId: id,
    yourAnswer: answer,
    correct: isCorrect,
    correctAnswer: question.correctAnswer,
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
