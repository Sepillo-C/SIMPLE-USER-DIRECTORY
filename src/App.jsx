import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Failed to fetch users.");
        const data = await response.json();
        setUsers(data.slice(0, 5));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p className="status-message">Loading users...</p>;
  if (error) return <p className="status-message error">{error}</p>;

  return (
    <div>
      <h1>User Directory</h1>
      <div className="user-grid">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <h2>{user.name}</h2>
            <p><span>Email:</span> {user.email}</p>
            <p><span>Company:</span> {user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}