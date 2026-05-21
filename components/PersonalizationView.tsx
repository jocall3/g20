import React from 'react';

const PersonalizationView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Personalization</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-6">
        <h3 className="text-xl font-bold text-white">Customize Your Experience</h3>
        <p className="text-gray-300">Tailor the app to your preferences. Choose your theme, layout, and notification settings to create a personalized financial hub that works for you.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-blue-400 mb-2">Theme Selection</h4>
            <p className="text-sm text-gray-400">Choose between light, dark, and custom themes.</p>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-purple-400 mb-2">Layout Customization</h4>
            <p className="text-sm text-gray-400">Rearrange your dashboard to show the most important information first.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizationView;
