'use client';

import { useState } from 'react';
import { Trophy, Medal, Flame, TrendingUp, Crown, Award, Home } from 'lucide-react';
import Link from 'next/link';

// Sample leaderboard data
const leaderboardData = {
  daily: [
    { rank: 1, username: 'InvestorSarah', score: 50, streak: 15, level: 24, avatar: '👩' },
    { rank: 2, username: 'StockMike92', score: 50, streak: 7, level: 18, avatar: '👨' },
    { rank: 3, username: 'FinanceQueen', score: 45, streak: 30, level: 32, avatar: '👸' },
    { rank: 4, username: 'MarketMaven', score: 45, streak: 12, level: 21, avatar: '🧑' },
    { rank: 5, username: 'BullRunner', score: 40, streak: 5, level: 15, avatar: '🐂' },
    { rank: 6, username: 'DividendKing', score: 40, streak: 45, level: 38, avatar: '👑' },
    { rank: 7, username: 'TechInvestor', score: 35, streak: 3, level: 12, avatar: '💻' },
    { rank: 8, username: 'ValueHunter', score: 35, streak: 22, level: 27, avatar: '🔍' },
    { rank: 9, username: 'GrowthGuru', score: 30, streak: 8, level: 16, avatar: '📈' },
    { rank: 10, username: 'IndexFund_Pro', score: 30, streak: 60, level: 42, avatar: '📊' },
  ],
  weekly: [
    { rank: 1, username: 'DividendKing', score: 315, streak: 45, level: 38, avatar: '👑' },
    { rank: 2, username: 'FinanceQueen', score: 305, streak: 30, level: 32, avatar: '👸' },
    { rank: 3, username: 'InvestorSarah', score: 290, streak: 15, level: 24, avatar: '👩' },
    { rank: 4, username: 'IndexFund_Pro', score: 280, streak: 60, level: 42, avatar: '📊' },
    { rank: 5, username: 'ValueHunter', score: 270, streak: 22, level: 27, avatar: '🔍' },
    { rank: 6, username: 'MarketMaven', score: 265, streak: 12, level: 21, avatar: '🧑' },
    { rank: 7, username: 'StockMike92', score: 250, streak: 7, level: 18, avatar: '👨' },
    { rank: 8, username: 'GrowthGuru', score: 240, streak: 8, level: 16, avatar: '📈' },
    { rank: 9, username: 'BullRunner', score: 230, streak: 5, level: 15, avatar: '🐂' },
    { rank: 10, username: 'TechInvestor', score: 220, streak: 3, level: 12, avatar: '💻' },
  ],
  allTime: [
    { rank: 1, username: 'IndexFund_Pro', score: 12450, streak: 60, level: 42, avatar: '📊' },
    { rank: 2, username: 'DividendKing', score: 11200, streak: 45, level: 38, avatar: '👑' },
    { rank: 3, username: 'FinanceQueen', score: 9800, streak: 30, level: 32, avatar: '👸' },
    { rank: 4, username: 'ValueHunter', score: 8500, streak: 22, level: 27, avatar: '🔍' },
    { rank: 5, username: 'InvestorSarah', score: 7200, streak: 15, level: 24, avatar: '👩' },
    { rank: 6, username: 'MarketMaven', score: 6800, streak: 12, level: 21, avatar: '🧑' },
    { rank: 7, username: 'StockMike92', score: 5900, streak: 7, level: 18, avatar: '👨' },
    { rank: 8, username: 'GrowthGuru', score: 5200, streak: 8, level: 16, avatar: '📈' },
    { rank: 9, username: 'BullRunner', score: 4800, streak: 5, level: 15, avatar: '🐂' },
    { rank: 10, username: 'TechInvestor', score: 4200, streak: 3, level: 12, avatar: '💻' },
  ],
  streaks: [
    { rank: 1, username: 'IndexFund_Pro', score: 12450, streak: 60, level: 42, avatar: '📊' },
    { rank: 2, username: 'DividendKing', score: 11200, streak: 45, level: 38, avatar: '👑' },
    { rank: 3, username: 'FinanceQueen', score: 9800, streak: 30, level: 32, avatar: '👸' },
    { rank: 4, username: 'ValueHunter', score: 8500, streak: 22, level: 27, avatar: '🔍' },
    { rank: 5, username: 'InvestorSarah', score: 7200, streak: 15, level: 24, avatar: '👩' },
    { rank: 6, username: 'MarketMaven', score: 6800, streak: 12, level: 21, avatar: '🧑' },
    { rank: 7, username: 'GrowthGuru', score: 5200, streak: 8, level: 16, avatar: '📈' },
    { rank: 8, username: 'StockMike92', score: 5900, streak: 7, level: 18, avatar: '👨' },
    { rank: 9, username: 'BullRunner', score: 4800, streak: 5, level: 15, avatar: '🐂' },
    { rank: 10, username: 'TechInvestor', score: 4200, streak: 3, level: 12, avatar: '💻' },
  ]
};

const currentUser = {
  username: 'You',
  dailyRank: 24,
  weeklyRank: 18,
  allTimeRank: 156,
  streakRank: 42,
  score: 25,
  streak: 7,
  level: 14
};

