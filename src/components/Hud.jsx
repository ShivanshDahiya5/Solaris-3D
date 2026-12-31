import { memo, useState } from 'react';
import { Pause, Play, RotateCcw, Orbit, Tag, Gauge, Info } from 'lucide-react';
import { getBodyById, MOON } from '../data/planetsData';

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2">
      <div className="text-[10px] uppercase tracking-[0.16em] text-slate-400">{label}</div>
      <div className="mt-1 text-sm text-slate-100">{value}</div>
    </div>
  );
}