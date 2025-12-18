import React, { useState, useEffect, useMemo } from 'react';
import { Calculator } from './components/Calculator';
import { Chart } from './components/Chart';
import { ImpactPanel } from './components/ImpactPanel';
import { Icons } from './components/Icons';
import { InvestmentParams, PortfolioType, YearlyResult } from './types';
import { getCommonGoodAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [params, setParams] = useState<InvestmentParams>({
    initialAmount: 5000,
    monthlyContribution: 500,
    years: 30,
    interestRate: 7.5,
    portfolioType: PortfolioType.ETHICAL
  });

  const [impactData, setImpactData] = useState<any>(null);
  const [loadingImpact, setLoadingImpact] = useState(false);

  // Calculate compound interest
  const results = useMemo<YearlyResult[]>(() => {
    const data: YearlyResult[] = [];
    let currentAmount = params.initialAmount;
    let savingsAmount = params.initialAmount; // Comparison: High Yield Savings ~1.5%
    let totalInvested = params.initialAmount;
    
    const monthlyRate = params.interestRate / 100 / 12;
    const monthlySavingsRate = 1.5 / 100 / 12; // 1.5% benchmark for "safe" savings

    for (let i = 0; i <= params.years; i++) {
      if (i > 0) {
        // Compound for 12 months
        for (let m = 0; m < 12; m++) {
          currentAmount = (currentAmount + params.monthlyContribution) * (1 + monthlyRate);
          savingsAmount = (savingsAmount + params.monthlyContribution) * (1 + monthlySavingsRate);
          totalInvested += params.monthlyContribution;
        }
      }
      data.push({
        year: new Date().getFullYear() + i,
        amount: Math.round(currentAmount),
        savingsAmount: Math.round(savingsAmount),
        invested: Math.round(totalInvested)
      });
    }
    return data;
  }, [params]);

  const finalAmount = results[results.length - 1].amount;
  const finalSavings = results[results.length - 1].savingsAmount;

  const handleAnalyze = async () => {
    setLoadingImpact(true);
    const data = await getCommonGoodAdvice(finalAmount, params.years, params.portfolioType);
    setImpactData(data);
    setLoadingImpact(false);
  };

  // Initial trigger
  useEffect(() => {
    // Debounce the initial call slightly to avoid flicker on load
    const timer = setTimeout(() => {
      handleAnalyze();
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount, let user trigger updates manually for API economy

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      
      {/* Header */}
      <header className="bg-ust-purple text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Icons.ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold leading-none">Common Good Investor</h1>
              <p className="text-xs text-white/70 tracking-wide uppercase mt-1">University of St. Thomas Theme</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-gray-300 transition">Philosophy</a>
            <a href="#" className="hover:text-gray-300 transition">Strategies</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-ust-darkPurple text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              Invest Today. <br/> Empower Tomorrow.
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              True wealth isn't just about accumulation; it's about the capacity to do good. 
              Visualize how ethical investing and compound interest can grow your resources to serve the common good.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Icons.TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-sm font-medium">Compound Growth</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Icons.HeartHandshake className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-medium">Ethical Impact</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                <Icons.BookOpen className="w-5 h-5 text-blue-400" />
                <span className="text-sm font-medium">Financial Literacy</span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-white/90 italic text-base font-serif leading-relaxed">
                "The best time to start investing was yesterday. The second best time is now."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Calculator */}
          <div className="lg:col-span-4 space-y-8">
            <Calculator params={params} setParams={setParams} />
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h4 className="font-serif font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Icons.BookOpen className="w-5 h-5" />
                Did you know?
              </h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                By choosing <strong>{params.portfolioType.split(' ')[0]}</strong> funds, you aren't just earning {params.interestRate}%; 
                you're voting with your dollars for companies that align with your values.
              </p>
            </div>
          </div>

          {/* Right Column: Visualization & Impact */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">Invested vs Saved</p>
                <div className="flex items-baseline gap-2 mt-1">
                   <p className="text-2xl font-bold text-gray-800">
                    ${finalSavings.toLocaleString()}
                  </p>
                  <span className="text-xs text-gray-400 font-medium">if saved (1.5%)</span>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">Impact Dividend</p>
                <p className="text-2xl font-bold text-ust-purple mt-1">
                  +${(finalAmount - finalSavings).toLocaleString()}
                </p>
                <p className="text-xs text-green-600 mt-1 font-bold">Extra wealth created</p>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 bg-gradient-to-br from-ust-purple to-ust-darkPurple text-white">
                <p className="text-xs text-white/70 uppercase tracking-wide font-bold">Total Future Value</p>
                <p className="text-2xl font-bold mt-1">
                  ${finalAmount.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Chart */}
            <Chart data={results} />

            {/* Impact Analysis Area */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-serif font-bold text-gray-800">Impact Analysis</h3>
                <button 
                  onClick={handleAnalyze}
                  disabled={loadingImpact}
                  className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold py-2.5 px-5 rounded-lg shadow-md transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
                >
                  {loadingImpact ? (
                    <>
                      <Icons.Globe className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Icons.Globe className="w-4 h-4" />
                      Refresh Impact Analysis
                    </>
                  )}
                </button>
              </div>
              <ImpactPanel loading={loadingImpact} impactData={impactData} finalAmount={finalAmount} />
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12 border-t-4 border-ust-purple">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-xl font-bold mb-4">Common Good Investor</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering students and alumni to build wealth responsibly. 
                Inspired by the University of St. Thomas mission to advance the common good.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-200 mb-4">Disclaimer</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                This tool is for educational purposes only. Returns are estimates based on historical averages and are not guaranteed. 
                "Common Good" impact examples are AI-generated suggestions for inspiration.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Common Good Investor. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;