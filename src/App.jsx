import { useState } from "react";
import DashboardCards from "./components/DashboardCards";
import TransactionList from "./components/TransactionList";
import { transactions as data } from "./data/data";

function App() {
  const [transactions] = useState(data);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("admin");

  const filteredTransactions = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5">
      <div className="flex gap-3 mb-4">
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={() => setRole("admin")}
        >
          Admin
        </button>

        <button
          className="bg-gray-500 text-white px-3 py-1 rounded"
          onClick={() => setRole("viewer")}
        >
          Viewer
        </button>
      </div>

      <h1 className="text-3xl font-bold text-center">
        Finance Dashboard
      </h1>

      <DashboardCards transactions={transactions} />

      <input
        type="text"
        placeholder="Search category..."
        className="border p-2 rounded mt-5 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TransactionList
        transactions={filteredTransactions}
        role={role}
      />
    </div>
  );
}

export default App;