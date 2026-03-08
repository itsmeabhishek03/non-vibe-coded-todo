import { Todo } from "@/app/home/page";

export default async function TodoList() {
  const response = await fetch("http://localhost:3000/api/todo", {
    cache: "no-store",
  });

  if (!response.ok) {
    return <p>Error loading todos</p>;
  }

  const jsonData = await response.json();
  const todos: Todo[] = jsonData.data || [];

  return (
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
        </div>
      ))}
    </div>
  );
}
