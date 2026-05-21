import React from 'react';

const APIIntegrationView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">API Integrations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
              <i className="fas fa-university text-blue-400 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Plaid</h3>
              <p className="text-sm text-gray-400">Connect your bank accounts</p>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium">Connected</button>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600/20 flex items-center justify-center">
              <i className="fab fa-stripe text-orange-400 text-xl"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Stripe</h3>
              <p className="text-sm text-gray-400">Manage payments and invoices</p>
            </div>
          </div>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Connect</button>
        </div>
      </div>
    </div>
  );
};

export default APIIntegrationView;
