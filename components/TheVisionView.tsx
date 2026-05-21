import React from 'react';

const TheVisionView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">The Vision: SAS Platforms</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-6">
        <h3 className="text-xl font-bold text-white">Sovereign Asset Systems</h3>
        <p className="text-gray-300">Our vision is to build a decentralized financial ecosystem where individuals have full sovereignty over their assets. Through advanced AI and blockchain technology, we are creating a more transparent and accessible financial future for everyone.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-blue-400 mb-2">Decentralization</h4>
            <p className="text-sm text-gray-400">Removing intermediaries and giving power back to the users.</p>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-purple-400 mb-2">AI-Driven Insights</h4>
            <p className="text-sm text-gray-400">Leveraging intelligence to make better financial decisions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheVisionView;
