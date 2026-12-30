
function TaskForm({
  title,
  setTitle,
  description,
  setDescription,
  priority,
  setPriority,
  handleSubmit,
  editId,
  cancelEdit,
  isOpen,
  setIsOpen,
}) {
  return (
    <section className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80">
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-semibold text-white">
            {editId ? "Update your task" : "Create a new task"}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {editId ? "Change your task details." : "Plan your next activity."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          {isOpen ? "Close" : "+ Add Task"}
        </button>
      </div>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border-t border-white/10 p-5"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Task title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What do you need to do?"
              required
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add some details about this task..."
              rows="3"
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-violet-500 sm:w-1/2"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-indigo-500"
            >
              {editId ? "Save Changes" : "Create Task"}
            </button>

            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-xl border border-white/10 px-6 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

export default TaskForm;
