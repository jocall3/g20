import React from 'react';

const FinancialGoalsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Financial Goals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">New Car Fund</h3>
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress: 65%</span>
            <span>$13,000 / $20,000</span>
          </div>
          <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-[65%]"></div>
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">Emergency Fund</h3>
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress: 90%</span>
            <span>$9,000 / $10,000</span>
          </div>
          <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full w-[90%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialGoalsView;
