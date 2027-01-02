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

const TitleBadge = memo(function TitleBadge() {
  return (
    <div className="pointer-events-auto w-fit max-w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 shadow-2xl backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(253,184,19,0.95)]" />
          <h1 className="text-lg font-semibold tracking-wide text-slate-100 sm:text-xl">Solaris 3D</h1>
        </div>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-cyan-200">
          Scaled for visibility
        </span>
      </div>
      <p className="mt-1.5 text-xs text-slate-300/90">
        Interactive Solar System &amp; Orbit Simulator
      </p>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        <span className="text-slate-300">Hover:</span> name &nbsp;·&nbsp;
        <span className="text-slate-300">Click:</span> follow &nbsp;·&nbsp;
        <span className="text-slate-300">Drag:</span> orbit &nbsp;·&nbsp;
        <span className="text-slate-300">Space:</span> pause
      </p>
    </div>
  );
});

const SpeedControl = memo(function SpeedControl({
  initialValue,
  onTimeScaleChange,
  onTimeScaleCommit,
}) {
  const [value, setValue] = useState(initialValue);

  const update = (next) => {
    setValue(next);
    onTimeScaleChange(next);
  };

  const commit = () => {
    onTimeScaleCommit(value);
  };

  return (
    <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/5 bg-black/20 px-3 py-2.5">
      <div className="flex items-center gap-2 text-slate-300">
        <Gauge size={15} className="text-cyan-200" />
        <span className="text-xs uppercase tracking-[0.16em] text-slate-400">Speed</span>
      </div>
      <input
        type="range"
        min={0.1}
        max={5}
        step={0.1}
        value={value}
        onChange={(e) => update(Number(e.target.value))}
        onPointerUp={commit}
        onKeyUp={commit}
        onBlur={commit}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10"
        aria-label="Simulation speed"
      />
      <div className="w-12 text-right text-sm tabular-nums text-slate-100">{value.toFixed(1)}x</div>
      <button
        onClick={() => {
          setValue(1);
          onTimeScaleChange(1);
          onTimeScaleCommit(1);
        }}
        className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 hover:bg-white/10"
        title="Reset speed to 1x"
      >
        1x
      </button>
    </div>
  );
});

const ControlBar = memo(function ControlBar({
  paused,
  timeScale,
  showOrbits,
  labelMode,
  onTogglePause,
  onTimeScaleChange,
  onTimeScaleCommit,
  onToggleOrbits,
  onToggleLabels,
  onResetView,
}) {
  return (
    <div className="pointer-events-auto w-full rounded-2xl border border-white/10 bg-slate-950/70 p-3 shadow-2xl backdrop-blur-md md:w-auto md:min-w-[420px]">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={onTogglePause}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10 active:scale-[0.99]"
          title="Space"
        >
          {paused ? <Play size={16} className="text-emerald-300" /> : <Pause size={16} className="text-amber-300" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>

        <button
          onClick={onToggleOrbits}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition active:scale-[0.99] ${
            showOrbits
              ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100 hover:bg-cyan-300/15'
              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
          title="Toggle orbit rings (O)"
        >
          <Orbit size={16} />
          <span>Orbits</span>
        </button>

        <button
          onClick={onToggleLabels}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition active:scale-[0.99] ${
            labelMode === 'always'
              ? 'border-violet-300/30 bg-violet-300/10 text-violet-100 hover:bg-violet-300/15'
              : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
          title="Toggle label mode (L)"
        >
          <Tag size={16} />
          <span>{labelMode === 'always' ? 'All labels' : 'Hover labels'}</span>
        </button>

        <button
          onClick={onResetView}
          className="ml-auto inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:bg-white/10 active:scale-[0.99]"
          title="Reset view (R / Esc)"
        >
          <RotateCcw size={16} className="text-slate-300" />
          <span>Overview</span>
        </button>
      </div>

      <SpeedControl
        initialValue={timeScale}
        onTimeScaleChange={onTimeScaleChange}
        onTimeScaleCommit={onTimeScaleCommit}
      />
    </div>
  );
});

const SelectedCard = memo(function SelectedCard({ selected, onResetView, onSelect }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-4 shadow-2xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: selected.accentColor, boxShadow: `0 0 12px ${selected.accentColor}` }}
            />
            <h2 className="text-xl font-semibold tracking-wide text-slate-100">{selected.name}</h2>
          </div>
          <div className="mt-1 inline-flex rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-slate-300">
            {selected.category}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300">
          <Info size={16} />
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-300">{selected.summary}</p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Stat label="Diameter" value={selected.diameter} />
        <Stat label="Distance" value={selected.distanceFromSun} />
        <Stat label="Orbital Period" value={selected.orbitalPeriod} />
        <Stat label="Day Length" value={selected.dayLength} />
        <Stat label="Moons" value={String(selected.moonsCount)} />
        <Stat label="Surface Temp" value={selected.surfaceTemp} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {selected.id === 'earth' && (
          <button
            onClick={() => onSelect(MOON.id)}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10"
          >
            Focus Moon
          </button>
        )}
        {selected.id === 'moon' && (
          <button
            onClick={() => onSelect('earth')}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:bg-white/10"
          >
            Focus Earth
          </button>
        )}
        <button
          onClick={onResetView}
          className="ml-auto rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs text-cyan-100 transition hover:bg-cyan-300/15"
        >
          Back to Overview
        </button>
      </div>
    </div>
  );
});

