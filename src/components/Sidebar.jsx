import React from 'react';
import { 
  BarChart3, 
  Target, 
  TrendingUp, 
  User, 
  Bell,
  Home
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { alerts } = useApp();
  const unreadAlerts = alerts.filter(alert => !alert.read).length;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'tips', label: 'AI Tips', icon: Target },
    { id: 'bets', label: 'My Bets', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="w-64 bg-black/20 backdrop-blur-xl border-r border-white/10 p-6 hidden md:block">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold gradient-text">BetSmart AI</h1>
          <p className="text-xs text-textSecondary">v2.1</p>
        </div>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-white'
                  : 'text-textSecondary hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {unreadAlerts > 0 && (
        <div className="mt-8 p-4 bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-lg">
          <div className="flex items-center space-x-2">
            <Bell className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-400">
              {unreadAlerts} New Alert{unreadAlerts > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;