import { useState, useRef, useEffect } from 'react';
import { useTodoStore } from '../../store/todoStore';
import type { Todo } from '../../types/todo';
import { Trash2, Check, Pencil } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  todo: Todo;
}

export function TodoItem({ todo }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const editTodo = useTodoStore((s) => s.editTodo);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim() && editText !== todo.text) {
      editTodo(todo.id, editText);
    }
    setIsEditing(false);
  };

  return (
    <li className={clsx(
      'group flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm transition hover:shadow-md',
      todo.completed && 'opacity-60'
    )}>
      <button
        onClick={() => toggleTodo(todo.id)}
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition',
          todo.completed
            ? 'bg-primary-600 border-primary-600 text-white'
            : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
        )}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          className="flex-1 bg-transparent focus:outline-none"
        />
      ) : (
        <span
          className={clsx('flex-1 cursor-pointer', todo.completed && 'line-through text-gray-400')}
          onDoubleClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
        <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg">
          <Pencil size={16} />
        </button>
        <button onClick={() => deleteTodo(todo.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg">
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}
