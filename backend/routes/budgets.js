const express = require("express");
const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all budgets for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const budgets = await pool.query(
      "SELECT * FROM budgets WHERE user_id = $1 ORDER BY category ASC",
      [req.user.id]
    );

    res.json(budgets.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Add budget
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { category, monthly_limit } = req.body;

    if (!category || !monthly_limit) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const newBudget = await pool.query(
      `INSERT INTO budgets 
      (user_id, category, monthly_limit) 
      VALUES ($1, $2, $3) 
      RETURNING *`,
      [req.user.id, category, monthly_limit]
    );

    res.status(201).json({
      message: "Budget added successfully",
      budget: newBudget.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Update budget
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { category, monthly_limit } = req.body;

    if (!category || !monthly_limit) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const updatedBudget = await pool.query(
      `UPDATE budgets
       SET category = $1, monthly_limit = $2
       WHERE id = $3 AND user_id = $4
       RETURNING *`,
      [category, monthly_limit, id, req.user.id]
    );

    if (updatedBudget.rows.length === 0) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({
      message: "Budget updated successfully",
      budget: updatedBudget.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete budget
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBudget = await pool.query(
      "DELETE FROM budgets WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.user.id]
    );

    if (deletedBudget.rows.length === 0) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({ message: "Budget deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;