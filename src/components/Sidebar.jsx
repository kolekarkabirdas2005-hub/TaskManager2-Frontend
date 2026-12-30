
function Sidebar({ activeView, setActiveView }) {
  const menuItems = [
    { name: "Overview", icon: "⌂", value: "Overview" },
    { name: "All Tasks", icon: "▤", value: "All" },
    { name: "Pending", icon: "◷", value: "Pending" },
    { name: "Completed", icon: "✓", value: "Completed" },
  ];

  return (
    <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 flex-col border-r border-slate-800 bg-[#111827] px-5 py-7 lg:flex">
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 font-mono text-xl font-bold text-slate-950">
          &lt;T/&gt;
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">
            TaskFlow
          </h1>
          <p className="text-xs text-slate-500">Developer workspace</p>
        </div>
      </div>

      <p className="mb-4 px-3 font-mono text-xs uppercase tracking-widest text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = activeView === item.value;

          return (
            <button
              key={item.value}
              onClick={() => setActiveView(item.value)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="w-5 text-center text-lg">{item.icon}</span>
              {item.name}
              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="mb-2 font-mono text-xs text-emerald-400">
          // developer_tip
        </p>
        <h3 className="text-sm font-semibold text-white">
          Stay focused.
        </h3>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          Break your work into smaller tasks and track your progress.
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-slate-800 pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono font-semibold text-emerald-400">
          K
        </div>
        <div>
          <p className="text-sm font-semibold text-white">My Workspace</p>
          <p className="text-xs text-slate-500">Personal account</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
