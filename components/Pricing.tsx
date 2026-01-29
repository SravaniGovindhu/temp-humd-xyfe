
import React from 'react';

const Pricing: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-slate-900 dark:text-white">Choose Your Plan</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">Unlock advanced historical insights and real-time humidity tracking for your entire smart home ecosystem.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col shadow-sm">
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Basic</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 dark:text-white">$0</span>
              <span className="text-slate-500 text-sm">/ forever</span>
            </div>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>Real-time monitoring</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>2 connected devices</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>24h data history</span>
            </li>
          </ul>
          <button className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">Current Plan</button>
        </div>
        
        <div className="bg-white dark:bg-slate-900 border-2 border-primary rounded-3xl p-8 flex flex-col relative shadow-xl shadow-primary/10 transform scale-105">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] uppercase font-black tracking-widest px-4 py-1 rounded-full">Most Popular</div>
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Pro</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-primary">$9</span>
              <span className="text-slate-500 text-sm">/ monthly</span>
            </div>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-primary text-lg">check</span>
              <span>Unlimited devices</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-primary text-lg">check</span>
              <span>Full humidity tracking</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-primary text-lg">check</span>
              <span>30-day historical data</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-primary text-lg">check</span>
              <span>Smart AI insights</span>
            </li>
          </ul>
          <button 
            onClick={onBack}
            className="w-full py-3 rounded-xl bg-primary text-white font-bold hover:brightness-110 shadow-lg shadow-primary/20 transition-all"
          >
            Select Pro
          </button>
        </div>
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col shadow-sm">
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Elite</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 dark:text-white">$79</span>
              <span className="text-slate-500 text-sm">/ annual</span>
            </div>
            <p className="text-green-500 text-xs font-bold mt-2">Save $29 per year</p>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>Everything in Pro</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>Lifetime data storage</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined text-green-500 text-lg">check</span>
              <span>API Access for devs</span>
            </li>
          </ul>
          <button className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">Select Elite</button>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">Secure Payment Details</h4>
            <div className="flex gap-2">
              <span className="material-symbols-outlined text-slate-400">credit_card</span>
              <span className="material-symbols-outlined text-slate-400">shield</span>
            </div>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onBack(); }}>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Cardholder Name</label>
              <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-white" placeholder="John Doe" type="text" required/>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Card Number</label>
              <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-white" placeholder="0000 0000 0000 0000" type="text" required/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Expiry Date</label>
                <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-white" placeholder="MM/YY" type="text" required/>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">CVV</label>
                <input className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-white" placeholder="123" type="text" required/>
              </div>
            </div>
            <div className="pt-4">
              <button className="w-full py-4 rounded-xl bg-primary text-white text-lg font-black hover:brightness-110 shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3" type="submit">
                <span className="material-symbols-outlined">lock</span>
                Unlock Dashboard
              </button>
              <p className="text-center text-[10px] text-slate-500 dark:text-slate-400 mt-4">
                Your payment is secured by industry-standard encryption.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
