/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";

interface Todo {
  _id: string;
  desc: string;
  status: string;
}

const Page = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch all todos
  const fetchTodos = async () => {
    const response = await fetch("/api/todo", { cache: "no-store" });

    if (!response.ok) {
      console.log("error fetching todos");
      return;
    }

    const jsonData = await response.json();
    setTodos(jsonData.data || []);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Create or Update Todo
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const data = {
        id: editingId,
        desc,
        status,
      };

      const response = await fetch("/api/todo", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message);
      }

      if (editingId) {
        // update UI
        setTodos((prev) =>
          prev.map((todo) =>
            todo._id === editingId ? responseData.data : todo,
          ),
        );
        setEditingId(null);
      } else {
        // add new todo
        setTodos((prev) => [...prev, responseData.data]);
      }

      setDesc("");
      setStatus("");
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Todo
  const handleDelete = async (id: string) => {
    try {
      const response = await fetch("/api/todo", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }

      setTodos((prev) => prev.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // Edit Todo
  const handleEdit = (todo: Todo) => {
    setDesc(todo.desc);
    setStatus(todo.status);
    setEditingId(todo._id);
  };

  return (
    <div className="bg-amber-400 text-white min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      {/* CREATE / UPDATE TODO */}
      <div className="bg-black p-4 rounded flex flex-col gap-3 w-80">
        <h1 className="text-lg font-bold">
          {editingId ? "Update Todo" : "Create Todo"}
        </h1>

        <input
          className="p-2 text-black"
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <input
          className="p-2 text-black"
          type="text"
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button className="bg-green-500 p-2 rounded" onClick={handleSubmit}>
          {editingId ? "Update Todo" : "Create Todo"}
        </button>
      </div>

      {/* TODO LIST */}
      <div className="flex flex-col gap-3 w-80">
        {todos.map((todo) => (
          <div
            key={todo._id}
            className="bg-black p-3 rounded flex justify-between items-center"
          >
            <div>
              <p>{todo.desc}</p>
              <p className="text-sm text-gray-300">{todo.status}</p>
            </div>

            <div className="flex gap-2">
              <button
                className="bg-blue-500 px-2 py-1 rounded"
                onClick={() => handleEdit(todo)}
              >
                Edit
              </button>

              <button
                className="bg-red-500 px-2 py-1 rounded"
                onClick={() => handleDelete(todo._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
