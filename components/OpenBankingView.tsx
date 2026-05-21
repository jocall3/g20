import React from 'react';

const OpenBankingView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Open Banking</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 h-96 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center mb-6">
          <i className="fas fa-university text-white text-4xl"></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Connect Your Bank Accounts</h3>
        <p className="text-gray-400 max-w-md">Securely connect your bank accounts to gain a complete view of your financial life. We use bank-grade encryption to protect your data.</p>
      </div>
    </div>
  );
};

export default OpenBankingView;