type LeaderboardType = 'daily' | 'weekly' | 'allTime' | 'streaks';

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<LeaderboardType>('daily');

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-300" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-orange-400" />;
    return <span className="text-white/60 font-bold">#{rank}</span>;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-orange-500';
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-400';
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600';
    return 'bg-white/10';
  };

  const currentData = leaderboardData[activeTab];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <span className="text-2xl font-bold text-white">Ask AYO</span>
            </div>
          </Link>
          <Link href="/">
            <button className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2">
              <Home className="w-5 h-5" />
              Home
            </button>
          </Link>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full text-yellow-200 text-sm mb-6">
            <Trophy className="w-4 h-4" />
            <span>Leaderboards</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">Hall of Fame</h1>
          <p className="text-xl text-white/70">Compete with 10,000+ learners worldwide</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {[
            { key: 'daily', label: 'Today', icon: TrendingUp },
            { key: 'weekly', label: 'This Week', icon: Trophy },
            { key: 'allTime', label: 'All-Time', icon: Crown },
            { key: 'streaks', label: 'Longest Streaks', icon: Flame }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as LeaderboardType)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900'
                  : 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
          {/* 2nd Place */}
          <div className="flex flex-col items-center pt-12">
            <div className="relative mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-3xl border-4 border-white/20">
                {currentData[1].avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center border-2 border-purple-900">
                <span className="text-sm font-bold text-purple-900">2</span>
              </div>
            </div>
            <div className="text-white font-bold text-lg mb-1">{currentData[1].username}</div>
            <div className="text-yellow-400 font-bold text-2xl mb-2">{currentData[1].score}</div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>{currentData[1].streak}</span>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-4xl border-4 border-white/30 shadow-2xl shadow-yellow-500/50">
                {currentData[0].avatar}
              </div>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Crown className="w-8 h-8 text-yellow-400" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center border-2 border-purple-900">
                <span className="text-lg font-bold text-purple-900">1</span>
              </div>
            </div>
            <div className="text-white font-bold text-xl mb-1">{currentData[0].username}</div>
            <div className="text-yellow-400 font-bold text-3xl mb-2">{currentData[0].score}</div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>{currentData[0].streak}</span>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center pt-12">
            <div className="relative mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-3xl border-4 border-white/20">
                {currentData[2].avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center border-2 border-purple-900">
                <span className="text-sm font-bold text-white">3</span>
              </div>
            </div>
            <div className="text-white font-bold text-lg mb-1">{currentData[2].username}</div>
            <div className="text-yellow-400 font-bold text-2xl mb-2">{currentData[2].score}</div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>{currentData[2].streak}</span>
            </div>
          </div>
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 overflow-hidden">
          <div className="bg-white/5 px-6 py-4 border-b border-white/10">
            <div className="grid grid-cols-12 gap-4 text-white/60 text-sm font-semibold">
              <div className="col-span-1">Rank</div>
              <div className="col-span-5">Player</div>
              <div className="col-span-2 text-center">Score</div>
              <div className="col-span-2 text-center">Streak</div>
              <div className="col-span-2 text-center">Level</div>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {currentData.map((player) => (
              <div
                key={player.rank}
                className={`px-6 py-4 hover:bg-white/5 transition-colors ${
                  player.rank <= 3 ? getRankBadge(player.rank) + ' bg-opacity-10' : ''
                }`}
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1 flex items-center justify-center">
                    {getRankIcon(player.rank)}
                  </div>
                  <div className="col-span-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-xl">
                      {player.avatar}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{player.username}</div>
                      <div className="text-white/60 text-sm">Level {player.level}</div>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <div className="text-yellow-400 font-bold text-xl">{player.score}</div>
                  </div>
                  <div className="col-span-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Flame className="w-4 h-4 text-orange-500" />
                      <span className="text-white font-semibold">{player.streak}</span>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <div className="inline-flex items-center gap-1 bg-purple-500/20 px-3 py-1 rounded-full">
                      <Award className="w-4 h-4 text-purple-300" />
                      <span className="text-white font-semibold">{player.level}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Your Rank */}
        <div className="mt-8 bg-gradient-to-r from-purple-600/30 to-indigo-600/30 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <div>
                <div className="text-white font-bold text-lg">{currentUser.username}</div>
                <div className="text-white/70">Level {currentUser.level}</div>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-white/60 text-sm mb-1">Your Rank</div>
                <div className="text-yellow-400 font-bold text-2xl">
                  #{activeTab === 'daily' ? currentUser.dailyRank : 
                     activeTab === 'weekly' ? currentUser.weeklyRank :
                     activeTab === 'streaks' ? currentUser.streakRank :
                     currentUser.allTimeRank}
                </div>
              </div>
              <div className="text-center">
                <div className="text-white/60 text-sm mb-1">Score</div>
                <div className="text-white font-bold text-2xl">{currentUser.score}</div>
              </div>
              <div className="text-center">
                <div className="text-white/60 text-sm mb-1">Streak</div>
                <div className="flex items-center gap-1">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="text-white font-bold text-2xl">{currentUser.streak}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/quiz">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-orange-400 transition-all shadow-xl">
              Play Today's Challenge
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

