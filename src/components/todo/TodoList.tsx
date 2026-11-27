import { useTodoStore } from '../../store/todoStore';
import { TodoItem } from './TodoItem';

export function TodoList() {
  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const loading = useTodoStore((s) => s.loading);

  const filtered = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  if (loading) {
    return <div className="text-center py-12 text-gray-400">Loading your todos...</div>;
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No todos yet</p>
        <p className="text-sm mt-1">Add a task above to get started</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
