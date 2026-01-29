
import React from 'react';
import { ViewType } from '../types';

interface LoginProps {
  onSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onSuccess }) => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex items-center justify-center font-display p-6 bg-[radial-gradient(circle_at_top_left,#1a2e36_0%,#101d22_60%)]">
      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="size-16 flex items-center justify-center bg-primary/10 rounded-2xl shadow-xl shadow-primary/5">
            <span className="material-symbols-outlined text-primary text-4xl">thermostat</span>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">ClimateHub <span className="text-primary">Pro</span></h1>
            <p className="text-slate-400 mt-2">Manage your smart environment with precision.</p>
          </div>
        </div>
        
        <div className="bg-[#16252a] border border-slate-800 p-8 rounded-3xl shadow-2xl">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onSuccess(); }}>
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="email">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-500 text-xl">mail</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-3 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all sm:text-sm" 
                  id="email" 
                  placeholder="name@example.com" 
                  type="email"
                  required
                />
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-300" htmlFor="password">Password</label>
                <a className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors" href="#">Forgot Password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-500 text-xl">lock</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-10 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all sm:text-sm" 
                  id="password" 
                  placeholder="••••••••" 
                  type="password"
                  required
                />
                <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300" type="button">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center">
              <input className="h-4 w-4 text-primary focus:ring-primary border-slate-700 rounded bg-slate-900/50 cursor-pointer" id="remember-me" type="checkbox"/>
              <label className="ml-2 block text-sm text-slate-400 cursor-pointer" htmlFor="remember-me">Remember this device</label>
            </div>
            
            <button className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-primary/20 text-sm font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-dark focus:ring-primary transition-all" type="submit">
              Sign In
            </button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-400">
              New to ClimateHub? 
              <a className="text-primary font-bold hover:text-primary/80 transition-colors ml-1" href="#">Create Account</a>
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center gap-6 text-xs font-medium text-slate-500 uppercase tracking-widest">
          <a className="hover:text-slate-300 transition-colors" href="#">Privacy</a>
          <span className="w-1 h-1 bg-slate-700 rounded-full my-auto"></span>
          <a className="hover:text-slate-300 transition-colors" href="#">Terms</a>
          <span className="w-1 h-1 bg-slate-700 rounded-full my-auto"></span>
          <a className="hover:text-slate-300 transition-colors" href="#">Help</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
