const express = require("express");
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all transactions for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const transactions = await pool.query(
      "SELECT * FROM transactions WHERE user_id = $1 ORDER BY transaction_date DESC",
      [req.user.id]
    );

    res.json(transactions.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Add new transaction
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, amount, type, category, transaction_date } = req.body;

    if (!title || !amount || !type || !category || !transaction_date) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    if (type !== "income" && type !== "expense") {
      return res.status(400).json({ message: "Type must be income or expense" });
    }

    const newTransaction = await pool.query(
      `INSERT INTO transactions 
      (user_id, title, amount, type, category, transaction_date) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING *`,
      [req.user.id, title, amount, type, category, transaction_date]
    );

    res.status(201).json({
      message: "Transaction added successfully",
      transaction: newTransaction.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update transaction
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, type, category, transaction_date } = req.body;

    if (!title || !amount || !type || !category || !transaction_date) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const updatedTransaction = await pool.query(
      `UPDATE transactions 
       SET title = $1, amount = $2, type = $3, category = $4, transaction_date = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [title, amount, type, category, transaction_date, id, req.user.id]
    );

    if (updatedTransaction.rows.length === 0) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json({
      message: "Transaction updated successfully",
      transaction: updatedTransaction.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete transaction
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTransaction = await pool.query(
      "DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.user.id]
    );

    if (deletedTransaction.rows.length === 0) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;