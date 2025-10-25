'use client';

import { Flame, Trophy, Target, TrendingUp, Award, BookOpen, Calendar, BarChart3, Home, Download } from 'lucide-react';
import Link from 'next/link';

// Sample user data
const userData = {
  username: 'InvestorSarah',
  avatar: '👩',
  level: 24,
  xp: 7200,
  xpToNextLevel: 8000,
  streak: 15,
  longestStreak: 22,
  totalQuizzes: 156,
  correctAnswers: 623,
  totalQuestions: 780,
  accuracy: 79.9,
  rank: {
    daily: 1,
    weekly: 3,
    allTime: 5
  },
  badges: [
    { id: 1, name: 'Week Warrior', icon: '🔥', description: '7-day streak', unlocked: true },
    { id: 2, name: 'Market Maven', icon: '📈', description: '100 correct answers', unlocked: true },
    { id: 3, name: 'Diamond Hands', icon: '💎', description: '30-day streak', unlocked: false, progress: 50 },
    { id: 4, name: 'Quiz Creator', icon: '✍️', description: 'Create 5 quizzes', unlocked: false, progress: 20 },
    { id: 5, name: 'Perfect Week', icon: '🎯', description: '7 perfect scores', unlocked: true },
    { id: 6, name: 'Leaderboard Legend', icon: '🏆', description: 'Top 10 weekly', unlocked: true },
  ],
  recentActivity: [
    { date: 'Today', challenge: 247, score: 5, total: 5, accuracy: 100 },
    { date: 'Yesterday', challenge: 246, score: 4, total: 5, accuracy: 80 },
    { date: '2 days ago', challenge: 245, score: 5, total: 5, accuracy: 100 },
    { date: '3 days ago', challenge: 244, score: 4, total: 5, accuracy: 80 },
    { date: '4 days ago', challenge: 243, score: 3, total: 5, accuracy: 60 },
  ],
  sectorMastery: [
    { sector: 'Tech & Innovation', level: 'Expert', progress: 85, questions: 85 },
    { sector: 'Finance & Banking', level: 'Practitioner', progress: 60, questions: 45 },
    { sector: 'Healthcare & Biotech', level: 'Apprentice', progress: 35, questions: 28 },
    { sector: 'Energy & Sustainability', level: 'Novice', progress: 15, questions: 12 },
    { sector: 'Retail & Consumer', level: 'Practitioner', progress: 55, questions: 42 },
    { sector: 'Entertainment & Media', level: 'Apprentice', progress: 40, questions: 32 },
  ]
};

