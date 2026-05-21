import React from 'react';

const CryptoView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Crypto Portfolio</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
              <i className="fab fa-bitcoin text-orange-500 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Bitcoin</h3>
              <p className="text-xs text-gray-400">BTC</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">0.45 BTC</p>
          <p className="text-sm text-gray-400 mt-1">≈ $28,345.12</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <i className="fab fa-ethereum text-blue-500 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Ethereum</h3>
              <p className="text-xs text-gray-400">ETH</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">4.2 ETH</p>
          <p className="text-sm text-gray-400 mt-1">≈ $10,542.89</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <i className="fas fa-dollar-sign text-green-500 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">USD Coin</h3>
              <p className="text-xs text-gray-400">USDC</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-white">1,245.00 USDC</p>
          <p className="text-sm text-gray-400 mt-1">≈ $1,245.00</p>
        </div>
      </div>
    </div>
  );
};

export default CryptoView;
