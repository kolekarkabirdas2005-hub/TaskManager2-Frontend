
function Header({ activeView, setActiveView }) {
  const navItems = [
    { name: "Overview", value: "All" },
    { name: "Pending", value: "Pending" },
    { name: "Completed", value: "Completed" },
  ];

  return (
    <header className="mb-9">
      <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between">
        
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-2xl font-black text-white shadow-lg shadow-violet-500/20">
            T
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              TaskFlow<span className="text-violet-400">.</span>
            </h1>
            <p className="text-xs text-slate-400">
              Your productivity workspace
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 rounded-xl bg-slate-950/70 p-1.5">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setActiveView(item.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeView === item.value
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 font-bold text-violet-300">
            K
          </div>
          <div>
            <p className="text-sm font-semibold text-white">My Workspace</p>
            <p className="text-xs text-slate-400">Personal account</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
