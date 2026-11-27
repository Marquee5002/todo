import { useState, type FormEvent } from 'react';
import { useTodoStore } from '../../store/todoStore';
import { useAuth } from '../../context/AuthContext';
import { Plus } from 'lucide-react';

export function TodoInput() {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((s) => s.addTodo);
  const { user } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (text.trim() && user) {
      await addTodo(text, user.uid);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
        autoFocus
      />
      <button
        type="submit"
        className="px-4 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition flex items-center gap-2 font-medium"
      >
        <Plus size={20} />
        Add
      </button>
    </form>
  );
}
