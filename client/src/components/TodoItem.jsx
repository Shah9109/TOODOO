import { useState } from 'react';
import { useTodos } from '../context/TodoContext';
import { format } from 'date-fns';
import clsx from 'clsx';

const TodoItem = ({ todo }) => {
  const { updateTodo, deleteTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description,
    priority: todo.priority,
  });

  const handleUpdate = () => {
    updateTodo(todo._id, editData);
    setIsEditing(false);
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow border border-gray-200 hover:shadow-md transition">
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            className="w-full border rounded px-2 py-1"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />
          <textarea
            className="w-full border rounded px-2 py-1"
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
          />
          <select
            className="w-full border rounded px-2 py-1"
            value={editData.priority}
            onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="flex space-x-2">
            <button onClick={handleUpdate} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={todo.status === 'completed'}
                onChange={() =>
                  updateTodo(todo._id, {
                    status: todo.status === 'completed' ? 'pending' : 'completed',
                  })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
              <h3
                className={clsx(
                  'text-lg font-semibold',
                  todo.status === 'completed' && 'line-through text-gray-500'
                )}
              >
                {todo.title}
              </h3>
            </div>
            <span
              className={clsx(
                'px-2 py-1 rounded text-xs uppercase font-bold',
                priorityColors[todo.priority]
              )}
            >
              {todo.priority}
            </span>
          </div>
          <p className="mt-2 text-gray-600 text-sm ml-8">{todo.description}</p>
          <div className="mt-3 ml-8 flex flex-wrap gap-2 text-xs text-gray-500">
            {todo.dueDate && (
              <span className="flex items-center">
                📅 {format(new Date(todo.dueDate), 'MMM d, yyyy')}
              </span>
            )}
            {todo.tags.map((tag, index) => (
              <span key={index} className="bg-gray-100 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-4 flex justify-end space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:text-blue-700 text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="text-red-500 hover:text-red-700 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
