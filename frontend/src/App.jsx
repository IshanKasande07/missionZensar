import { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', role: '' });
  const [editingId, setEditingId] = useState(null);

  // Move THIS above useEffect
  const fetchUsers = async () => {
    const res = await fetch('http://localhost:5000/api/users');
    const data = await res.json();
    setUsers(data);
  };

  // 1. READ: Fetch data on load
  useEffect(() => {
  const loadUsers = async () => {
    const res = await fetch('http://localhost:5000/api/users');
    const data = await res.json();
    setUsers(data);  // React is fine with this now
  };

  loadUsers();
}, []);


  // 2. CREATE or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/users/${editingId}`
      : 'http://localhost:5000/api/users';

    const method = editingId ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({ name: '', role: '' });
    setEditingId(null);
    fetchUsers();
  };

  // 3. DELETE
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
    fetchUsers();
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, role: user.role });
    setEditingId(user.id);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Offline User Manager</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          required
        />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
      </form>

      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            <strong>{user.name}</strong> - {user.role}
            <button onClick={() => handleEdit(user)} style={{ marginLeft: '10px' }}>
              Edit
            </button>
            <button
              onClick={() => handleDelete(user.id)}
              style={{ marginLeft: '5px', color: 'red' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
