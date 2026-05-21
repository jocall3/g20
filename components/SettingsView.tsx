import React from 'react';

const SettingsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Settings</h2>
      <div className="bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl border border-gray-700 space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Account Settings</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Email Address</span>
              <span className="text-white">user@example.com</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Phone Number</span>
              <span className="text-white">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
        <div className="space-y-4 border-t border-gray-700 pt-6">
          <h3 className="text-lg font-bold text-white">Notification Preferences</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Email Notifications</span>
              <button className="bg-blue-600 px-3 py-1 rounded-full text-xs font-bold text-white">Enabled</button>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Push Notifications</span>
              <button className="bg-gray-700 px-3 py-1 rounded-full text-xs font-bold text-white">Disabled</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
