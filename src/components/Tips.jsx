import React, { useState } from 'react';
import { Target, Clock, TrendingUp, Star, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const Tips = () => {
  const { tips, placeBet } = useApp();
  const [selectedTip, setSelectedTip] = useState(null);
  const [stakeAmount, setStakeAmount] = useState('25');
  const [showBetDialog, setShowBetDialog] = useState(false);

  const handleBetClick = (tip) => {
    setSelectedTip(tip);
    setShowBetDialog(true);
  };

  const handlePlaceBet = () => {
    if (selectedTip && stakeAmount) {
      placeBet(selectedTip.id, stakeAmount);
      setShowBetDialog(false);
      setSelectedTip(null);
      setStakeAmount('25');
    }
  };

  const getConfidenceColor = (score) => {
    if (score >= 80) return 'text-green-400 bg-green-400/20';
    if (score >= 70) return 'text-yellow-400 bg-yellow-400/20';
    return 'text-red-400 bg-red-400/20';
  };

  const getConfidenceLabel = (score) => {
    if (score >= 80) return 'High';
    if (score >= 70) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            AI Racing Tips
          </h1>
          <p className="text-textSecondary">
            AI-powered selections based on advanced analytics
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Live Updates</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Active Tips</p>
              <p className="text-2xl font-bold text-white">{tips.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">Avg. Confidence</p>
              <p className="text-2xl font-bold text-white">
                {Math.round(tips.reduce((acc, tip) => acc + tip.confidenceScore, 0) / tips.length)}%
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-textSecondary text-sm">High Confidence</p>
              <p className="text-2xl font-bold text-white">
                {tips.filter(tip => tip.confidenceScore >= 80).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tips List */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Today's Tips</h2>
          <Button variant="outline" size="sm">
            <Clock className="w-4 h-4 mr-2" />
            Last updated: 2 min ago
          </Button>
        </div>

        <div className="space-y-4">
          {tips.map((tip) => (
            <div key={tip.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold text-white">{tip.selection}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(tip.confidenceScore)}`}>
                      {getConfidenceLabel(tip.confidenceScore)}
                    </span>
                    {tip.source === 'AI' && (
                      <div className="flex items-center space-x-1 px-2 py-1 bg-blue-600/20 rounded-full">
                        <Zap className="w-3 h-3 text-blue-400" />
                        <span className="text-xs text-blue-400 font-medium">AI</span>
                      </div>
                    )}
                  </div>
                  <p className="text-textSecondary">{tip.raceName}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-textSecondary">
                      Confidence: <span className="text-white font-medium">{tip.confidenceScore}%</span>
                    </span>
                    <span className="text-textSecondary">
                      Probability: <span className="text-white font-medium">{(tip.probability * 100).toFixed(1)}%</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4">
                  <div className="text-center md:text-right">
                    <p className="text-2xl font-bold text-blue-400">{tip.odds}</p>
                    <p className="text-sm text-textSecondary">Odds</p>
                  </div>
                  <Button onClick={() => handleBetClick(tip)} className="w-full md:w-auto">
                    Place Bet
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Bet Dialog */}
      {showBetDialog && selectedTip && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Place Bet</h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="font-semibold text-white">{selectedTip.selection}</p>
                <p className="text-textSecondary text-sm">{selectedTip.raceName}</p>
                <p className="text-blue-400 font-bold text-lg mt-1">Odds: {selectedTip.odds}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Stake Amount (£)
                </label>
                <Input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="Enter stake amount"
                />
              </div>

              <div className="p-3 bg-green-600/10 border border-green-500/30 rounded-lg">
                <p className="text-sm text-green-400">
                  Potential Return: £{(parseFloat(stakeAmount || 0) * selectedTip.odds).toFixed(2)}
                </p>
                <p className="text-sm text-green-400">
                  Potential Profit: £{(parseFloat(stakeAmount || 0) * (selectedTip.odds - 1)).toFixed(2)}
                </p>
              </div>

              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowBetDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handlePlaceBet} className="flex-1">
                  Confirm Bet
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Tips;