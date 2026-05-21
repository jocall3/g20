import React from 'react';

const CardCustomizationView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Card Customization</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 h-96 flex flex-col items-center justify-center text-center">
        <div className="w-64 h-40 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col justify-between p-6 shadow-2xl mb-8">
          <div className="flex justify-between items-start">
            <div className="w-10 h-8 bg-yellow-500/50 rounded-md"></div>
            <i className="fab fa-cc-visa text-white text-2xl"></i>
          </div>
          <div className="space-y-1">
            <p className="text-white font-mono tracking-widest">**** **** **** 1234</p>
            <p className="text-xs text-blue-200 uppercase">John Doe</p>
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Design Your Perfect Card</h3>
        <p className="text-gray-400 max-w-md">Choose your card's color, material, and even add a custom message. Your card, your style.</p>
      </div>
    </div>
  );
};

export default CardCustomizationView;
