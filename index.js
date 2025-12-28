import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let visits = [];

// =======================
// HEALTH CHECK
// =======================
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// =======================
// LOGIN (USUÁRIO DE TESTE)
// =======================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const users = [
    {
      id: "1",
      name: "Admin SST",
      email: "admin@sst.pro",
      password: "123456",
      role: "admin",
      company: "SST Pro Gestão"
    },
    {
      id: "2",
      name: "Metalúrgica Aço Forte",
      email: "cliente@empresa.com",
      password: "123456",
      role: "user",
      company: "Metalúrgica Aço Forte"
    }
  ];

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Credenciais inválidas" });
  }

  // Nunca retornar senha
  const { password: _, ...userWithoutPassword } = user;

  return res.json(userWithoutPassword);
});

// =======================
// CRIAR AGENDAMENTO
// =======================
app.post("/visits", (req, res) => {
  const visit = {
    id: Date.now(),
    ...req.body,
    created_at: new Date()
  };

  visits.push(visit);
  res.status(201).json(visit);
});

// =======================
// LISTAR AGENDAMENTOS
// =======================
app.get("/visits", (req, res) => {
  res.json(visits);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`API rodando na porta ${PORT}`)
);
