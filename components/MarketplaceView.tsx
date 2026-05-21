import React from 'react';

const AgentMarketplaceView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">AI Agent Marketplace</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
            <i className="fas fa-shopping-cart text-blue-400 group-hover:text-white"></i>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Shopping Assistant</h3>
          <p className="text-sm text-gray-400">Finds the best deals and applies coupons automatically while you shop online.</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
            <i className="fas fa-seedling text-green-400 group-hover:text-white"></i>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Investment Bot</h3>
          <p className="text-sm text-gray-400">Automated micro-investing based on your spare change and spending habits.</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-colors cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
            <i className="fas fa-shield-alt text-purple-400 group-hover:text-white"></i>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Fraud Protector</h3>
          <p className="text-sm text-gray-400">Real-time monitoring of all your accounts for suspicious or unusual activity.</p>
        </div>
      </div>
    </div>
  );
};

export default AgentMarketplaceView;
