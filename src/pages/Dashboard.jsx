
import { useEffect, useState } from "react";

import Header from "../components/Header";
import Stats from "../components/Stats";
import TaskForm from "../components/TaskForm";
import SearchFilter from "../components/SearchFilter";
import TaskList from "../components/TaskList";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8080/api/tasks";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [activeView, setActiveView] = useState("All");

  const [editId, setEditId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  // Show notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Cannot connect to backend. Please check Spring Boot.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setEditId(null);
    setIsFormOpen(false);
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      showToast("Please enter a task title.", "error");
      return;
    }

    const existingTask = tasks.find((task) => task.id === editId);

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: existingTask?.completed ?? false,
    };

    try {
      const url =
        editId !== null ? `${API_URL}/${editId}` : API_URL;

      const method = editId !== null ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to save task");
      }

      await fetchTasks();

      showToast(
        editId !== null
          ? "Task updated successfully!"
          : "Task created successfully!"
      );

      resetForm();
    } catch (err) {
      console.error(err);
      showToast("Unable to save task.", "error");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setEditId(task.id);
    setIsFormOpen(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      await fetchTasks();

      if (editId === id) {
        resetForm();
      }

      showToast("Task deleted successfully!");
    } catch (err) {
      console.error(err);
      showToast("Unable to delete task.", "error");
    }
  };

  // Complete or undo task
  const toggleComplete = async (id) => {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    try {
      const response = await fetch(
        `${API_URL}/${id}/status?completed=${!task.completed}`,
        {
          method: "PATCH",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update task status");
      }

      await fetchTasks();

      showToast(
        task.completed
          ? "Task moved to pending."
          : "Task completed successfully!"
      );
    } catch (err) {
      console.error(err);
      showToast("Unable to update task status.", "error");
    }
  };

  // Search and filter
  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      task.title?.toLowerCase().includes(searchText) ||
      task.description?.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  // Statistics
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-[#080b14] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        <Header
          activeView={activeView}
          setActiveView={(value) => {
            setActiveView(value);
            setFilter(value);
          }}
        />

        {/* Welcome section */}
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium text-violet-400">
              {today}
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome back, Kabir 👋
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Stay focused. Make today productive.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3">
            <p className="text-xs text-slate-500">Your productivity</p>
            <p className="mt-1 text-lg font-bold text-emerald-400">
              {tasks.length === 0
                ? "Ready to start"
                : `${Math.round((completed / tasks.length) * 100)}% completed`}
            </p>
          </div>
        </section>

        {/* Statistics */}
        <Stats
          total={tasks.length}
          pending={pending}
          completed={completed}
        />

        {/* Task form */}
        <TaskForm
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          priority={priority}
          setPriority={setPriority}
          handleSubmit={handleSubmit}
          editId={editId}
          cancelEdit={resetForm}
          isOpen={isFormOpen}
          setIsOpen={setIsFormOpen}
        />

        {/* Search and filters */}
        <div className="mb-5">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">
              Your Tasks
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Manage your daily activities in one place.
            </p>
          </div>

          <SearchFilter
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={(value) => {
              setFilter(value);
              setActiveView(value);
            }}
            tasks={tasks}
          />
        </div>

        {/* Task list */}
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-12 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-violet-500/20 border-t-violet-500" />
            <p className="text-sm text-slate-400">
              Loading your tasks...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="font-medium text-red-400">{error}</p>
            <button
              onClick={fetchTasks}
              className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20"
            >
              Try Again
            </button>
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            toggleComplete={toggleComplete}
          />
        )}

        {/* Footer */}
        <footer className="mt-12 border-t border-white/10 py-6 text-center">
          <p className="text-xs text-slate-500">
            TaskFlow © {new Date().getFullYear()} · Built to stay productive.
          </p>
        </footer>
      </div>

      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-5 py-4 shadow-2xl ${
            toast.type === "error"
              ? "border-red-500/30 bg-slate-900 text-red-300"
              : "border-emerald-500/30 bg-slate-900 text-emerald-300"
          }`}
        >
          <span className="text-lg">
            {toast.type === "error" ? "!" : "✓"}
          </span>
          <p className="text-sm font-medium">{toast.message}</p>
          <button
            onClick={() => setToast(null)}
            className="ml-2 text-slate-500 hover:text-white"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
