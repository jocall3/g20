import React from 'react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen, setIsOpen }) => {
  const menuItems = [
    { view: View.Dashboard, icon: 'fas fa-th-large', label: 'Dashboard' },
    { view: View.Transactions, icon: 'fas fa-exchange-alt', label: 'Transactions' },
    { view: View.SendMoney, icon: 'fas fa-paper-plane', label: 'Send Money' },
    { view: View.Investments, icon: 'fas fa-chart-line', label: 'Investments' },
    { view: View.AIAdvisor, icon: 'fas fa-robot', label: 'AI Advisor' },
    { view: View.Budgets, icon: 'fas fa-wallet', label: 'Budgets' },
    { view: View.Crypto, icon: 'fas fa-coins', label: 'Crypto' },
    { view: View.Security, icon: 'fas fa-shield-alt', label: 'Security' },
    { view: View.Settings, icon: 'fas fa-cog', label: 'Settings' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/90 backdrop-blur-xl border-r border-gray-800 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform lg:relative lg:translate-x-0`}>
      <div className="p-6">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Main Menu</h2>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.view}
              onClick={() => {
                setActiveView(item.view);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeView === item.view ? 'bg-blue-600/20 text-blue-400' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              <i className={`${item.icon} w-5`}></i>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
