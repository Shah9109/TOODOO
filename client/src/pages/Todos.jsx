import { useEffect, useState } from 'react';
import { useTodos } from '../context/TodoContext';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

const Todos = () => {
  const { todos, fetchTodos, page, totalPages, loading } = useTodos();
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    fetchTodos(page, keyword);
  }, [page, keyword]); // eslint-disable-line

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTodos(1, keyword);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Todos</h1>

      <TodoForm />

      <div className="mb-6 flex space-x-2">
        <input
          type="text"
          placeholder="Search todos..."
          className="flex-1 border rounded px-4 py-2"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading todos...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {todos.length > 0 ? (
            todos.map((todo) => <TodoItem key={todo._id} todo={todo} />)
          ) : (
            <p className="text-gray-500 text-center">No todos found.</p>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center space-x-2">
          {[...Array(totalPages).keys()].map((x) => (
            <button
              key={x + 1}
              onClick={() => fetchTodos(x + 1, keyword)}
              className={`px-3 py-1 rounded ${
                page === x + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
            >
              {x + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Todos;
