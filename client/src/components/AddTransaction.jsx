import { useState } from "react";
import { Plus } from "lucide-react";

const initialForm = { title: "", amount: "", type: "expense", category: "Food", date: new Date().toISOString().slice(0, 10) };

export default function AddTransaction({ onAdd, busy }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const amount = Number(form.amount);
    if (!Number.isFinite(amount) || amount <= 0) return setError("Enter an amount greater than zero.");
    try {
      await onAdd({ ...form, amount });
      setForm({ ...initialForm, date: new Date().toISOString().slice(0, 10) });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not add transaction.");
    }
  }

  return <section className="panel">
    <div className="section-heading"><div><div className="eyebrow">TRANSACTIONS</div><h2>Add a transaction</h2></div></div>
    {error && <div className="alert">{error}</div>}
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="field field-wide"><label>title</label><input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Monthly salary" required maxLength="80" /></div>
      <div className="field"><label>amount (₹)</label><input type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => update("amount", e.target.value)} placeholder="0.00" required /></div>
      <div className="field"><label>type</label><select value={form.type} onChange={(e) => update("type", e.target.value)}><option value="expense">Expense</option><option value="income">Income</option></select></div>
      <div className="field"><label>category</label><select value={form.category} onChange={(e) => update("category", e.target.value)}>{["Food", "Travel", "Shopping", "Bills", "Salary", "Health", "Education", "Other"].map((category) => <option key={category}>{category}</option>)}</select></div>
      <div className="field"><label>date</label><input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required /></div>
      <button className="button button-primary add-button" disabled={busy}><Plus size={17} /> {busy ? "Adding..." : "Add transaction"}</button>
    </form>
  </section>;
}
