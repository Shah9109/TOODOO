import { useEffect } from 'react';
import { useTodos } from '../context/TodoContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const { fetchStats, stats } = useTodos();

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) return <div className="p-8">Loading stats...</div>;

  const data = {
    labels: ['Completed', 'Pending'],
    datasets: [
      {
        data: [stats.completedTodos, stats.pendingTodos],
        backgroundColor: ['#10B981', '#F59E0B'],
        hoverBackgroundColor: ['#059669', '#D97706'],
      },
    ],
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-gray-500 text-lg font-semibold">Total Todos</h3>
          <p className="text-4xl font-bold mt-2">{stats.totalTodos}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-green-600 text-lg font-semibold">Completed</h3>
          <p className="text-4xl font-bold mt-2 text-green-600">{stats.completedTodos}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <h3 className="text-yellow-600 text-lg font-semibold">Pending</h3>
          <p className="text-4xl font-bold mt-2 text-yellow-600">{stats.pendingTodos}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-4">Status Overview</h3>
          <div className="w-64">
            <Doughnut data={data} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          {stats.recentActivity && stats.recentActivity.length > 0 ? (
            <ul className="space-y-3">
              {stats.recentActivity.map((todo) => (
                <li key={todo._id} className="border-b pb-2">
                  <span className="font-medium">{todo.title}</span> -{' '}
                  <span className={`text-sm ${todo.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                    {todo.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
