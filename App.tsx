import React, { useState, useContext } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TransactionsView from './components/TransactionsView';
import SendMoneyView from './components/SendMoneyView';
import InvestmentsView from './components/InvestmentsView';
import AIAdvisorView from './components/AIAdvisorView';
import SecurityView from './components/SecurityView';
import BudgetsView from './components/BudgetsView';
import VoiceControl from './components/VoiceControl';
import QuantumWeaverView from './components/QuantumWeaverView';
import AgentMarketplaceView from './components/MarketplaceView';
import { View } from './types';
import { DataContext } from './context/DataContext';
import CorporateCommandView from './components/CorporateCommandView';
import OpenBankingView from './components/OpenBankingView';
import FinancialDemocracyView from './components/FinancialDemocracyView';
import AIAdStudioView from './components/AIAdStudioView';
import AIImageStudioView from './components/AIImageStudioView';
import CashManagementView from './components/CashManagementView';
import CryptoView from './components/CryptoView';
import FinancialGoalsView from './components/FinancialGoalsView';
import TheVisionView from './components/TheVisionView';
import APIIntegrationView from './components/APIIntegrationView';
import RewardsView from './components/RewardsView';
import CreditHealthView from './components/CreditHealthView';
import SettingsView from './components/SettingsView';
import PersonalizationView from './components/PersonalizationView';
import CardCustomizationView from './components/CardCustomizationView';

const App: React.FC = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error("App must be used within a DataProvider.");
    }

    const { customBackgroundUrl, activeIllusion } = context;
    const [activeView, _setActiveView] = useState<View>(View.Dashboard);
    const [previousView, setPreviousView] = useState<View | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const setActiveView = (view: View) => {
        if (view !== activeView) {
            setPreviousView(activeView);
        }
        _setActiveView(view);
    };

    const renderActiveView = () => {
        switch (activeView) {
            case View.Dashboard: return <Dashboard setActiveView={setActiveView} />;
            case View.Transactions: return <TransactionsView />;
            case View.CashManagement: return <CashManagementView />;
            case View.SendMoney: return <SendMoneyView setActiveView={setActiveView} />;
            case View.Budgets: return <BudgetsView />;
            case View.Investments: return <InvestmentsView />;
            case View.AIAdvisor: return <AIAdvisorView previousView={previousView} />;
            case View.QuantumWeaver: return <QuantumWeaverView />;
            case View.AIAdStudio: return <AIAdStudioView />;
            case View.AIImageStudio: return <AIImageStudioView />;
            case View.Marketplace: return <AgentMarketplaceView />;
            case View.Personalization: return <PersonalizationView />;
            case View.CardCustomization: return <CardCustomizationView />;
            case View.Security: return <SecurityView />;
            case View.Goals: return <FinancialGoalsView />;
            case View.Crypto: return <CryptoView />;
            case View.CorporateCommand: return <CorporateCommandView />;
            case View.SASPlatforms: return <TheVisionView />;
            case View.APIIntegration: return <APIIntegrationView />;
            case View.OpenBanking: return <OpenBankingView />;
            case View.Rewards: return <RewardsView />;
            case View.CreditHealth: return <CreditHealthView />;
            case View.Settings: return <SettingsView />;
            case View.FinancialDemocracy: return <FinancialDemocracyView />;
            default: return <Dashboard setActiveView={setActiveView} />;
        }
    };

    const backgroundStyle: React.CSSProperties = customBackgroundUrl ? { backgroundImage: `url(${customBackgroundUrl})` } : {};

    return (
        <div id="app-container" style={backgroundStyle} className={`bg-cover bg-center bg-fixed ${activeIllusion === 'aurora' ? 'aurora-bg' : ''}`}>
             <div className={`flex h-screen bg-gray-950/80 text-gray-200 backdrop-blur-xl`}>
                <Sidebar activeView={activeView} setActiveView={setActiveView} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden text-gray-200">
                    <Header onMenuClick={() => setIsSidebarOpen(prev => !prev)} setActiveView={setActiveView} />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 relative custom-scrollbar">
                        {renderActiveView()}
                    </main>
                </div>
                <VoiceControl setActiveView={setActiveView} />
            </div>
             {/* Simple CSS for aurora effect */}
            {activeIllusion === 'aurora' && <style>{`
                .aurora-bg {
                    background: #030712;
                    position: relative;
                    overflow: hidden;
                }
                .aurora-bg::before, .aurora-bg::after {
                    content: '';
                    position: absolute;
                    width: 800px;
                    height: 800px;
                    border-radius: 50%;
                    filter: blur(150px);
                    opacity: 0.3;
                    mix-blend-mode: screen;
                    animation: aurora-flow 20s infinite linear;
                }
                .aurora-bg::before {
                    background: radial-gradient(circle, #06b6d4, transparent);
                    top: -20%; left: -20%;
                }
                .aurora-bg::after {
                    background: radial-gradient(circle, #4f46e5, transparent);
                    bottom: -20%; right: -20%;
                    animation-delay: -10s;
                }
                @keyframes aurora-flow {
                    0% { transform: translate(0, 0) rotate(0deg); }
                    50% { transform: translate(100px, 100px) rotate(180deg); }
                    100% { transform: translate(0, 0) rotate(360deg); }
                }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #374151; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #4b5563; }
            `}</style>}</div>
    );
};

export default App;
