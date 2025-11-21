'use client';
import { useState } from 'react';

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, text: string) => void;
}

export default function TodoItem({ id, text, completed, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(id, editText);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm border">
      <input
        type="checkbox"
        checked={completed}
        onChange={() => onToggle(id)}
        className="w-4 h-4 text-blue-600"
      />
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
          className="flex-1 px-2 py-1 border rounded"
          autoFocus
        />
      ) : (
        <span 
          className={`flex-1 ${completed ? 'line-through text-gray-500' : ''}`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {text}
        </span>
      )}
      <button
        onClick={() => onDelete(id)}
        className="px-2 py-1 text-red-600 hover:bg-red-50 rounded"
      >
        Delete
      </button>
    </div>
  );
}
