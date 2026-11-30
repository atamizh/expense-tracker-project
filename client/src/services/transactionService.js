import api from "./api";

export async function getTransactions() {
  const { data } = await api.get("/transactions");
  return data;
}

export async function createTransaction(transaction) {
  const { data } = await api.post("/transactions", transaction);
 return data;
}

export async function removeTransaction(id) {
  const { data } = await api.delete(`/transactions/${id}`);
  return data;
}
