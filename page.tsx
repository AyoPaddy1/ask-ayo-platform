'use client';

import { Chrome, Download, CheckCircle2, Zap, BookOpen, TrendingUp, Users, ArrowRight, Play, Star } from 'lucide-react';
import Link from 'next/link';

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <span className="text-2xl font-bold text-white">Ask AYO</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/#extension" className="text-white/80 hover:text-white transition-colors">Extension</Link>
              <Link href="/quiz" className="text-white/80 hover:text-white transition-colors">Quiz Game</Link>
              <Link href="/#community" className="text-white/80 hover:text-white transition-colors">Community</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm mb-8">
              <Chrome className="w-4 h-4 text-yellow-400" />
              <span>Free Chrome Extension</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Jargon? Solved.
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
              Translate 500+ financial terms into plain English—right where you're reading. No tabs, no confusion, no BS.
            </p>

            <button className="group bg-white text-purple-900 px-10 py-5 rounded-full font-bold text-xl hover:bg-purple-50 transition-all flex items-center gap-3 shadow-2xl hover:shadow-purple-500/50 mx-auto">
              <Download className="w-6 h-6" />
              Add to Chrome - It's Free
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center justify-center gap-8 mt-8 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>No sign-up required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Works on any website</span>
              </div>
            </div>

            {/* Ratings */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-white/80">4.9/5 from 2,000+ users</span>
            </div>
          </div>

          {/* Extension Demo */}
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                {/* Browser mockup */}
                <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
                  {/* Browser chrome */}
                  <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-3 py-1 text-sm text-gray-600">
                      bloomberg.com/news/articles/...
                    </div>
                  </div>
                  
                  {/* Page content */}
                  <div className="p-8 bg-white">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Tesla's <span className="bg-yellow-200 px-1 cursor-pointer">P/E ratio</span> hits 60 as investors bet on growth
                    </h2>
                    <p className="text-gray-700 leading-relaxed mb-6">
                      The electric vehicle maker's valuation has soared despite concerns about <span className="bg-yellow-200 px-1 cursor-pointer">EBITDA</span> margins...
                    </p>

                    {/* Popup */}
                    <div className="relative inline-block">
                      <div className="absolute -top-4 left-0 bg-white rounded-xl p-6 shadow-2xl border-2 border-purple-500 w-96 z-10">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-xl">💡</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-lg mb-1">P/E Ratio</div>
                            <div className="text-xs text-gray-500">Price-to-Earnings ratio</div>
                          </div>
                        </div>
                        <div className="space-y-3 text-sm text-gray-700">
                          <p><strong className="text-purple-600">What it is:</strong> How expensive a stock is compared to its profits. Stock price ÷ earnings per share.</p>
                          <p><strong className="text-purple-600">Why it matters:</strong> Think of it like paying $60 for every $1 of annual profit. Higher P/E usually means investors expect high growth.</p>
                          <p className="text-xs text-gray-500 bg-purple-50 p-2 rounded">💡 <strong>Real talk:</strong> Don't use P/E alone. Compare it to competitors in the same industry.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-lg animate-bounce">
                ✓ Free Forever
              </div>
              <div className="absolute -bottom-4 -left-4 bg-purple-600 text-white px-6 py-3 rounded-full font-bold shadow-lg">
                500+ Terms
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How it works
            </h2>
            <p className="text-xl text-white/70">
              Three simple steps to financial clarity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: '1',
                title: 'Highlight any term',
                description: 'Reading an article? Just select any financial term you don\'t understand.',
                icon: '👆'
              },
              {
                step: '2',
                title: 'Right-click',
                description: 'Select "Ask AYO: Explain this" from the context menu.',
                icon: '🖱️'
              },
              {
                step: '3',
                title: 'Understand instantly',
                description: 'Get a clear, plain-English explanation in seconds. No Googling required.',
                icon: '💡'
              }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Everything you need to understand financial news
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Zap, title: 'Instant explanations', description: '500+ financial terms, from basics to advanced' },
                  { icon: BookOpen, title: 'Plain English', description: 'No textbook definitions. Real explanations that make sense.' },
                  { icon: TrendingUp, title: 'Learn as you read', description: 'Build financial literacy without separate study sessions' },
                  { icon: Users, title: 'Community-powered', description: 'Submit missing terms to help others learn' }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-purple-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-white/70">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Sample terms we explain:</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'P/E Ratio', 'EBITDA', 'Bull Market', 'Bear Market',
                  'Dividend', 'Market Cap', 'IPO', 'ETF',
                  'Blue Chip', 'Volatility', 'Liquidity', 'ROE',
                  'Yield Curve', 'Short Selling', 'Hedge Fund', 'Index Fund'
                ].map((term, i) => (
                  <div key={i} className="bg-white/10 px-4 py-2 rounded-lg text-white text-sm font-medium text-center">
                    {term}
                  </div>
                ))}
              </div>
              <p className="text-white/60 text-sm mt-4 text-center">
                ...and 480+ more terms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Instructions */}
      <section className="py-20 px-4 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Installation instructions
            </h2>
            <p className="text-white/70">
              Takes 30 seconds. No sign-up required.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <ol className="space-y-6">
              {[
                'Click "Add to Chrome - It\'s Free" button above',
                'Chrome Web Store will open in a new tab',
                'Click "Add to Chrome" button in the store',
                'Click "Add extension" in the popup',
                'Done! Start highlighting financial terms on any website'
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-white text-lg pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to understand financial news?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Join 10,000+ people who stopped Googling and started learning.
          </p>
          <button className="group bg-white text-purple-900 px-10 py-5 rounded-full font-bold text-xl hover:bg-purple-50 transition-all flex items-center gap-3 shadow-2xl hover:shadow-purple-500/50 mx-auto">
            <Download className="w-6 h-6" />
            Add to Chrome - It's Free
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <span className="text-xl font-bold text-white">Ask AYO</span>
            </div>
            <div className="flex gap-8 text-white/60 text-sm">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/quiz" className="hover:text-white transition-colors">Quiz</Link>
              <Link href="/#community" className="hover:text-white transition-colors">Community</Link>
            </div>
          </div>
          <div className="text-center mt-8 text-white/40 text-sm">
            © 2025 Ask AYO. Invest in learning.
          </div>
        </div>
      </footer>
    </div>
  );
}

