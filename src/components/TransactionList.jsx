export default function TransactionList({ transactions, role }) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-3">Transactions</h2>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Type</th>

            {/* 👇 Admin ke liye extra column */}
            {role === "admin" && <th className="p-2">Action</th>}
          </tr>
        </thead>

        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="text-center border-t">
              <td className="p-2">{t.category}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.type}</td>

              {/* 👇 Delete button sirf admin ke liye */}
              {role === "admin" && (
                <td className="p-2">
                  <button className="bg-red-500 text-white px-2 py-1 rounded">
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}