const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");

// GET all
router.get("/", async (req, res) => {
  try {
    const tx = await Transaction.find().sort({ date: -1 });
    res.json(tx);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create
router.post("/", async (req, res) => {
  try {
    const { date, description, amount } = req.body;
    const newTx = new Transaction({ date, description, amount });
    await newTx.save();
    res.status(201).json(newTx);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