const IdleHint = memo(function IdleHint({ hovered }) {
  return (
    <div className="hidden rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-xs text-slate-300 shadow-2xl backdrop-blur-md sm:block">
      <div className="flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-300" />
        <span>
          {hovered ? (
            <>Hovering <span className="text-slate-100 font-medium">{hovered.name}</span> — click to focus.</>
          ) : (
            <>Click a planet to focus and see details. Press <span className="text-slate-100">R</span> to reset.</>
          )}
        </span>
      </div>
    </div>
  );
});

const Dock = memo(function Dock({ items, selectedId, hoveredId, onSelect }) {
  return (
    <div className="pointer-events-auto mt-3 flex justify-center">
      <div className="max-w-full overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 px-2 py-2 shadow-2xl backdrop-blur-md [scrollbar-width:thin]">
        <div className="flex min-w-max items-center gap-1.5 sm:gap-2">
          {items.map((item) => {
            const active = selectedId === item.id;
            const isHover = hoveredId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`group inline-flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs transition sm:px-3 sm:text-sm ${
                  active
                    ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-50'
                    : isHover
                      ? 'border-white/20 bg-white/10 text-slate-100'
                      : 'border-white/5 bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.07] hover:text-slate-100'
                }`}
                title={`Focus ${item.name}`}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.accentColor, boxShadow: active || isHover ? `0 0 10px ${item.accentColor}` : 'none' }}
                />
                <span className="whitespace-nowrap">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
});

export default function Hud({
  hoveredId,
  selectedId,
  paused,
  timeScale,
  showOrbits,
  labelMode,
  dockItems,
  onTogglePause,
  onTimeScaleChange,
  onTimeScaleCommit,
  onToggleOrbits,
  onToggleLabels,
  onResetView,
  onSelect,
}) {
  const selected = selectedId ? getBodyById(selectedId) : null;
  const hovered = hoveredId ? getBodyById(hoveredId) : null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-4 md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <TitleBadge />
        <ControlBar
          paused={paused}
          timeScale={timeScale}
          showOrbits={showOrbits}
          labelMode={labelMode}
          onTogglePause={onTogglePause}
          onTimeScaleChange={onTimeScaleChange}
          onTimeScaleCommit={onTimeScaleCommit}
          onToggleOrbits={onToggleOrbits}
          onToggleLabels={onToggleLabels}
          onResetView={onResetView}
        />
      </div>

      <div className="pointer-events-none mt-3 flex min-h-0 flex-1 items-end justify-end">
        <div className="pointer-events-auto w-full max-w-[360px]">
          {selected ? (
            <SelectedCard selected={selected} onResetView={onResetView} onSelect={onSelect} />
          ) : (
            <IdleHint hovered={hovered} />
          )}
        </div>
      </div>

      <Dock items={dockItems} selectedId={selectedId} hoveredId={hoveredId} onSelect={onSelect} />
    </div>
  );
}