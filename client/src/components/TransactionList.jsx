import { ReceiptText } from "lucide-react";
import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDelete, loading }) {
  return <section className="panel transaction-panel">
    <div className="section-heading"><div><div className="eyebrow">YOUR ACTIVITY</div><h2>Recent transactions</h2></div><span className="count-pill">{transactions.length} records</span></div>
    {loading ? <p className="muted">Loading transactions...</p> : transactions.length === 0 ? (
      <div className="empty-state"><ReceiptText size={30} /><strong>No transactions yet</strong><span>Add your first income or expense above.</span></div>
    ) : <div className="transaction-list">{transactions.map((item) => <TransactionItem key={item._id} transaction={item} onDelete={onDelete} />)}</div>}
  </section>;
}
