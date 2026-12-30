
function Stats({ total, pending, completed }) {
  const percentage =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  const cards = [
    {
      title: "Total Tasks",
      value: total,
      icon: "◈",
      color: "from-violet-500/20 to-indigo-500/5",
      iconColor: "text-violet-400",
    },
    {
      title: "In Progress",
      value: pending,
      icon: "◷",
      color: "from-amber-500/20 to-orange-500/5",
      iconColor: "text-amber-400",
    },
    {
      title: "Completed",
      value: completed,
      icon: "✓",
      color: "from-emerald-500/20 to-green-500/5",
      iconColor: "text-emerald-400",
    },
  ];

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-2xl border border-white/10 bg-gradient-to-br ${card.color} p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20`}
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-slate-400">{card.title}</p>
            <span className={`text-2xl ${card.iconColor}`}>
              {card.icon}
            </span>
          </div>

          <h2 className="text-3xl font-bold text-white">
            {card.value}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Tasks in your workspace
          </p>
        </div>
      ))}

      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
        <div
          className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#8b5cf6 ${percentage}%, #263044 ${percentage}% 100%)`,
          }}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900">
            <span className="text-lg font-bold text-white">
              {percentage}%
            </span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            Productivity
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Overall completion
          </p>
        </div>
      </div>
    </section>
  );
}

export default Stats;
