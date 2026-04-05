export default function DashboardCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-3 gap-4 mt-6">
      <div className="bg-green-500 text-white p-4 rounded shadow">
        <h2>Income</h2>
        <p className="text-xl font-bold">₹{income}</p>
      </div>

      <div className="bg-red-500 text-white p-4 rounded shadow">
        <h2>Expense</h2>
        <p className="text-xl font-bold">₹{expense}</p>
      </div>

      <div className="bg-blue-500 text-white p-4 rounded shadow">
        <h2>Balance</h2>
        <p className="text-xl font-bold">₹{balance}</p>
      </div>
    </div>
  );
}