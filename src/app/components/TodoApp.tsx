"use client";
import { useState, useEffect } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<{ id: number; text: string; completed: boolean }[]>([]);
  const [loading, setLoading] = useState(true);

  // Load todos from localStorage
  useEffect(() => {
    const raw = localStorage.getItem("todos");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTodos(parsed);
      } catch (e) {
        console.error("Failed to parse todos:", e);
      }
    }
    setLoading(false);
  }, []);

  // Save todos to localStorage, only after loading
  useEffect(() => {
    if (loading) return;
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos, loading]);

  const addTask = () => {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Todo App</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="border p-1 mr-2"
      />
      <button onClick={addTask} className="bg-blue-500 text-white p-1">
        Add
      </button>

      <ul className="mt-4">
        {todos.map((t) => (
          <li
            key={t.id}
            className={`p-1 ${t.completed ? "line-through text-gray-500" : ""}`}
          >
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo(t.id)}
              className="mr-2"
            />
            {t.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
