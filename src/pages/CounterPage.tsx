import { useState } from 'react';

export default function CounterPage() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  const isPositive = count > 0;
  const isNegative = count < 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl shadow-2xl p-12 flex flex-col items-center gap-8 w-full max-w-sm">
        {/* Title */}
        <h1 className="text-white/80 text-xl font-semibold tracking-widest uppercase">
          Counter
        </h1>

        {/* Count Display */}
        <div className="flex flex-col items-center gap-2">
          <span
            className={`text-8xl font-bold tabular-nums transition-all duration-200 ${
              isPositive
                ? 'text-emerald-400'
                : isNegative
                ? 'text-rose-400'
                : 'text-white'
            }`}
          >
            {count}
          </span>
          <span className="text-white/40 text-sm">
            {isPositive ? 'above zero' : isNegative ? 'below zero' : 'at zero'}
          </span>
        </div>

        {/* Increment / Decrement Buttons */}
        <div className="flex items-center gap-5">
          <button
            onClick={decrement}
            className="w-16 h-16 rounded-2xl bg-white/10 hover:bg-rose-500/70 border border-white/20 hover:border-rose-400 text-white text-3xl font-bold transition-all duration-150 active:scale-95 shadow-lg"
            aria-label="Decrement"
          >
            −
          </button>

          <button
            onClick={increment}
            className="w-16 h-16 rounded-2xl bg-white/10 hover:bg-emerald-500/70 border border-white/20 hover:border-emerald-400 text-white text-3xl font-bold transition-all duration-150 active:scale-95 shadow-lg"
            aria-label="Increment"
          >
            +
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={reset}
          disabled={count === 0}
          className="px-8 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed border border-white/20 text-white/70 hover:text-white text-sm font-medium transition-all duration-150 active:scale-95"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
