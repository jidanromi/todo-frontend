import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import api from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [completed, setCompleted] = useState(0);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");

      const rawData = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      // 🔥 NORMALIZE DATA DI SINI
      const normalized = rawData.map(t => ({
        id: t.Id,
        title: t.Title,
        isCompleted: t.IsCompleted,
        createdAt: t.CreatedAt,
        updatedAt: t.UpdatedAt
      }));

      setTasks(normalized);
      setTotal(res.data.total ?? normalized.length);
      setCompleted(
        res.data.completed ??
        normalized.filter(t => t.isCompleted).length
      );
    } catch (err) {
      console.error("Load tasks failed:", err);
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.IsCompleted;
    if (filter === "completed") return task.IsCompleted;
    return true;
  });

  return (
    <div className="container">
      <h1>📝 Todo App</h1>

      <p className="counter">
        {completed} / {total} task selesai
      </p>

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <TodoForm
        onAdd={async (title) => {
          await api.post("/tasks", { title });
          loadTasks();
        }}
      />

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <TodoList
          tasks={filteredTasks}
          onUpdate={async (id, data) => {
            await api.put(`/tasks/${id}`, data);
            loadTasks();
          }}
          onDelete={async (id) => {
            if (window.confirm("Yakin hapus task ini?")) {
              await api.delete(`/tasks/${id}`);
              loadTasks();
            }
          }}
        />
      )}
    </div>
  );
}

export default App;
