import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

const currency = (value) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(value);

export default function SummaryCards({ transactions }) {
  const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const cards = [
    { title: "Total balance", amount: income - expenses, icon: Wallet, style: "purple" },
    { title: "Total income", amount: income, icon: ArrowDownLeft, style: "green" },
    { title: "Total expenses", amount: expenses, icon: ArrowUpRight, style: "orange" }
  ];

  return <section className="summary-grid">
    {cards.map(({ title, amount, icon: Icon, style }) => (
      <article className="summary-card" key={title}>
        <div className={`summary-icon ${style}`}><Icon size={20} /></div>
        <p>{title}</p>
        <h2>{currency(amount)}</h2>
      </article>
    ))}
  </section>;
}
