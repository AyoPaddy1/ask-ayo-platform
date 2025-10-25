'use client';

import { Chrome, Trophy, Zap, Users, TrendingUp, BookOpen, Download, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <span className="text-2xl font-bold text-white">Ask AYO</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#extension" className="text-white/80 hover:text-white transition-colors">Extension</a>
              <a href="#quiz" className="text-white/80 hover:text-white transition-colors">Quiz Game</a>
              <a href="#community" className="text-white/80 hover:text-white transition-colors">Community</a>
              <button className="bg-white text-purple-900 px-6 py-2 rounded-full font-semibold hover:bg-purple-50 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm mb-8">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>Only 1 in 3 adults worldwide are financially literate. We're changing that.</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
              Ask AYO
            </h1>
            
            <p className="text-3xl md:text-4xl text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text font-bold mb-12">
              Invest in learning
            </p>
            
            <p className="text-lg md:text-xl text-white/70 mb-16 max-w-2xl mx-auto">
              Master financial literacy through gamified learning. Chrome extension, daily quizzes, and a community of 10,000+ investors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/download" className="group bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-all flex items-center gap-2 shadow-2xl hover:shadow-purple-500/50">
                <Chrome className="w-5 h-5" />
                Download Extension
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/quiz" className="bg-purple-700/50 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700/70 transition-colors border border-white/20">
                Try Daily Quiz
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 mt-12 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>2 min/day</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-5xl mx-auto">
            {[
              { number: '10K+', label: 'Active Learners' },
              { number: '500+', label: 'Terms Explained' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '2 min', label: 'Daily Commitment' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chrome Extension Section */}
      <section id="extension" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-500/20 px-4 py-2 rounded-full text-purple-200 text-sm mb-6">
                <Chrome className="w-4 h-4" />
                <span>Chrome Extension</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Jargon? Solved.
              </h2>
              
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Reading Bloomberg but Googling every third word? We've all been there. Ask AYO translates 500+ financial terms into plain English—right where you're reading. Double-click any term, get instant explanations. No tabs, no confusion, no BS. Just you, finally understanding what "EBITDA" actually means.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-white font-semibold">Instant clarity</div>
                    <div className="text-white/60">Highlight any term, understand in seconds</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-white font-semibold">Learn while you read</div>
                    <div className="text-white/60">No separate study sessions required</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-white font-semibold">500+ terms</div>
                    <div className="text-white/60">From 'bull market' to 'yield curve inversion'</div>
                  </div>
                </div>
              </div>
              
              <div className="inline-flex items-center gap-2 bg-purple-500/20 px-4 py-2 rounded-full text-purple-200 text-sm mb-6">
                <Chrome className="w-4 h-4" />
                <span>Chrome Extension</span>
              </div>
              
                <button className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-500 hover:to-indigo-500 transition-all flex items-center gap-2 shadow-xl">
                <Download className="w-5 h-5" />
                Add to Chrome - It's Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">💡</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900 mb-1">P/E Ratio</div>
                      <button className="text-xs text-gray-500 hover:text-gray-700">×</button>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm text-gray-700">
                    <p><strong>What it is:</strong> How expensive a stock is compared to its profits. Stock price ÷ earnings per share.</p>
                    <p><strong>Why it matters:</strong> Think of it like paying $28 for every $1 of annual profit. Higher P/E usually means investors expect high growth.</p>
                    <p className="text-xs text-gray-500">💡 Real talk: Don't use P/E alone. Compare it to competitors in the same industry.</p>
                  </div>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                ✓ Free Forever
              </div>
              <div className="absolute -bottom-4 -left-4 bg-purple-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                500+ Terms
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Quiz Section */}
      <section id="quiz" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full text-yellow-200 text-sm mb-6">
              <Trophy className="w-4 h-4" />
              <span>Daily Investment Quiz</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              5 questions. 2 minutes. Smarter every day.
            </h2>
            
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              You spend 2 minutes scrolling. Spend 2 minutes learning instead. Daily quizzes on jargon, headlines, companies, myths, and real-world scenarios. Earn badges, climb leaderboards, build streaks. 10,000+ investors already playing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: '📚',
                title: 'Jargon Buster',
                description: 'Learn financial terms in plain English',
                example: '"What does EBITDA mean?"'
              },
              {
                icon: '📰',
                title: 'Headline Decoder',
                description: 'Connect news to financial concepts',
                example: '"GameStop jumps 40% - what does it mean?"'
              },
              {
                icon: '🔍',
                title: 'Company Detective',
                description: 'Understand business models',
                example: '"How does Netflix make money?"'
              }
            ].map((type, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{type.title}</h3>
                <p className="text-white/70 mb-3">{type.description}</p>
                <p className="text-sm text-purple-300 italic">{type.example}</p>
              </div>
            ))}
          </div>

          {/* Sample Quiz Card */}
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold">Today's Challenge #247</div>
                  <div className="text-white/60 text-sm">Jargon Buster Monday</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">🔥 7</div>
                <div className="text-white/60 text-sm">day streak</div>
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-6 mb-6">
              <div className="text-white/60 text-sm mb-3">Question 1 of 5</div>
              <h3 className="text-xl font-bold text-white mb-4">
                What does "P/E ratio" stand for?
              </h3>
              <div className="space-y-3">
                {[
                  'Price-to-Earnings ratio',
                  'Profit-to-Equity ratio',
                  'Portfolio-to-Expense ratio',
                  'None of the above'
                ].map((option, i) => (
                  <button
                    key={i}
                    className="w-full text-left bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg p-4 text-white transition-colors"
                  >
                    <span className="font-semibold mr-3">{String.fromCharCode(65 + i)}.</span>
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-white/60 text-sm">
              <div>⏱️ 2 min remaining</div>
              <div>📊 247 players today</div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-orange-400 transition-all shadow-xl">
              Start Today's Challenge
            </button>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 px-4 py-2 rounded-full text-blue-200 text-sm mb-6">
              <Users className="w-4 h-4" />
              <span>Community</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Where "dumb questions" make you rich
            </h2>
            
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Reddit's r/wallstreetbets taught you memes. We'll teach you money. Ask questions without getting roasted. Share wins without humble-bragging. Learn from people who started exactly where you are. From "How do I open a Roth IRA?" to "Is now a good time to buy?"—real questions, real answers, real people.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Daily Challenges',
                description: 'New quiz posted every day at 9 AM ET',
                icon: '📅'
              },
              {
                title: 'Leaderboards',
                description: 'Compete for top spot and bragging rights',
                icon: '🏆'
              },
              {
                title: 'Community Quizzes',
                description: 'Create and share your own questions',
                icon: '✍️'
              },
              {
                title: 'Ask Anything',
                description: 'No dumb questions, only learning',
                icon: '💬'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-50 transition-colors">
              Join r/AskAYO
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">What learners are saying</h2>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-white/60">4.9/5 from 2,000+ reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah, 24',
                text: 'Finally understand what P/E ratio means! This extension saved me so much time.',
                avatar: '👩'
              },
              {
                name: 'Mike, 28',
                text: 'The daily quiz is addictive. 30-day streak and counting! 🔥',
                avatar: '👨'
              },
              {
                name: 'Jessica, 22',
                text: 'No more feeling stupid when reading Bloomberg. Ask AYO explains everything.',
                avatar: '👩‍🦰'
              }
            ].map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-2xl">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{review.name}</div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-white/80">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to master investing?
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Join 10,000+ people learning financial literacy the fun way.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 px-8 py-4 rounded-full font-bold hover:from-yellow-300 hover:to-orange-400 transition-all">
              Get Started Free
            </button>
          </div>

          <p className="text-white/50 text-sm">
            No credit card required. Free forever. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-lg">💡</span>
                </div>
                <span className="text-xl font-bold text-white">Ask AYO</span>
              </div>
              <p className="text-white/60 text-sm">
                Making financial literacy accessible, engaging, and fun for everyone.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Chrome Extension</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Daily Quiz</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Premium</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © 2025 Ask AYO. All rights reserved.
            </p>
            <p className="text-white/50 text-sm">
              ⚠️ Educational content only. Not financial advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

