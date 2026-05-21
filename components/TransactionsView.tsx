import React from 'react';

const TransactionsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Transactions History</h2>
      <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900/50 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Description</th>
              <th className="px-6 py-3 font-medium">Category</th>
              <th className="px-6 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800 text-sm text-gray-300">
            <tr>
              <td className="px-6 py-4">Mar 27, 2026</td>
              <td className="px-6 py-4 font-medium text-white">Apple Store</td>
              <td className="px-6 py-4">Electronics</td>
              <td className="px-6 py-4 text-right text-red-400">-$1,299.00</td>
            </tr>
            <tr>
              <td className="px-6 py-4">Mar 26, 2026</td>
              <td className="px-6 py-4 font-medium text-white">Starbucks</td>
              <td className="px-6 py-4">Food & Drink</td>
              <td className="px-6 py-4 text-right text-red-400">-$5.45</td>
            </tr>
            <tr>
              <td className="px-6 py-4">Mar 25, 2026</td>
              <td className="px-6 py-4 font-medium text-white">Salary Deposit</td>
              <td className="px-6 py-4">Income</td>
              <td className="px-6 py-4 text-right text-green-400">+$4,500.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsView;
