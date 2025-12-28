import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let visits = [];

// health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// criar agendamento
app.post("/visits", (req, res) => {
  const visit = {
    id: Date.now(),
    ...req.body,
    created_at: new Date()
  };

  visits.push(visit);
  res.status(201).json(visit);
});

// listar agendamentos
app.get("/visits", (req, res) => {
  res.json(visits);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`API rodando na porta ${PORT}`)
);
