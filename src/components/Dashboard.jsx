import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  DollarSign,
  Zap,
  Clock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';

const Dashboard = () => {
  const { user, tips, bets, placeBet } = useApp();

  const performanceData = [
    { name: 'Mon', profit: 45 },
    { name: 'Tue', profit: -15 },
    { name: 'Wed', profit: 85 },
    { name: 'Thu', profit: 25 },
    { name: 'Fri', profit: 65 },
    { name: 'Sat', profit: -25 },
    { name: 'Sun', profit: 95 },
  ];

  const winRateData = [
    { name: 'Week 1', rate: 65 },
    { name: 'Week 2', rate: 72 },
    { name: 'Week 3', rate: 68 },
    { name: 'Week 4', rate: 75 },
  ];

  const recentBets = bets.slice(0, 3);
  const activeTips = tips.slice(0, 3);

  const handleQuickBet = (tipId) => {
    placeBet(tipId, '25');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-textSecondary">
            Here's your betting performance overview
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 text-green-400">
            <Zap className="w-4 h-4 mr-1" />
            {user.subscriptionTier} Plan
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm font-medium">Balance</p>
              <p className="text-2xl font-bold text-white">
                £{user.balance.toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm font-medium">Total P&L</p>
              <p className={`text-2xl font-bold ${user.totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {user.totalPnL >= 0 ? '+' : ''}£{user.totalPnL.toLocaleString()}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm font-medium">Win Rate</p>
              <p className="text-2xl font-bold text-white">{user.winRate}%</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textSecondary text-sm font-medium">Active Tips</p>
              <p className="text-2xl font-bold text-white">{tips.length}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Profit Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="url(#gradient)" 
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Win Rate Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={winRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Bar 
                dataKey="rate" 
                fill="url(#barGradient)"
                radius={[4, 4, 0, 0]}
              />
              <defs>
                <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Bets</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {recentBets.map((bet) => (
              <div key={bet.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <p className="font-medium text-white">{bet.selection}</p>
                  <p className="text-sm text-textSecondary">{bet.raceName}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${bet.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {bet.pnl >= 0 ? '+' : ''}£{bet.pnl}
                  </p>
                  <p className="text-sm text-textSecondary">£{bet.stake} @ {bet.odds}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">AI Tips</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {activeTips.map((tip) => (
              <div key={tip.id} className="p-3 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-white">{tip.selection}</p>
                    <p className="text-sm text-textSecondary">{tip.raceName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-400">{tip.odds}</p>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-xs text-green-400">{tip.confidenceScore}%</span>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={() => handleQuickBet(tip.id)}
                  size="sm" 
                  className="w-full"
                >
                  Quick Bet £25
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;