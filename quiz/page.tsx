'use client';

import { useState, useEffect } from 'react';
import { Trophy, Flame, Clock, Users, ArrowRight, CheckCircle2, XCircle, Target, Zap, Star, Sparkles, Award, TrendingUp, Gift, ChevronRight, Home, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { getUserProgress, updateProgressAfterQuiz, getXPProgress, getQuizState, saveQuizState, clearQuizState, type QuizResult, type QuizState } from '@/lib/quizStorage';

// Sample Phase 0 quiz data
const quizData = {
  id: 0,
  phase: 0,
  phase_name: 'Onboarding',
  badge: 'Ayo Explorer',
  date: 'October 25, 2025',
  theme: 'Getting Started',
  questions: [
    {
      id: 'P0_Q1',
      skill: 'intro',
      difficulty: 'easy',
      xp_reward: 10,
      question: 'What is investing?',
      options: [
        'Putting money in a savings account',
        'Buying assets that can grow in value over time',
        'Gambling on stocks',
        'Saving cash under your mattress'
      ],
      correctAnswer: 1,
      explanation: {
        simple: 'Investing means buying assets (stocks, bonds, real estate) that can increase in value and generate income.',
        detailed: 'Unlike saving (which keeps money safe but earns little), investing puts your money to work to grow wealth over time.',
        realTalk: 'Think of it like planting seeds. Saving is storing seeds. Investing is planting them to grow a tree.'
      }
    },
    {
      id: 'P0_Q2',
      skill: 'intro',
      difficulty: 'easy',
      xp_reward: 10,
      question: 'What is a stock?',
      options: [
        'A loan to a company',
        'Ownership in a company',
        'A type of savings account',
        'A government bond'
      ],
      correctAnswer: 1,
      explanation: {
        simple: 'A stock is a small piece of ownership in a company. If you own Apple stock, you own a tiny part of Apple.',
        detailed: 'Stocks give you a claim on the company profits and assets. As the company grows, your stock can become more valuable.',
        realTalk: 'Owning stock means you are a part-owner. If Apple makes $100B profit, you get a tiny slice of that pie.'
      }
    },
    {
      id: 'P0_Q3',
      skill: 'intro',
      difficulty: 'easy',
      xp_reward: 10,
      question: 'What is the relationship between risk and reward in investing?',
      options: [
        'Higher risk = higher potential reward',
        'Lower risk = higher potential reward',
        'Risk and reward are unrelated',
        'All investments have the same risk'
      ],
      correctAnswer: 0,
      explanation: {
        simple: 'Higher risk investments (like stocks) can make more money but can also lose more. Lower risk (like bonds) are safer but grow slower.',
        detailed: 'This is the fundamental trade-off in investing. You cannot get high returns without taking some risk.',
        realTalk: 'Want 10% returns? Take some risk. Want 2% returns? Play it safe. You cannot have both.'
      }
    },
    {
      id: 'P0_Q4',
      skill: 'intro',
      difficulty: 'easy',
      xp_reward: 10,
      question: 'Why is time important in investing?',
      options: [
        'You need to check your portfolio every day',
        'Compound interest grows your money over time',
        'Older people cannot invest',
        'Time does not matter'
      ],
      correctAnswer: 1,
      explanation: {
        simple: 'The longer you invest, the more your money can grow through compound interest (earning returns on your returns).',
        detailed: 'Time is your biggest advantage. Starting early matters more than how much you invest.',
        realTalk: '$100/month from age 25-65 beats $500/month from age 45-65. Start now.'
      }
    },
    {
      id: 'P0_Q5',
      skill: 'intro',
      difficulty: 'easy',
      xp_reward: 10,
      question: 'What does "do not put all your eggs in one basket" mean in investing?',
      options: [
        'Only buy one stock',
        'Spread your money across different investments',
        'Never invest in stocks',
        'Keep all your money in cash'
      ],
      correctAnswer: 1,
      explanation: {
        simple: 'Diversification means owning many different investments so if one fails, you do not lose everything.',
        detailed: 'If you own 100 stocks and 1 goes bankrupt, you lose 1%. If you own 1 stock and it goes bankrupt, you lose 100%.',
        realTalk: 'Diversification is the only free lunch in investing. Reduce risk without reducing returns.'
      }
    }
  ]
};



// Daily quests
const dailyQuests = [
  { id: 1, name: 'Triple Threat', description: 'Complete 1 Jargon + 1 Headline + 1 Scenario', progress: 1, total: 3, xp: 50, completed: false },
  { id: 2, name: 'Perfect Score', description: 'Get 5/5 on any quiz', progress: 0, total: 1, xp: 50, completed: false },
  { id: 3, name: 'Helper', description: 'Answer 1 community question', progress: 0, total: 1, xp: 50, completed: false }
];

// Generate sparkle positions once (outside component to prevent hydration errors)
const sparklePositions = Array.from({ length: 30 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 5}s`,
  animationDuration: `${5 + Math.random() * 5}s`
}));

export default function QuizPageGamified() {
  // Load user progress from localStorage
  const [userProgress, setUserProgress] = useState(() => getUserProgress());
  
  // Load saved quiz state if available
  const savedState = typeof window !== 'undefined' ? getQuizState(quizData.phase) : null;
  
  const [currentQuestion, setCurrentQuestion] = useState(savedState?.currentQuestion ?? 0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(savedState?.answers ?? Array(quizData.questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(savedState?.timeLeft ?? 120);
  const [showConfetti, setShowConfetti] = useState(false);
  const [xpGained, setXpGained] = useState(0);
  const [showXpAnimation, setShowXpAnimation] = useState(false);
  const [showQuestPanel, setShowQuestPanel] = useState(false);
  const [quizStartTime] = useState(savedState?.quizStartTime ?? Date.now());
  const [isMounted, setIsMounted] = useState(false);

  // Only render sparkles on client to avoid hydration errors
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Save quiz state to localStorage whenever it changes
  useEffect(() => {
    if (!showResults && isMounted) {
      const state: QuizState = {
        currentQuestion,
        answers,
        timeLeft,
        quizStartTime,
        phase: quizData.phase
      };
      saveQuizState(state);
    }
  }, [currentQuestion, answers, timeLeft, showResults, isMounted, quizStartTime]);

  // Timer
  useEffect(() => {
    if (!isAnswered && !showResults && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, isAnswered, showResults]);

  const handleAnswer = (index: number) => {
    if (!isAnswered) {
      setSelectedAnswer(index);
    }
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);
    setIsAnswered(true);

    // XP animation
    const question = quizData.questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    if (isCorrect) {
      const xp = question.xp_reward + (userProgress.currentStreak > 0 ? 10 : 0);
      setXpGained(xp);
      setShowXpAnimation(true);
      setTimeout(() => setShowXpAnimation(false), 2000);
      
      // Confetti for correct answer
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(120);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    return answers.filter((answer, index) => answer === quizData.questions[index].correctAnswer).length;
  };

  const calculateXP = () => {
    return answers.reduce((total: number, answer, index) => {
      if (answer === quizData.questions[index].correctAnswer) {
        return total + quizData.questions[index].xp_reward + 10; // +10 for streak bonus
      }
      return total;
    }, 0);
  };

  // Confetti component
  const Confetti = () => (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${2 + Math.random()}s`
          }}
        />
      ))}
    </div>
  );

  // Floating sparkles - only render on client
  const FloatingSparkles = () => {
    if (!isMounted) return null;
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparklePositions.map((style, i) => (
          <Sparkles
            key={i}
            className="absolute text-yellow-300/30 animate-float"
            size={16}
            style={style}
          />
        ))}
      </div>
    );
  };

  if (showResults) {
    const score = calculateScore();
    const totalXP = calculateXP();
    const percentage = Math.round((score / quizData.questions.length) * 100);
    const isPerfect = score === quizData.questions.length;
    
    // Save progress on first render of results
    useEffect(() => {
      const quizResult: QuizResult = {
        date: new Date().toISOString().split('T')[0],
        phase: quizData.phase,
        score,
        totalQuestions: quizData.questions.length,
        xpEarned: totalXP,
        timeSpent: Math.round((Date.now() - quizStartTime) / 1000)
      };
      
      const updatedProgress = updateProgressAfterQuiz(userProgress, quizResult);
      setUserProgress(updatedProgress);
    }, []); // Run once when results are shown

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-4 md:p-8 relative overflow-hidden">
        <FloatingSparkles />
        {isPerfect && <Confetti />}

        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-4">
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Results Card */}
        <div className="max-w-4xl mx-auto">
          {/* Trophy Animation */}
          <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-block p-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-6 animate-bounce shadow-2xl shadow-yellow-500/50">
              <Trophy className="w-24 h-24 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              {isPerfect ? 'PERFECT! 🎉' : score >= 4 ? 'AMAZING! 🌟' : score >= 3 ? 'GREAT JOB! 💪' : 'KEEP LEARNING! 📈'}
            </h1>
            <p className="text-3xl text-white/80 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              You scored <span className="font-bold text-yellow-400 text-5xl">{score}/{quizData.questions.length}</span>
            </p>
            <p className="text-xl text-white/60 mt-2 animate-in fade-in duration-1000 delay-400">
              That&apos;s {percentage}% - {isPerfect ? 'Absolutely legendary! 🏆' : score >= 4 ? "You're crushing it! 💪" : score >= 3 ? 'Solid work! Keep learning! 📈' : 'Every expert started here! 🚀'}
            </p>
          </div>

          {/* XP Gained */}
          <div className="bg-gradient-to-r from-green-500/30 to-emerald-500/30 backdrop-blur-sm rounded-3xl p-8 border-2 border-green-400/50 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-1">+{totalXP} XP</div>
                  <div className="text-white/70 text-lg">Experience earned!</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-400">{userProgress.xp + totalXP}/{(userProgress.level + 1) * 500}</div>
                <div className="text-white/60">To Level {userProgress.level + 1}</div>
              </div>
            </div>
            <div className="mt-4 bg-white/10 rounded-full h-4 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-1000 animate-shimmer"
                style={{ width: `${((userProgress.xp + totalXP) / ((userProgress.level + 1) * 500)) * 100}%` }}
              />
            </div>
          </div>

          {/* Badge Progress */}
          <div className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 backdrop-blur-sm rounded-3xl p-8 border-2 border-purple-400/50 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-600">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <Award className="w-12 h-12 text-yellow-400" />
                <div>
                  <div className="text-2xl font-bold text-white">Ayo Explorer Progress</div>
                  <div className="text-white/70">Complete 10 questions to unlock badge</div>
                </div>
              </div>
              <div className="text-4xl font-bold text-yellow-400">{score}/10</div>
            </div>
            <div className="bg-white/10 rounded-full h-4 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-1000"
                style={{ width: `${(score / 10) * 100}%` }}
              />
            </div>
            {score >= 7 && (
              <div className="mt-4 text-center text-yellow-400 font-bold animate-pulse">
                🎉 Badge unlocked! Check your profile!
              </div>
            )}
          </div>

          {/* Streak Update */}
          <div className="bg-gradient-to-r from-orange-500/30 to-red-500/30 backdrop-blur-sm rounded-3xl p-8 border-2 border-orange-400/50 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl shadow-orange-500/50">
                  <Flame className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-1">{userProgress.currentStreak + 1} Day Streak! 🔥</div>
                  <div className="text-white/70 text-lg">You&apos;re on fire! Come back tomorrow!</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-yellow-400 animate-bounce">+{score * 10}</div>
                <div className="text-white/60">Points earned</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-800">
            <Link 
              href="/quiz" 
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl shadow-purple-500/50 flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-6 h-6" />
              Next Challenge
            </Link>
            <Link 
              href="/dashboard" 
              className="flex-1 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform border-2 border-white/20 flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-6 h-6" />
              View Progress
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const question = quizData.questions[currentQuestion];
  const isCorrect = isAnswered && selectedAnswer === question.correctAnswer;
  const isWrong = isAnswered && selectedAnswer !== question.correctAnswer;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-4 md:p-8 relative overflow-hidden">
      <FloatingSparkles />
      {showConfetti && <Confetti />}

      {/* XP Gain Animation */}
      {showXpAnimation && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-in fade-in zoom-in duration-500">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-12 py-6 rounded-3xl shadow-2xl text-4xl font-bold">
            +{xpGained} XP! ⚡
          </div>
        </div>
      )}

      {/* Header with User Stats */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white transition-colors">
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <button
            onClick={() => setShowQuestPanel(!showQuestPanel)}
            className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg flex items-center gap-2"
          >
            <Gift className="w-5 h-5" />
            Daily Quests
          </button>
        </div>

        {/* User Progress Bar */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border-2 border-white/20 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {userProgress.level}
              </div>
              <div>
                <div className="text-white font-bold text-xl">Investor</div>
                <div className="text-white/60">Level {userProgress.level}</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  {userProgress.xp}
                </div>
                <div className="text-white/60 text-sm">XP</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 flex items-center gap-2 animate-pulse">
                  <Flame className="w-6 h-6" />
                  {userProgress.currentStreak}
                </div>
                <div className="text-white/60 text-sm">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  {userProgress.badges.length}/20
                </div>
                <div className="text-white/60 text-sm">Badges</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-500 animate-shimmer"
              style={{ width: `${(userProgress.xp % 500 / 500) * 100}%` }}
            />
          </div>
          <div className="text-white/60 text-sm mt-2 text-right">
            {(userProgress.level + 1) * 500 - userProgress.xp} XP to Level {userProgress.level + 1}
          </div>
        </div>

        {/* Daily Quests Panel - Improved Modal Design */}
        {showQuestPanel && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-in fade-in duration-300"
              onClick={() => setShowQuestPanel(false)}
            />
            
            {/* Modal */}
            <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-50 animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl shadow-purple-500/20">
                {/* Header with Close Button */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl font-bold text-white flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Gift className="w-6 h-6 text-white" />
                    </div>
                    Daily Quests
                  </h3>
                  <button
                    onClick={() => setShowQuestPanel(false)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110 group"
                  >
                    <XCircle className="w-6 h-6 text-white/60 group-hover:text-white transition-colors" />
                  </button>
                </div>
                
                <p className="text-white/70 mb-6 text-lg">Complete daily challenges to earn bonus XP and unlock achievements!</p>
                {/* Quest Cards */}
                <div className="space-y-4">
                  {dailyQuests.map((quest, index) => (
                    <div 
                      key={quest.id} 
                      className="bg-gradient-to-r from-white/10 to-white/5 rounded-2xl p-5 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl animate-in fade-in slide-in-from-left duration-500"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <div className="text-white font-bold text-lg mb-1">{quest.name}</div>
                          <div className="text-white/60 text-sm">{quest.description}</div>
                        </div>
                        <div className="ml-4 px-4 py-2 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 rounded-xl">
                          <div className="text-yellow-400 font-bold text-xl">+{quest.xp}</div>
                          <div className="text-yellow-400/70 text-xs text-center">XP</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-white/10 rounded-full h-3 overflow-hidden shadow-inner">
                          <div 
                            className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 rounded-full transition-all duration-500 shadow-lg shadow-yellow-500/50"
                            style={{ width: `${(quest.progress / quest.total) * 100}%` }}
                          />
                        </div>
                        <div className="text-white/80 text-sm font-semibold min-w-[3rem] text-right">
                          {quest.progress}/{quest.total}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Quiz Content */}
      <div className="max-w-4xl mx-auto">
        {/* Quiz Header */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8 border-2 border-white/20 animate-in fade-in slide-in-from-top duration-500">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center animate-bounce">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">{quizData.badge}</h2>
                  <p className="text-white/70">Phase {quizData.phase}: {quizData.phase_name}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className={`text-3xl font-bold ${timeLeft < 30 ? 'text-red-400 animate-pulse' : 'text-white'} flex items-center gap-2`}>
                  <Clock className="w-6 h-6" />
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
                <div className="text-white/60 text-sm">Time Left</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-white/10 rounded-full h-4 overflow-hidden mb-4">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-500 animate-shimmer"
              style={{ width: `${((currentQuestion + 1) / quizData.questions.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-white/60 text-sm">
            <span>Question {currentQuestion + 1} of {quizData.questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / quizData.questions.length) * 100)}% Complete</span>
          </div>
        </div>

        {/* Stats Cards - Improved Design */}
        <div className="grid grid-cols-3 gap-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
          {[
            { label: 'Progress', value: `${currentQuestion + 1}/${quizData.questions.length}`, icon: Target, gradient: 'from-purple-500 to-pink-500', iconBg: 'from-purple-400 to-pink-400' },
            { label: 'XP Reward', value: `+${question.xp_reward}`, icon: Zap, gradient: 'from-yellow-500 to-orange-500', iconBg: 'from-yellow-400 to-orange-400' },
            { label: 'Difficulty', value: question.difficulty, icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500', iconBg: 'from-blue-400 to-cyan-400' }
          ].map((stat, i) => (
            <div 
              key={i} 
              className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-sm rounded-2xl p-5 border-2 border-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl group"
              style={{ animationDelay: `${(i + 3) * 100}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.iconBg} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">{stat.label}</div>
                  <div className="text-white font-bold text-xl">{stat.value}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Question Card */}
        <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-sm rounded-3xl p-10 border-2 border-white/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500 hover:border-white/40 transition-all">
          <h3 className="text-3xl font-bold text-white mb-8 leading-relaxed">
            {question.question}
          </h3>

          <div className="space-y-4">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === question.correctAnswer;
              const showCorrect = isAnswered && isCorrectOption;
              const showWrong = isAnswered && isSelected && !isCorrectOption;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isAnswered}
                  className={`w-full text-left p-6 rounded-2xl font-medium text-lg transition-all duration-300 border-2 ${
                    showCorrect
                      ? 'bg-green-500/30 border-green-400 text-white scale-105 shadow-2xl shadow-green-500/50'
                      : showWrong
                      ? 'bg-red-500/30 border-red-400 text-white animate-shake'
                      : isSelected
                      ? 'bg-white/30 border-white text-white scale-105 shadow-xl'
                      : 'bg-white/10 border-white/20 text-white/90 hover:bg-white/20 hover:border-white/40 hover:scale-105'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      showCorrect ? 'bg-green-500' : showWrong ? 'bg-red-500' : 'bg-white/20'
                    }`}>
                      {showCorrect ? '✓' : showWrong ? '✗' : String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Submit/Next Button */}
          <div className="mt-8">
            {!isAnswered ? (
              <button
                onClick={submitAnswer}
                disabled={selectedAnswer === null}
                className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 ${
                  selectedAnswer === null
                    ? 'bg-white/10 text-white/50 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105 shadow-2xl shadow-purple-500/50'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-2xl shadow-green-500/50 flex items-center justify-center gap-2"
              >
                {currentQuestion < quizData.questions.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="w-6 h-6" />
                  </>
                ) : (
                  <>
                    See Results
                    <Trophy className="w-6 h-6" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Explanation */}
          {isAnswered && (
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 animate-in fade-in slide-in-from-bottom duration-500">
              <div className="flex items-start gap-3 mb-4">
                <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-xl mb-2">Explanation</h4>
                  <p className="text-white/90 mb-4 leading-relaxed">{question.explanation.simple}</p>
                  <p className="text-white/80 mb-4 leading-relaxed">{question.explanation.detailed}</p>
                  <div className="bg-yellow-500/20 border-l-4 border-yellow-400 p-4 rounded-r-xl">
                    <p className="text-yellow-100 font-medium leading-relaxed">
                      💡 Real Talk: {question.explanation.realTalk}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
}

