
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SensorDataPoint, Insight } from '../types';
import { getClimateInsights } from '../services/geminiService';

interface DashboardProps {
  room: string;
}

const Dashboard: React.FC<DashboardProps> = ({ room }) => {
  const [data, setData] = useState<SensorDataPoint[]>([]);
  const [insights, setInsights] = useState<Insight[]>([
    { title: 'Optimizing Environment', description: 'AI is analyzing your local trends for this zone...', type: 'info' }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [scrubValue, setScrubValue] = useState(100);
  const intervalRef = useRef<number | null>(null);

  // Generate unique base data for each room
  const generateBaseData = (roomName: string) => {
    const initialData: SensorDataPoint[] = [];
    const now = Date.now();
    const seed = roomName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    for (let i = 24; i >= 0; i--) {
      const time = now - i * 3600000;
      const hourEffect = Math.sin((i / 24) * Math.PI * 2);
      initialData.push({
        time: new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timestamp: time,
        temp: 18 + (seed % 5) + (hourEffect * 2) + Math.random() * 0.5,
        humidity: 35 + (seed % 20) + (hourEffect * 5) + Math.random() * 2
      });
    }
    return initialData;
  };

  useEffect(() => {
    setData(generateBaseData(room));
    
    // Simulate real-time data influx
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      setData(prev => {
        const last = prev[prev.length - 1];
        const nextTime = last.timestamp + 300000; // 5 mins later
        const nextPoint: SensorDataPoint = {
          time: new Date(nextTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: nextTime,
          temp: last.temp + (Math.random() - 0.5) * 0.2,
          humidity: last.humidity + (Math.random() - 0.5) * 0.5
        };
        const newData = [...prev.slice(1), nextPoint];
        return newData;
      });
    }, 10000); // Update visualization every 10 seconds

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [room]);

  const latest = useMemo(() => data[data.length - 1] || { temp: 0, humidity: 0 }, [data]);

  const handleGetAiInsights = async () => {
    setIsAiLoading(true);
    try {
      const newInsights = await getClimateInsights(latest.temp, latest.humidity, data);
      setInsights(newInsights);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  const currentScrubbedPoint = useMemo(() => {
    const index = Math.floor((scrubValue / 100) * (data.length - 1));
    return data[index] || latest;
  }, [scrubValue, data, latest]);

  const formatRoomName = (id: string) => id.charAt(0).toUpperCase() + id.slice(1);

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto w-full animate-in fade-in duration-700">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">Active Zone</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
            {formatRoomName(room)} <span className="text-slate-300 dark:text-slate-700">/</span> Dashboard
          </h1>
          <p className="text-slate-500 dark:text-[#92bbc9] mt-3 font-medium">Environmental health and power efficiency metrics.</p>
        </div>
        <div className="flex gap-4">
          <div className="group flex flex-col items-center gap-1 px-6 py-4 bg-white dark:bg-[#16252a] rounded-3xl border border-slate-200 dark:border-[#325a67] min-w-[160px] shadow-sm hover:border-primary transition-all">
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold group-hover:text-primary">Current Temp</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black text-slate-900 dark:text-white">{latest.temp.toFixed(1)}°</span>
              <span className="text-xs text-green-500 font-bold">C</span>
            </div>
          </div>
          <div className="group flex flex-col items-center gap-1 px-6 py-4 bg-white dark:bg-[#16252a] rounded-3xl border border-slate-200 dark:border-[#325a67] min-w-[160px] shadow-sm hover:border-accent-green transition-all">
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold group-hover:text-accent-green">Humidity</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-black text-slate-900 dark:text-white">{latest.humidity.toFixed(0)}</span>
              <span className="text-xs text-accent-green font-bold">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Chart Area */}
      <div className="grid grid-cols-1 xl:grid-cols-1 gap-8">
        <div className="bg-white dark:bg-[#16252a] rounded-[2.5rem] border border-slate-200 dark:border-[#325a67] p-8 flex flex-col gap-8 shadow-xl shadow-black/5 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                <span className="material-symbols-outlined text-2xl font-bold">show_chart</span>
              </div>
              <div>
                <h3 className="font-black text-xl text-slate-900 dark:text-white tracking-tight">System Analytics</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aggregate Climate Trajectory</p>
              </div>
            </div>
            <div className="flex gap-2 p-1.5 bg-slate-50 dark:bg-[#0d1519] rounded-2xl border border-slate-200 dark:border-[#233f48]">
              {['Temp', 'Humidity', 'All'].map(tab => (
                 <button key={tab} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'All' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-primary'}`}>{tab}</button>
              ))}
            </div>
          </div>

          <div className="h-[400px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTempMain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#13b6ec" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#13b6ec" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHumidMain" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39ff14" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#39ff14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="6 6" stroke="#233f48" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="time" 
                  stroke="#92bbc9" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10} 
                  fontFamily="Inter"
                  fontWeight="bold"
                />
                <YAxis 
                  stroke="#92bbc9" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10}
                  fontFamily="Inter"
                  fontWeight="bold"
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16252a', border: '1px solid #325a67', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#13b6ec', fontSize: '12px', fontWeight: 'bold' }}
                  cursor={{ stroke: '#13b6ec', strokeWidth: 2, strokeDasharray: '5 5' }}
                />
                <Area type="monotone" dataKey="temp" name="Temperature" stroke="#13b6ec" fillOpacity={1} fill="url(#colorTempMain)" strokeWidth={4} />
                <Area type="monotone" dataKey="humidity" name="Humidity" stroke="#39ff14" fillOpacity={1} fill="url(#colorHumidMain)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">history</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Timeline Scrub: {currentScrubbedPoint.time}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-xs font-black text-primary">{currentScrubbedPoint.temp.toFixed(1)}°C</span>
                <span className="text-xs font-black text-accent-green">{currentScrubbedPoint.humidity.toFixed(0)}%</span>
              </div>
            </div>
            <input 
              className="w-full h-2 bg-slate-100 dark:bg-[#0d1519] rounded-full appearance-none cursor-pointer accent-primary" 
              type="range" 
              min="0" 
              max="100" 
              value={scrubValue}
              onChange={(e) => setScrubValue(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* AI Insights & Secondary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-white dark:bg-[#16252a] border border-slate-200 dark:border-[#325a67] rounded-[2rem] p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black text-xl text-slate-900 dark:text-white flex items-center gap-3">
                <span className="material-symbols-outlined text-primary font-bold">auto_awesome</span>
                Smart Insights
              </h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Generative AI Diagnosis</p>
            </div>
            <button 
              onClick={handleGetAiInsights}
              disabled={isAiLoading}
              className="px-6 py-3 bg-slate-900 dark:bg-primary hover:bg-slate-800 dark:hover:bg-primary/80 disabled:opacity-50 text-white text-xs font-black rounded-2xl transition-all flex items-center gap-3 shadow-lg shadow-primary/20"
            >
              {isAiLoading ? 'Analyzing...' : (
                <>
                  <span className="material-symbols-outlined text-sm font-bold">refresh</span>
                  Regenerate
                </>
              )}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight, idx) => (
              <div key={idx} className="group flex flex-col gap-3 p-6 rounded-3xl bg-slate-50 dark:bg-[#0d1519] border border-slate-100 dark:border-[#233f48] hover:border-primary transition-all">
                <div className={`size-8 rounded-lg flex items-center justify-center shrink-0 ${
                  insight.type === 'warning' ? 'bg-orange-500/10 text-orange-500' : 
                  insight.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary'
                }`}>
                  <span className="material-symbols-outlined text-sm font-bold">
                    {insight.type === 'warning' ? 'warning' : insight.type === 'success' ? 'verified' : 'info'}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{insight.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-medium">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-[2rem] p-8 flex flex-col gap-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[120px] font-thin">energy_savings_leaf</span>
          </div>
          <div>
            <h3 className="font-black text-xl tracking-tight mb-2">Efficiency Score</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Zone Performance</p>
          </div>
          
          <div className="flex items-center justify-center relative my-4">
            <div className="size-40 rounded-full border-[10px] border-white/5 flex items-center justify-center">
               <div className="text-center">
                  <span className="text-5xl font-black">94</span>
                  <span className="text-xl text-primary font-black ml-1">%</span>
               </div>
            </div>
            <svg className="absolute size-40 -rotate-90">
              <circle 
                cx="80" cy="80" r="75" 
                fill="transparent" 
                stroke="#13b6ec" 
                strokeWidth="10" 
                strokeDasharray="471" 
                strokeDashoffset="28"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Monthly Savings</span>
              <span className="text-sm font-black text-accent-green">+$42.50</span>
            </div>
            <div className="h-px bg-white/10" />
            <button className="w-full py-4 rounded-2xl bg-white text-slate-900 text-xs font-black hover:bg-primary hover:text-white transition-all">
              View Energy Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
