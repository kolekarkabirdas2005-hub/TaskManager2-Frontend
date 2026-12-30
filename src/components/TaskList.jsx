
import TaskCard from "./TaskCard";

function TaskList({ tasks, handleEdit, handleDelete, toggleComplete }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/50 px-5 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-3xl text-violet-400">
          ◈
        </div>

        <h3 className="text-lg font-semibold text-white">
          No tasks found
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Try changing your filters or create a new task.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default TaskList;
