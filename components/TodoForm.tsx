/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TodoForm() {
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("pending");
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ desc, status }),
    });

    setDesc("");
    setStatus("pending");

    // refresh page to get new SSR data
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-black p-4 rounded flex flex-col gap-3 w-80"
    >
      <input
        className="p-2 text-white border border-gray-500 rounded bg-transparent"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <select
        className="p-2 text-white border border-gray-500 rounded bg-transparent"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="pending">Pending</option>
        <option value="in progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <button className="bg-green-500 p-2 rounded">Create Todo</button>
    </form>
  );
}
