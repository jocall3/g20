import React from 'react';

const CorporateCommandView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Corporate Command Center</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 h-96 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center mb-6">
          <i className="fas fa-building text-white text-4xl"></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Manage Your Business Finances</h3>
        <p className="text-gray-400 max-w-md">Unified dashboard for corporate accounts, payroll, and expense management. Gain deep insights into your business's financial health.</p>
      </div>
    </div>
  );
};

export default CorporateCommandView;
