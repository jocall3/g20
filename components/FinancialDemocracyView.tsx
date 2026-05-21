import React from 'react';

const FinancialDemocracyView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Financial Democracy</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-6">
        <h3 className="text-xl font-bold text-white">Democratizing Finance for Everyone</h3>
        <p className="text-gray-300">We believe that everyone should have access to the same financial tools and opportunities as the wealthiest individuals. Through our platform, we are democratizing finance by providing advanced AI-driven insights, low-cost investment options, and a transparent financial ecosystem.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-blue-400 mb-2">Accessibility</h4>
            <p className="text-sm text-gray-400">Making financial services available to anyone, anywhere.</p>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-green-400 mb-2">Transparency</h4>
            <p className="text-sm text-gray-400">Clear and open financial information for all users.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialDemocracyView;
