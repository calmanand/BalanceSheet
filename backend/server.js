// server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 5000;

app.use(cors({
 origin: "http://localhost:5173",// or '*' for dev only
  credentials: true,
}))
app.use(express.json());

// Dummy data (in-memory)
let companies = [];
let users = [];

// ===================== AUTH ROUTES =====================

// POST /auth/login
app.post("/auth/login", (req, res) => {
  res.json({ message: "successful!" });
});

// POST /auth/signup
app.post("/auth/signup", (req, res) => {
  
  
  res.json({ message: "Signup successful!" });
});

// ===================== COMPANY ROUTES =====================

// POST /companies
app.post("/companies", (req, res) => {
  const { companyName } = req.body;

  if (!companyName) return res.status(400).json({ error: "Company name required" });

  const newCompany = {
    id: companies.length + 1,
    name: companyName
  };
  companies.push(newCompany);

  res.json({ message: "Company added successfully!", companyId: newCompany.id });
});

// ===================== UPLOAD ROUTE =====================
// POST /companies/:id/upload
app.post("/companies/:id/upload", (req, res) => {
  const companyId = parseInt(req.params.id);
  const { file } = req.body;

  const company = companies.find(c => c.id === companyId);
  if (!company) {
    return res.status(404).json({ error: "Company not found" });
  }

  // Simulate file upload
  if (!file) {
    return res.status(400).json({ error: "No file provided" });
  }

  res.json({ message: `File uploaded successfully for company: ${company.name}` });
});

// ===================== QA ROUTE =====================

// POST /qa
app.post("/qa", (req, res) => {
  const { query } = req.body;

  if (!query) return res.status(400).json({ error: "Query is required" });

  // Simulated AI/QA response
  res.json({ answer: `AI response for: "${query}"` });
});

// ===================== SERVER START =====================

app.listen(PORT, () => {
  console.log(`✅ Dummy API server running on http://localhost:${PORT}`);
});
