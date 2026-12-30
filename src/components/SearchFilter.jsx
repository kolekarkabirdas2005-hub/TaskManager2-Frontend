
function SearchFilter({
  search,
  setSearch,
  filter,
  setFilter,
  tasks,
}) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const filters = [
    { label: "All Tasks", value: "All", count: tasks.length },
    { label: "Pending", value: "Pending", count: pending },
    { label: "Completed", value: "Completed", count: completed },
  ];

  return (
    <section className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              filter === item.value
                ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                : "border border-white/10 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.label}
            <span
              className={`rounded-md px-1.5 py-0.5 text-xs ${
                filter === item.value
                  ? "bg-white/20 text-white"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {item.count}
            </span>
          </button>
        ))}
      </div>

      <div className="relative w-full lg:max-w-sm">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
          ⌕
        </span>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search your tasks..."
          className="w-full rounded-xl border border-white/10 bg-slate-900 py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </section>
  );
}

export default SearchFilter;
