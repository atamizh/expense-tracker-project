import { ArrowDownLeft, ArrowUpRight, Trash2 } from "lucide-react";

const currency = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(value);

export default function TransactionItem({ transaction, onDelete }) {
  const isIncome = transaction.type === "income";
  return <div className="transaction-row">
    <div className={`transaction-symbol ${isIncome ? "income-symbol" : "expense-symbol"}`}>{isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}</div>
    <div className="transaction-description"><strong>{transaction.title}</strong><span>{transaction.category} · {new Date(`${transaction.date}T00:00:00`).toLocaleDateString("en-IN")}</span></div>
    <strong className={isIncome ? "amount-income" : "amount-expense"}>{isIncome ? "+" : "−"}{currency(transaction.amount)}</strong>
    <button className="icon-button delete-button" onClick={() => onDelete(transaction._id)} aria-label={`Delete ${transaction.title}`} title="Delete transaction"><Trash2 size={17} /></button>
  </div>;
}
