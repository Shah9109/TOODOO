import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useTodos } from '../context/TodoContext';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const { fetchStats, stats } = useTodos();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
    fetchStats();
  }, [user]); // eslint-disable-line

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile({ name, email, password });
      setMessage('Profile Updated Successfully');
      setPassword('');
    } catch (error) {
      setMessage('Error updating profile');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">User Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
          {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                className="w-full border rounded px-3 py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2">New Password (leave blank to keep)</label>
              <input
                type="password"
                className="w-full border rounded px-3 py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Update Profile
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-4">My Stats</h2>
          {stats ? (
             <div className="space-y-4">
               <div className="flex justify-between border-b pb-2">
                 <span>Total Todos:</span>
                 <span className="font-bold">{stats.totalTodos}</span>
               </div>
               <div className="flex justify-between border-b pb-2">
                 <span>Completed:</span>
                 <span className="font-bold text-green-600">{stats.completedTodos}</span>
               </div>
               <div className="flex justify-between border-b pb-2">
                 <span>Pending:</span>
                 <span className="font-bold text-yellow-600">{stats.pendingTodos}</span>
               </div>
             </div>
          ) : (
            <p>Loading stats...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
