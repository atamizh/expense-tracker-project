import { useEffect, useState } from "react";
import { toast } from "../utils/toast";
import SummaryCards from "./SummaryCards";
import AddTransaction from "./AddTransaction";
import TransactionList from "./TransactionList";
import { createTransaction, getTransactions, removeTransaction } from "../services/transactionService";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadTransactions() {
    setLoading(true);
    setError("");
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load transactions. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTransactions(); }, []);

  async function handleAdd(transaction) {
    setBusy(true);
    try {
      const created = await createTransaction(transaction);
      setTransactions((current) => [created, ...current]);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await removeTransaction(id);
      setTransactions((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete transaction.");
    }
  }

  return <main className="dashboard">
    <div className="page-heading"><div><div className="eyebrow">YOUR FINANCIAL OVERVIEW</div><h1>Dashboard</h1><p className="muted">A clear picture of where your money goes.</p></div></div>
    {error && <div className="alert">{error} <button className="text-button" onClick={loadTransactions}>Try again</button></div>}
    <SummaryCards transactions={transactions} />
    <AddTransaction onAdd={handleAdd} busy={busy} />
    <TransactionList transactions={transactions} onDelete={handleDelete} loading={loading} />
  </main>;
}
