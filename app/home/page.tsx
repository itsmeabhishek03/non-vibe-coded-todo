import TodoList from "@/components/TodoList";
import TodoForm from "@/components/TodoForm";

export interface Todo {
  _id: string;
  desc: string;
  status: string;
}

export default function Page() {
  return (
    <div className="bg-amber-400 text-white min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <TodoForm />
      <TodoList />
    </div>
  );
}
