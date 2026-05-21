import React from 'react';

const InvestmentsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Investment Portfolio</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Total Value</h3>
          <p className="text-3xl font-bold text-white">$12,890.45</p>
          <p className="text-green-400 text-sm mt-2">+5.2% (+$634.12)</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Dividends</h3>
          <p className="text-3xl font-bold text-white">$124.50</p>
          <p className="text-gray-400 text-sm mt-2">This month</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Risk Level</h3>
          <p className="text-3xl font-bold text-white">Moderate</p>
          <div className="w-full bg-gray-700 h-2 rounded-full mt-4">
            <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentsView;
