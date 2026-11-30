import Transaction from "../models/Transaction.js";

export async function getTransactions(req, res) {
  try {
    const transactions = await Transaction.find({ userId: req.user.uid }).sort({ date: -1, createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch transactions." });
  }
}

export async function createTransaction(req, res) {
  try {
    const { title, amount, type, category, date } = req.body;
    if (!title?.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0 ||
        !["income", "expense"].includes(type) || !category?.trim() ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
      return res.status(400).json({ message: "Please provide a valid title, amount, type, category and date." });
    }

    const transaction = await Transaction.create({
      userId: req.user.uid,
      title: title.trim(),
      amount: Number(amount),
      type,
      category: category.trim(),
      date
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: "Could not create transaction." });
  }
}

export async function deleteTransaction(req, res) {
  try {
    const deleted = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.uid
    });
    if (!deleted) return res.status(404).json({ message: "Transaction not found." });
    res.json({ message: "Transaction deleted." });
  } catch (error) {
    res.status(400).json({ message: "Invalid transaction ID." });
  }
}
