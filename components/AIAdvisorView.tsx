import React from 'react';
import { View } from '../types';

interface AIAdvisorViewProps {
  previousView: View | null;
}

const AIAdvisorView: React.FC<AIAdvisorViewProps> = ({ previousView }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">AI Financial Advisor</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-robot text-white"></i>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-2xl border border-gray-800 text-gray-300">
            <p>Hello! I'm your AI Financial Advisor. How can I help you today? I see you were just looking at {previousView || 'your dashboard'}.</p>
          </div>
        </div>
        <div className="flex justify-end items-start gap-4">
          <div className="bg-blue-600/20 p-4 rounded-2xl border border-blue-500/30 text-blue-400">
            <p>What's my projected savings for next month?</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-user text-white"></i>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-robot text-white"></i>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-2xl border border-gray-800 text-gray-300">
            <p>Based on your current spending patterns and expected income, you are projected to save approximately $1,245.00 next month. This is a 5% increase from your current monthly average!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisorView;
