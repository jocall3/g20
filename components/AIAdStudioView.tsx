import React from 'react';

const AIAdStudioView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">AI Ad Studio</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 h-96 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-6">
          <i className="fas fa-bullhorn text-white text-4xl"></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Create AI-Powered Ad Campaigns</h3>
        <p className="text-gray-400 max-w-md">Generate high-converting ad copy and visuals using advanced AI models. Target your audience with precision and optimize your marketing spend.</p>
      </div>
    </div>
  );
};

export default AIAdStudioView;
