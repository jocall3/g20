import React from 'react';
import { View } from '../types';

interface DashboardProps {
  setActiveView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Total Balance</h3>
          <p className="text-3xl font-bold text-white">$45,231.89</p>
          <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
            <i className="fas fa-arrow-up"></i>
            <span>+12.5% from last month</span>
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Monthly Spending</h3>
          <p className="text-3xl font-bold text-white">$3,452.12</p>
          <div className="mt-4 flex items-center gap-2 text-red-400 text-sm">
            <i className="fas fa-arrow-down"></i>
            <span>-2.1% from last month</span>
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Investments</h3>
          <p className="text-3xl font-bold text-white">$12,890.45</p>
          <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm">
            <i className="fas fa-chart-line"></i>
            <span>+5.2% from last month</span>
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Crypto Portfolio</h3>
          <p className="text-3xl font-bold text-white">0.45 BTC</p>
          <div className="mt-4 flex items-center gap-2 text-orange-400 text-sm">
            <i className="fab fa-bitcoin"></i>
            <span>+8.9% from last month</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 h-64 flex items-center justify-center">
          <p className="text-gray-500 italic">Financial Activity Chart Placeholder</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-md p-6 rounded-2xl border border-gray-700 h-64 flex items-center justify-center">
          <p className="text-gray-500 italic">Recent Transactions Placeholder</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
