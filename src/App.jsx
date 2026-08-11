import React, { useState } from 'react';

export default function App() {
  const [metrics] = useState([
    { id: 1, label: 'Total Revenue', value: '$128,450', change: '+14.2%', isPositive: true },
    { id: 2, label: 'Active Users', value: '24,890', change: '+8.1%', isPositive: true },
    { id: 3, label: 'Server Latency', value: '42 ms', change: '-12.4%', isPositive: true },
    { id: 4, label: 'Conversion Rate', value: '4.85%', change: '+2.3%', isPositive: true }
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <header className="max-w-7xl mx-auto mb-8 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-cyan-400">Enterprise Dashboard Suite</h1>
          <p className="text-sm text-slate-400">React.js High-Performance Frontend Component Architecture</p>
        </div>
        <div className="flex gap-3">
          <span className="px-3 py-1 bg-cyan-950 text-cyan-400 rounded-full text-xs font-semibold border border-cyan-800">
            React 18 Active
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((m) => (
          <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all">
            <p className="text-sm font-medium text-slate-400 mb-1">{m.label}</p>
            <h3 className="text-3xl font-bold text-slate-50 mb-2">{m.value}</h3>
            <span className="text-xs font-medium text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
              {m.change} vs last month
            </span>
          </div>
        ))}
      </main>
    </div>
  );
}
