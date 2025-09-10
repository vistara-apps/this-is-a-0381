import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: '1',
    email: 'demo@betsmart.ai',
    subscriptionTier: 'Pro',
    balance: 2450.75,
    totalPnL: 184.50,
    winRate: 68.5
  });

  const [tips, setTips] = useState([
    {
      id: '1',
      raceId: 'race-1',
      raceName: 'Kempton Park 3:20',
      selection: 'Thunder Bolt',
      probability: 0.75,
      confidenceScore: 85,
      odds: 3.5,
      status: 'active',
      generatedAt: new Date().toISOString(),
      source: 'AI'
    },
    {
      id: '2',
      raceId: 'race-2',
      raceName: 'Newmarket 4:15',
      selection: 'Royal Charger',
      probability: 0.68,
      confidenceScore: 78,
      odds: 4.2,
      status: 'active',
      generatedAt: new Date().toISOString(),
      source: 'AI'
    },
    {
      id: '3',
      raceId: 'race-3',
      raceName: 'Ascot 5:00',
      selection: 'Swift Arrow',
      probability: 0.71,
      confidenceScore: 82,
      odds: 2.8,
      status: 'active',
      generatedAt: new Date().toISOString(),
      source: 'AI'
    }
  ]);

  const [bets, setBets] = useState([
    {
      id: '1',
      raceId: 'race-1',
      raceName: 'Kempton Park 2:45',
      selection: 'Lightning Strike',
      stake: 50,
      odds: 3.2,
      placedAt: new Date(Date.now() - 3600000).toISOString(),
      outcome: 'Win',
      pnl: 110
    },
    {
      id: '2',
      raceId: 'race-2',
      raceName: 'York 3:30',
      selection: 'Storm Chaser',
      stake: 25,
      odds: 2.5,
      placedAt: new Date(Date.now() - 7200000).toISOString(),
      outcome: 'Loss',
      pnl: -25
    },
    {
      id: '3',
      raceId: 'race-3',
      raceName: 'Cheltenham 4:20',
      selection: 'Golden Eagle',
      stake: 75,
      odds: 4.0,
      placedAt: new Date(Date.now() - 10800000).toISOString(),
      outcome: 'Win',
      pnl: 225
    }
  ]);

  const [alerts, setAlerts] = useState([
    {
      id: '1',
      type: 'odds_change',
      message: 'Thunder Bolt odds moved from 3.2 to 3.5',
      timestamp: new Date().toISOString(),
      read: false
    },
    {
      id: '2',
      type: 'new_tip',
      message: 'New high-confidence tip available for Newmarket 4:15',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      read: false
    }
  ]);

  const placeBet = (tipId, stake) => {
    const tip = tips.find(t => t.id === tipId);
    if (!tip) return false;

    const newBet = {
      id: Date.now().toString(),
      raceId: tip.raceId,
      raceName: tip.raceName,
      selection: tip.selection,
      stake: parseFloat(stake),
      odds: tip.odds,
      placedAt: new Date().toISOString(),
      outcome: 'Pending',
      pnl: 0
    };

    setBets(prev => [newBet, ...prev]);
    setUser(prev => ({ ...prev, balance: prev.balance - parseFloat(stake) }));
    return true;
  };

  const markAlertAsRead = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  };

  const value = {
    user,
    setUser,
    tips,
    setTips,
    bets,
    setBets,
    alerts,
    setAlerts,
    placeBet,
    markAlertAsRead
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};