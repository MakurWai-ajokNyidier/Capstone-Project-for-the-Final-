import { useEffect, useState } from 'react';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

export default function AdminPage() {

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({

    fullName: '',
    email: '',
    password: '',
    role: 'HEALTH_WORKER'

  });

  async function loadUsers() {

    const response = await api.get('/users');

    setUsers(response.data);

  }

  useEffect(() => {

    loadUsers().catch(console.error);

  }, []);

  async function createUser(e) {

    e.preventDefault();

    try {

      await api.post('/users', form);

      alert('User created successfully');

      setForm({
        fullName: '',
        email: '',
        password: '',
        role: 'HEALTH_WORKER'
      });

      loadUsers();

    } catch (error) {

      alert(
        error.response?.data?.message ||
        'Unable to create user'
      );

    }

  }

  async function toggleUser(user) {

    await api.patch(`/users/${user.id}/status`, {
      active: !user.active
    });

    loadUsers();

  }

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <h1 className="text-2xl font-bold mb-6">

            System Administration

          </h1>

          <form
            onSubmit={createUser}
            className="bg-white p-6 rounded-xl shadow-sm space-y-4 max-w-2xl"
          >

            <h2 className="font-bold text-lg">

              Register Health Worker

            </h2>

            <input
              required
              placeholder="Full Name"
              className="w-full border p-3 rounded"
              value={form.fullName}
              onChange={e => setForm({
                ...form,
                fullName: e.target.value
              })}
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full border p-3 rounded"
              value={form.email}
              onChange={e => setForm({
                ...form,
                email: e.target.value
              })}
            />

            <input
              required
              minLength="10"
              type="password"
              placeholder="Password (at least 10 characters)"
              className="w-full border p-3 rounded"
              value={form.password}
              onChange={e => setForm({
                ...form,
                password: e.target.value
              })}
            />

            <select
              className="w-full border p-3 rounded"
              value={form.role}
              onChange={e => setForm({
                ...form,
                role: e.target.value
              })}
            >

              <option value="HEALTH_WORKER">

                Health Worker

              </option>

              <option value="VIEWER">

                Viewer

              </option>

              <option value="ADMIN">

                Administrator

              </option>

            </select>

            <button className="bg-primary text-white p-3 rounded w-full">

              Create Account

            </button>

          </form>

          <div className="bg-white rounded-xl shadow-sm mt-8 overflow-x-auto">

            <h2 className="font-bold p-5">

              Registered System Users

            </h2>

            <table className="w-full text-sm">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-4">Name</th>

                  <th>Email</th>

                  <th>Role</th>

                  <th>Status</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {users.map(user => (

                  <tr key={user.id} className="border-t">

                    <td className="p-4">{user.fullName}</td>

                    <td>{user.email}</td>

                    <td>{user.role}</td>

                    <td>

                      {user.active ? 'Active' : 'Inactive'}

                    </td>

                    <td>

                      <button
                        onClick={() => toggleUser(user)}
                        className="bg-primary text-white px-3 py-2 rounded"
                      >

                        {user.active ? 'Deactivate' : 'Activate'}

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>

  );
}