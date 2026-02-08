import React, { useState, useEffect } from 'react';
import { Shield, Zap, Target, Activity } from 'lucide-react';

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('/asteroids.json')
      .then(res => res.json())
      .then(json => setData(json.near_earth_objects || []))
      .catch(() => console.error("Data link severed. Check public/asteroids.json"));
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-orbitron font-bold tracking-widest text-indigo-400">COSMIC WATCH</h1>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-2">Deep Space Network // Sector 7G</p>
        </div>
        <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 font-bold uppercase">System Status</p>
            <p className="text-xs font-orbitron text-emerald-400">NOMINAL</p>
          </div>
          <Activity className="text-emerald-500 animate-pulse" size={20} />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map(item => (
          <div key={item.id} className="glass rounded-3xl p-6 hover:border-indigo-500/50 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="bg-indigo-500/10 p-3 rounded-2xl">
                <Target className="text-indigo-400" size={24} />
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-orbitron font-bold ${item.hazard_level > 2 ? 'bg-rose-500/20 text-rose-500' : 'bg-slate-800 text-slate-400'}`}>
                {item.status}
              </span>
            </div>
            
            <h2 className="text-2xl font-orbitron font-bold mb-1">{item.name}</h2>
            <p className="text-xs text-slate-500 font-mono mb-6 italic">Object ID: {item.id}</p>
            
            <div className="space-y-3">
              <DataRow label="Velocity" value={item.velocity} />
              <DataRow label="Distance" value={item.distance} />
              <DataRow label="Diameter" value={`${item.diameter_km} KM`} />
            </div>

            <button className="w-full mt-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-orbitron text-[10px] font-bold tracking-widest transition-all">
              INITIALIZE INTERCEPT
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const DataRow = ({ label, value }) => (
  <div className="flex justify-between items-center border-b border-white/5 pb-2">
    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{label}</span>
    <span className="text-xs font-mono text-slate-200">{value}</span>
  </div>
);