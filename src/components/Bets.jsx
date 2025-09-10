import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Clock, Filter, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';

const Bets = () => {
  const { bets, user } = useApp();
  const [filter, setFilter] = useState('all');

  const filteredBets = bets.filter(bet => {
    if (filter === 'all') return true;
    if (filter === 'wins') return bet.outcome === 'Win';
    if (filter === 'losses') return bet.outcome === 'Loss';
    if (filter === 'pending') return bet.outcome === 'Pending';
    return true;
  });

  const totalStaked = bets.reduce((acc, bet) => acc + bet.stake, 0);
  const totalReturns = bets.reduce((acc, bet) => acc + (bet.pnl > 0 ? bet.pnl + bet.stake : 0), 0);
  const totalPnL = bets.reduce((acc, bet) => acc + bet.pnl, 0);
  const winningBets = bets.filter(bet => bet.outcome === 'Win').length;
  const totalBets = bets.filter(bet => bet.outcome !== 'Pending').length;
  const winRate = totalBets > 0 ? (winningBets / totalBets) * 100 : 0;

  const getOutcomeStyle = (outcome) => {
    switch (outcome) {
      case 'Win':
        return 'text-green-400 bg-green-400/20';
      case 'Loss':
        return 'text-red-400 bg-red-400/20';
      case 'Pending':
        return 'text-yellow-400 bg-yellow-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            My Bets
          </h1>
          <p className="text-textSecondary">
            Track your betting performance and history
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Export History
          </Button>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Total P&L</p>
              <p className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {totalPnL >= 0 ? '+' : ''}£{totalPnL.toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Win Rate</p>
              <p className="text-2xl font-bold text-white">{winRate.toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Total Staked</p>
              <p className="text-2xl font-bold text-white">£{totalStaked.toFixed(2)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Total Bets</p>
              <p className="text-2xl font-bold text-white">{bets.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <h2 className="text-xl font-semibold text-white">Betting History</h2>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-textSecondary" />
            <div className="flex space-x-1">
              {['all', 'wins', 'losses', 'pending'].map((filterOption) => (
                <Button
                  key={filterOption}
                  variant={filter === filterOption ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(filterOption)}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Bets Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Selection</th>
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Race</th>
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Stake</th>
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Odds</th>
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Date</th>
                <th className="text-left py-3 px-2 text-textSecondary font-medium">Status</th>
                <th className="text-right py-3 px-2 text-textSecondary font-medium">P&L</th>
              </tr>
            </thead>
            <tbody>
              {filteredBets.map((bet) => (
                <tr key={bet.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-2">
                    <p className="font-medium text-white">{bet.selection}</p>
                  </td>
                  <td className="py-4 px-2">
                    <p className="text-textSecondary text-sm">{bet.raceName}</p>
                  </td>
                  <td className="py-4 px-2">
                    <p className="text-white">£{bet.stake.toFixed(2)}</p>
                  </td>
                  <td className="py-4 px-2">
                    <p className="text-blue-400 font-medium">{bet.odds}</p>
                  </td>
                  <td className="py-4 px-2">
                    <p className="text-textSecondary text-sm">{formatDate(bet.placedAt)}</p>
                  </td>
                  <td className="py-4 px-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOutcomeStyle(bet.outcome)}`}>
                      {bet.outcome}
                    </span>
                  </td>
                  <td className="py-4 px-2 text-right">
                    <p className={`font-bold ${bet.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {bet.pnl >= 0 ? '+' : ''}£{bet.pnl.toFixed(2)}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredBets.length === 0 && (
          <div className="text-center py-8">
            <p className="text-textSecondary">No bets found for the selected filter.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Bets;