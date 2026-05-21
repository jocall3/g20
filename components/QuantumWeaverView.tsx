import React from 'react';

const QuantumWeaverView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Quantum Weaver</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 h-96 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-spin-slow mb-6"></div>
        <h3 className="text-xl font-bold text-white mb-2">Quantum Data Analysis</h3>
        <p className="text-gray-400 max-w-md">Weaving complex financial data into actionable insights using quantum-inspired algorithms. Analyzing market trends and personal spending patterns.</p>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default QuantumWeaverView;
