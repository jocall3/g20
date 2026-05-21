import React from 'react';

const SecurityView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Security & Privacy</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Two-Factor Authentication</h3>
          <p className="text-green-400 font-bold">Enabled</p>
          <button className="mt-4 text-sm text-blue-400 hover:underline">Manage 2FA Settings</button>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Login History</h3>
          <p className="text-gray-300">Last login: Today, 12:45 PM from San Francisco, CA</p>
          <button className="mt-4 text-sm text-blue-400 hover:underline">View Full History</button>
        </div>
      </div>
    </div>
  );
};

export default SecurityView;
