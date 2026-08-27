import { useUser } from '../context/UserContext';

export default function UserProfile() {
  const { user, login, logout } = useUser();

  if (!user) {
    return (
      <div className="p-6 border border-stone-300 dark:border-stone-700/80 bg-stone-50/50 dark:bg-stone-800/40 rounded-2xl text-center backdrop-blur-sm transition-all shadow-sm">
        <div className="w-12 h-12 bg-amber-500/10 dark:bg-amber-400/10 text-amber-600 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="font-bold text-lg mb-1">Status Pengguna</h3>
        <p className="mb-4 text-xs text-stone-500 dark:text-stone-400">Belum ada akun yang terhubung ke session ini.</p>
        <button 
          type="button"
          onClick={() => login({ name: 'Naufal', role: 'Developer' })}
          className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm rounded-xl transition-all duration-200 active:scale-98 shadow-lg shadow-amber-600/20"
        >
          Masuk Akun Demo
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 border border-amber-500/30 bg-amber-500/5 dark:bg-amber-400/5 rounded-2xl space-y-4 backdrop-blur-sm transition-all shadow-sm">
      <div className="flex justify-between items-center border-b border-stone-200 dark:border-stone-700/60 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 text-stone-950 font-black rounded-xl flex items-center justify-center shadow-md">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-base leading-snug">{user.name}</h3>
            <span className="inline-block bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
              {user.role}
            </span>
          </div>
        </div>
      </div>
      <button 
        type="button"
        onClick={logout} 
        className="w-full py-2 bg-rose-600/10 hover:bg-rose-600 text-rose-600 hover:text-white font-semibold text-xs rounded-xl transition-all duration-200 active:scale-98 border border-rose-600/20"
      >
        Keluar Sesi
      </button>
    </div>
  );
}