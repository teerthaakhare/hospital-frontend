import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const API_URL = "https://hospital-management-6nqj.onrender.com/api/users";

  const fetchUsers = async () => {
    const response = await axios.get(API_URL);
    setUsers(response.data);
  };

  const addUser = async () => {
    await axios.post(API_URL, {
      username: username,
      password: password,
    });

    setUsername("");
    setPassword("");
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Hospital Management System</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={addUser}>Add User</button>

      <h2>Users List</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.username} - {user.password}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;