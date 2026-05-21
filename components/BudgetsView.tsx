import React from 'react';

const BudgetsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Budget Management</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Housing</h3>
          <p className="text-3xl font-bold text-white">$1,500.00 / $1,800.00</p>
          <div className="w-full bg-gray-700 h-2 rounded-full mt-4">
            <div className="bg-green-500 h-2 rounded-full w-5/6"></div>
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Food & Dining</h3>
          <p className="text-3xl font-bold text-white">$450.00 / $600.00</p>
          <div className="w-full bg-gray-700 h-2 rounded-full mt-4">
            <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetsView;
