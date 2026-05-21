import React from 'react';

const RewardsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Rewards & Perks</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-2">Cashback Balance</h3>
          <p className="text-3xl font-bold text-green-400">$245.12</p>
          <button className="mt-4 text-sm text-blue-400 hover:underline">Redeem Now</button>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-2">Points</h3>
          <p className="text-3xl font-bold text-purple-400">12,450 pts</p>
          <button className="mt-4 text-sm text-blue-400 hover:underline">View Rewards Catalog</button>
        </div>
      </div>
    </div>
  );
};

export default RewardsView;
