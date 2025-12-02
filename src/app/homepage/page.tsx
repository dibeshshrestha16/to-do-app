"use client";
import { useEffect, useState } from "react";
type Todo = { id: number; text: string; completed: boolean; };
export default function Homepage() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);  
  const [editingId, setEditingId] = useState<number|null>(null);
  const [editingText, setEditingText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

 useEffect(() => {
    try {
      const saved = localStorage.getItem("todos");
      if (saved) setTodos(JSON.parse(saved));
    } catch (err) {setError(null);} finally {
      setLoading(false)}}, []);
  useEffect(() => {
    if (!loading) {
      try {localStorage.setItem("todos", JSON.stringify(todos));
      } catch (err) {setError("Failed to save tasks.");}}
  }, [todos, ]);

  function addTodo() {
    if (task.trim() === "") return;
    const capital = task.charAt(0).toUpperCase() + task.slice(1);
    const newTodo = {
      id: todos.length + 1,
      text: capital,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function deleteTodo(id:number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function editTodo(id:number) {
    const todoToEdit = todos.find((t) => t.id === id);
    setEditingId(id);
    setEditingText(todoToEdit!.text);
  }

  function saveEdit(id:number) {
    setTodos(
      todos.map((t) =>t.id === id ? { ...t, text: editingText } : t )
    );
    setEditingId(null);
    setEditingText("");
  }
  function cancelEdit(id:number){
    setEditingId(null);
    setEditingText("");
  }

 function toggleTodo(id:number) {
  setTodos(
    todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  );
}


  if (loading) {
  return <div className="p-5 bg-blue-100 h-screen text-blue-800 text-5xl font-bold flex flex-col items-center justify-center">Loading your tasks...</div>;
}
if (error) {
  return <div className="p-5  bg-blue-100 text-red-600 text-5xl font-bold flex flex-col items-center justify-center">{error}</div>;


  }

  return (
    <div className="bg-blue-100 text-blue-800 h-screen p-5">
      <input
        type="text"
        className="mt-1 ml-2 mr-1 border-blue-500 rounded-3xl border-2 px-9"
        placeholder="......Set your task......"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button
        onClick={addTodo}
        className="border:border-1 rounded px-3 py-0 btn bg-blue-300 font-bold hover:bg-blue-700 hover:text-white ml-2 active:bg-purple-400"
      >
        +</button>

      <h1 className="text-blue-800 text-3xl ml-6 font-bold mt-4">My To Do List</h1>
      <ul className="ml-5 font-bold mt-4">
        {todos.map((t) => (
          <li
            key={t.id}
            className={`mb-3 flex items-center border-2 border-blue-500 px-3 py-3 rounded-2xl hover:bg-white hover:text-xl ${
              t.completed ? "bg-green-200":"bg-blue-200"
            }`}
          >
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo(t.id)}
              className="mr-3"
            />

            {editingId === t.id ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="border rounded px-2 py-1 flex-1 border-blue-500 bg-blue-50"
              />
            ) : (
              <span
                onClick={() => toggleTodo(t.id)}
                className={`flex-1  ${
                  t.completed ? "line-through" : ""
                }`}
              >
                {t.id}. {t.text}
              </span>
            )}

            {editingId === t.id ? (
              <>
              <button
                onClick={() => saveEdit(t.id)}
                className="ml-2 text-sm bg-green-400 text-green-800 px-2 py-1 rounded hover:bg-green-00 hover:text-white active:bg-green-700"
              > Save
                    </button>
              <button 
                 onClick={()=>cancelEdit(t.id)}
                className="ml-2 text-sm bg-gray-300 text-gray-700 px-2 py-1 rounded hover:bg-gray-500 hover:text-white active:bg-black active:text-white"> Cancel</button> </>
                  ) : (
              <button
                onClick={() => editTodo(t.id)}
                className="ml- text-sm bg-yellow-200 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-500 hover:text-white active:bg-amber-700" > Edit</button>
            )}
            <button
              onClick={() => deleteTodo(t.id)}
              className="ml-2 text-sm bg-red-200 text-red-500 px-2 py-1 rounded hover:bg-red-500 hover:text-white active:bg-red-800">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
