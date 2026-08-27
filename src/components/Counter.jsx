import { useCounter } from '../context/CounterContext';

export default function Counter() {
  const { state, dispatch } = useCounter();

  return (
    <div className="p-6 border border-stone-300 dark:border-stone-700/80 bg-stone-50/50 dark:bg-stone-800/40 rounded-2xl space-y-5 backdrop-blur-sm transition-all shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base">State Counter</h3>
          <p className="text-xs text-stone-500 dark:text-stone-400">Pengelolaan reducer global</p>
        </div>
        <span className="text-3xl font-black text-amber-600 dark:text-amber-400 bg-amber-500/10 px-4 py-1.5 rounded-xl border border-amber-500/20">
          {state.count}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2">
        <button 
          type="button"
          onClick={() => dispatch({ type: 'DECREMENT' })} 
          className="py-2.5 bg-stone-200 hover:bg-stone-300 dark:bg-stone-700 dark:hover:bg-stone-600 font-bold text-sm rounded-xl transition-all active:scale-95"
        >
          -
        </button>
        <button 
          type="button"
          onClick={() => dispatch({ type: 'INCREMENT' })} 
          className="py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-lg shadow-amber-600/20"
        >
          +
        </button>
        <button 
          type="button"
          onClick={() => dispatch({ type: 'RESET' })} 
          className="py-2.5 border border-stone-300 dark:border-stone-600 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 font-bold text-xs rounded-xl transition-all active:scale-95"
        >
          Reset
        </button>
      </div>
    </div>
  );
}