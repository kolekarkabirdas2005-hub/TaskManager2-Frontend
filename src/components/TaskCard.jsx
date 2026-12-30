
function TaskCard({ task, handleEdit, handleDelete, toggleComplete }) {
  const priorityStyles = {
    High: "border-red-500/20 bg-red-500/10 text-red-400",
    Medium: "border-amber-500/20 bg-amber-500/10 text-amber-400",
    Low: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  };

  const priorityStyle =
    priorityStyles[task.priority] || priorityStyles.Medium;

  return (
    <article
      className={`group rounded-2xl border bg-slate-900 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 ${
        task.completed
          ? "border-emerald-500/20"
          : "border-white/10 hover:border-violet-500/40"
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => toggleComplete(task.id)}
          aria-label={task.completed ? "Mark as pending" : "Complete task"}
          className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            task.completed
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-slate-600 text-transparent hover:border-violet-400"
          }`}
        >
          ✓
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`break-words font-semibold ${
                task.completed
                  ? "text-slate-500 line-through"
                  : "text-white"
              }`}
            >
              {task.title}
            </h3>

            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${priorityStyle}`}
            >
              {task.priority || "Medium"}
            </span>
          </div>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-400">
            {task.description || "No description provided."}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span
              className={`text-xs font-medium ${
                task.completed ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {task.completed ? "✓ Completed" : "◷ Pending"}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(task)}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-300"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task.id)}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
