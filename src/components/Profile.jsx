import React, { useState } from 'react';
import { User, Settings, CreditCard, Bell, Shield, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

const Profile = () => {
  const { user, setUser } = useApp();
  const [showApiKey, setShowApiKey] = useState(false);
  const [formData, setFormData] = useState({
    email: user.email,
    betfairApiKey: '***************',
    betfairApiSecret: '***************',
    notifications: true,
    autoStaking: true,
    maxStake: '100'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    // In a real app, this would make an API call
    setUser(prev => ({ ...prev, email: formData.email }));
    alert('Profile updated successfully!');
  };

  const subscriptionTiers = [
    {
      name: 'Free',
      price: '£0',
      period: '/month',
      features: ['Basic tips', 'Limited history', 'Email support'],
      current: user.subscriptionTier === 'Free'
    },
    {
      name: 'Pro',
      price: '£19',
      period: '/month',
      features: ['Advanced AI tips', 'Real-time alerts', 'Full history', 'Priority support'],
      current: user.subscriptionTier === 'Pro'
    },
    {
      name: 'Syndicate',
      price: '£49',
      period: '/month',
      features: ['Team features', 'Advanced analytics', 'Custom strategies', 'Phone support'],
      current: user.subscriptionTier === 'Syndicate'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Profile Settings
        </h1>
        <p className="text-textSecondary">
          Manage your account and betting preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Account Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Account Information</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Current Plan
                </label>
                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 text-green-400">
                    {user.subscriptionTier} Plan
                  </span>
                  <Button variant="outline" size="sm">Change Plan</Button>
                </div>
              </div>

              <Button onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </div>
          </Card>

          {/* Betfair Integration */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Betfair Integration</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  API Key
                </label>
                <div className="relative">
                  <Input
                    type={showApiKey ? 'text' : 'password'}
                    value={formData.betfairApiKey}
                    onChange={(e) => handleInputChange('betfairApiKey', e.target.value)}
                    placeholder="Enter your Betfair API key"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-textSecondary hover:text-white"
                  >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  API Secret
                </label>
                <Input
                  type="password"
                  value={formData.betfairApiSecret}
                  onChange={(e) => handleInputChange('betfairApiSecret', e.target.value)}
                  placeholder="Enter your Betfair API secret"
                />
              </div>

              <div className="p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-400">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Your API credentials are encrypted and stored securely. 
                  They are only used to place bets on your behalf.
                </p>
              </div>

              <Button variant="outline">
                Test Connection
              </Button>
            </div>
          </Card>

          {/* Betting Preferences */}
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-green-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Betting Preferences</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Maximum Stake (£)
                </label>
                <Input
                  type="number"
                  value={formData.maxStake}
                  onChange={(e) => handleInputChange('maxStake', e.target.value)}
                  placeholder="Enter maximum stake amount"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="font-medium text-white">Auto-staking</p>
                  <p className="text-sm text-textSecondary">Automatically stake based on confidence levels</p>
                </div>
                <button
                  onClick={() => handleInputChange('autoStaking', !formData.autoStaking)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.autoStaking ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.autoStaking ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="font-medium text-white">Push Notifications</p>
                  <p className="text-sm text-textSecondary">Receive alerts for new tips and market changes</p>
                </div>
                <button
                  onClick={() => handleInputChange('notifications', !formData.notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.notifications ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Subscription Plans */}
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-orange-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Subscription</h2>
            </div>

            <div className="space-y-4">
              {subscriptionTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-4 rounded-lg border transition-all ${
                    tier.current
                      ? 'border-blue-500/50 bg-blue-600/10'
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">{tier.name}</h3>
                    {tier.current && (
                      <span className="px-2 py-1 text-xs font-medium bg-blue-600/20 text-blue-400 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-baseline space-x-1 mb-3">
                    <span className="text-2xl font-bold text-white">{tier.price}</span>
                    <span className="text-textSecondary text-sm">{tier.period}</span>
                  </div>

                  <ul className="space-y-1 mb-4">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="text-sm text-textSecondary">
                        • {feature}
                      </li>
                    ))}
                  </ul>

                  {!tier.current && (
                    <Button variant="outline" size="sm" className="w-full">
                      Upgrade
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Account Stats */}
          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Account Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-textSecondary">Member since</span>
                <span className="text-white">Jan 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Total bets</span>
                <span className="text-white">{user.balance}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Win rate</span>
                <span className="text-green-400">{user.winRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Total P&L</span>
                <span className={user.totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {user.totalPnL >= 0 ? '+' : ''}£{user.totalPnL}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;