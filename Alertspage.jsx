import { useEffect, useState } from 'react';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

export default function AlertsPage() {

  const [alerts, setAlerts] = useState([]);

  const [form, setForm] = useState({

    title: '',
    message: '',
    severity: 'MEDIUM',
    location: ''

  });

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  async function loadAlerts() {

    const response = await api.get('/alerts');

    setAlerts(response.data);

  }

  useEffect(() => {

    loadAlerts().catch(console.error);

  }, []);

  async function createAlert(e) {

    e.preventDefault();

    await api.post('/alerts', form);

    setForm({
      title: '',
      message: '',
      severity: 'MEDIUM',
      location: ''
    });

    loadAlerts();

  }

  async function resolve(id) {

    await api.patch(`/alerts/${id}/resolve`);

    loadAlerts();

  }

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <h1 className="text-2xl font-bold mb-6">

            Outbreak Alerts and Notifications

          </h1>

          {user.role === 'ADMIN' && (

            <form
              onSubmit={createAlert}
              className="bg-white p-6 rounded-xl mb-7 grid gap-4"
            >

              <h2 className="font-bold">

                Create New Alert

              </h2>

              <input
                required
                placeholder="Alert title"
                className="border p-3 rounded"
                value={form.title}
                onChange={e => setForm({
                  ...form,
                  title: e.target.value
                })}
              />

              <textarea
                required
                placeholder="Alert message"
                className="border p-3 rounded"
                value={form.message}
                onChange={e => setForm({
                  ...form,
                  message: e.target.value
                })}
              />

              <input
                required
                placeholder="Affected location"
                className="border p-3 rounded"
                value={form.location}
                onChange={e => setForm({
                  ...form,
                  location: e.target.value
                })}
              />

              <select
                className="border p-3 rounded"
                value={form.severity}
                onChange={e => setForm({
                  ...form,
                  severity: e.target.value
                })}
              >

                <option value="LOW">Low</option>

                <option value="MEDIUM">Medium</option>

                <option value="HIGH">High</option>

                <option value="CRITICAL">Critical</option>

              </select>

              <button className="bg-primary text-white p-3 rounded">

                Create Alert

              </button>

            </form>

          )}

          <div className="space-y-4">

            {alerts.map(alert => (

              <div
                key={alert.id}
                className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-500"
              >

                <h2 className="font-bold text-lg">

                  {alert.title}

                </h2>

                <p className="text-gray-600 mt-2">

                  {alert.message}

                </p>

                <p className="text-sm mt-2">

                  Location: {alert.location}

                </p>

                <p className="text-sm mt-1">

                  Severity: {alert.severity}

                </p>

                <p className="text-sm mt-1">

                  Status: {alert.resolved ? 'Resolved' : 'Active'}

                </p>

                {user.role === 'ADMIN' && !alert.resolved && (

                  <button
                    onClick={() => resolve(alert.id)}
                    className="bg-green-600 text-white px-4 py-2 mt-3 rounded"
                  >

                    Resolve Alert

                  </button>

                )}

              </div>

            ))}

          </div>

        </div>

      </main>

    </div>

  );
}