export default function DashboardPage() {
  const xpProgress = (userData.xp / userData.xpToNextLevel) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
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
          <div className="flex items-center gap-4">
            <Link href="/quiz">
              <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-6 py-3 rounded-full font-bold hover:from-yellow-300 hover:to-orange-400 transition-all">
                Today's Challenge
              </button>
            </Link>
            <Link href="/">
              <button className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2">
                <Home className="w-5 h-5" />
                Home
              </button>
            </Link>
          </div>
        </div>

        {/* Profile Header */}
        <div className="bg-gradient-to-r from-purple-600/30 to-indigo-600/30 backdrop-blur-sm rounded-3xl p-8 border border-white/20 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-5xl border-4 border-white/30">
                {userData.avatar}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{userData.username}</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-purple-500/30 px-4 py-2 rounded-full">
                    <Award className="w-5 h-5 text-purple-300" />
                    <span className="text-white font-semibold">Level {userData.level}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-orange-500/30 px-4 py-2 rounded-full">
                    <Flame className="w-5 h-5 text-orange-400" />
                    <span className="text-white font-semibold">{userData.streak} day streak</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/60 text-sm mb-1">Total XP</div>
              <div className="text-4xl font-bold text-yellow-400">{userData.xp.toLocaleString()}</div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/70 text-sm">Progress to Level {userData.level + 1}</span>
              <span className="text-white/70 text-sm">{userData.xp} / {userData.xpToNextLevel} XP</span>
            </div>
            <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-300" />
              </div>
              <span className="text-white/60 text-sm">Accuracy</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{userData.accuracy}%</div>
            <div className="text-white/60 text-sm">{userData.correctAnswers} / {userData.totalQuestions} correct</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-white/60 text-sm">Streak</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{userData.streak} days</div>
            <div className="text-white/60 text-sm">Longest: {userData.longestStreak} days</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-300" />
              </div>
              <span className="text-white/60 text-sm">Quizzes</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{userData.totalQuizzes}</div>
            <div className="text-white/60 text-sm">Challenges completed</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>
              <span className="text-white/60 text-sm">Rankings</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">#{userData.rank.daily}</div>
            <div className="text-white/60 text-sm">Daily leaderboard</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-purple-300" />
                <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
              </div>
              <div className="space-y-3">
                {userData.recentActivity.map((activity, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.accuracy === 100 ? 'bg-green-500/20' : 
                        activity.accuracy >= 80 ? 'bg-yellow-500/20' : 'bg-orange-500/20'
                      }`}>
                        <span className="text-xl">
                          {activity.accuracy === 100 ? '🎯' : activity.accuracy >= 80 ? '✅' : '📝'}
                        </span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Challenge #{activity.challenge}</div>
                        <div className="text-white/60 text-sm">{activity.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold text-lg">{activity.score}/{activity.total}</div>
                      <div className={`text-sm font-semibold ${
                        activity.accuracy === 100 ? 'text-green-400' :
                        activity.accuracy >= 80 ? 'text-yellow-400' : 'text-orange-400'
                      }`}>
                        {activity.accuracy}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sector Mastery */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="w-6 h-6 text-purple-300" />
                <h2 className="text-2xl font-bold text-white">Sector Mastery</h2>
              </div>
              <div className="space-y-4">
                {userData.sectorMastery.map((sector, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-white font-semibold">{sector.sector}</div>
                        <div className="text-white/60 text-sm">{sector.level} • {sector.questions} questions</div>
                      </div>
                      <div className="text-purple-300 font-bold">{sector.progress}%</div>
                    </div>
                    <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500"
                        style={{ width: `${sector.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Badges */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-purple-300" />
                <h2 className="text-2xl font-bold text-white">Badges</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {userData.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`relative rounded-xl p-4 border-2 text-center transition-all ${
                      badge.unlocked
                        ? 'bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border-yellow-400/50 hover:scale-105'
                        : 'bg-white/5 border-white/10 opacity-50'
                    }`}
                  >
                    <div className="text-4xl mb-2">{badge.icon}</div>
                    <div className="text-white font-semibold text-sm mb-1">{badge.name}</div>
                    <div className="text-white/60 text-xs">{badge.description}</div>
                    {!badge.unlocked && badge.progress && (
                      <div className="mt-3">
                        <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                            style={{ width: `${badge.progress}%` }}
                          />
                        </div>
                        <div className="text-white/60 text-xs mt-1">{badge.progress}%</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/quiz">
                  <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-4 py-3 rounded-xl font-bold hover:from-yellow-300 hover:to-orange-400 transition-all flex items-center justify-center gap-2">
                    <Trophy className="w-5 h-5" />
                    Today's Challenge
                  </button>
                </Link>
                <Link href="/leaderboard">
                  <button className="w-full bg-white/10 text-white px-4 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    View Leaderboard
                  </button>
                </Link>
                <button className="w-full bg-white/10 text-white px-4 py-3 rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Get Extension
                </button>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="bg-gradient-to-br from-purple-600/30 to-indigo-600/30 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400/50">
              <h3 className="text-white font-bold mb-4">Your Rankings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Daily</span>
                  <span className="text-yellow-400 font-bold text-xl">#{userData.rank.daily}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Weekly</span>
                  <span className="text-yellow-400 font-bold text-xl">#{userData.rank.weekly}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70">All-Time</span>
                  <span className="text-yellow-400 font-bold text-xl">#{userData.rank.allTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

