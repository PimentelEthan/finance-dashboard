const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const transactionRoutes = require("./routes/transactions");
const budgetRoutes = require("./routes/budgets");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);

app.get("/", (req, res) => {
  res.send("Finance Dashboard API is running");
});

const PORT = process.env.PORT || 5000;

app.get("/api/health", (req, res) => {
  res.json({ message: "Frontend connected to backend" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});