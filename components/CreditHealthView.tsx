import React from 'react';

const CreditHealthView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Credit Health</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 rounded-full border-8 border-green-500 flex items-center justify-center mb-4">
            <span className="text-4xl font-bold text-white">785</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Excellent Credit Score</h3>
          <p className="text-sm text-gray-400">Your score is in the top 10%!</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-4">
          <h3 className="text-lg font-bold text-white">Credit Factors</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Payment History</span>
              <span className="text-green-400">Excellent</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Credit Utilization</span>
              <span className="text-green-400">Excellent (5%)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Credit Age</span>
              <span className="text-blue-400">Good (8 years)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditHealthView;
