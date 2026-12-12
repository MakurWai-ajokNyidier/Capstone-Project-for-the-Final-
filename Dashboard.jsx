import { useEffect, useState } from 'react';

import {
  Users,
  HeartPulse,
  Activity,
  AlertTriangle,
  ShieldCheck,
  Hospital
} from 'lucide-react';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

import StatCard from '../components/StatCard';

export default function Dashboard() {

  const [stats, setStats] = useState({});

  const [trends, setTrends] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadDashboard();

  }, []);

  async function loadDashboard() {

    try {

      const [statistics, trendData] = await Promise.all([

        api.get('/dashboard/statistics'),

        api.get('/dashboard/trends')

      ]);

      setStats(statistics.data);

      setTrends(trendData.data);

    } catch (error) {

      console.error('Dashboard loading failed', error);

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <h1 className="text-2xl font-bold text-secondary">

            Dashboard Overview

          </h1>

          <p className="text-gray-500 mb-7">

            Cholera surveillance statistics for Yirol East County.

          </p>

          {loading ? (

            <p>Loading statistics...</p>

          ) : (

            <>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                <StatCard
                  title="Total Patients Affected"
                  value={stats.affected}
                  icon={<Users size={28}/>}
                  color="#087E8B"
                />

                <StatCard
                  title="Deaths"
                  value={stats.deaths}
                  icon={<HeartPulse size={28}/>}
                  color="#D62828"
                />

                <StatCard
                  title="Recovered Patients"
                  value={stats.recovered}
                  icon={<ShieldCheck size={28}/>}
                  color="#16A34A"
                />

                <StatCard
                  title="Under Treatment"
                  value={stats.treatment}
                  icon={<Hospital size={28}/>}
                  color="#F59E0B"
                />

                <StatCard
                  title="Confirmed Cases"
                  value={stats.confirmed}
                  icon={<Activity size={28}/>}
                  color="#2563EB"
                />

                <StatCard
                  title="Suspected Cases"
                  value={stats.suspected}
                  icon={<AlertTriangle size={28}/>}
                  color="#9333EA"
                />

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

                <div className="bg-white p-6 rounded-xl shadow-sm">

                  <h2 className="font-bold mb-5">

                    Cholera Case Trends

                  </h2>

                  <div className="h-72">

                    <ResponsiveContainer width="100%" height="100%">

                      <LineChart data={trends}>

                        <CartesianGrid strokeDasharray="3 3"/>

                        <XAxis dataKey="date"/>

                        <YAxis allowDecimals={false}/>

                        <Tooltip/>

                        <Line
                          type="monotone"
                          dataKey="total"
                          stroke="#087E8B"
                          strokeWidth={3}
                        />

                      </LineChart>

                    </ResponsiveContainer>

                  </div>

                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">

                  <h2 className="font-bold mb-5">

                    Cases by Village

                  </h2>

                  {stats.locations?.length > 0 ? (

                    stats.locations.map(location => (

                      <div
                        key={location.village}
                        className="mb-4"
                      >

                        <div className="flex justify-between">

                          <span>{location.village}</span>

                          <strong>{location.total}</strong>

                        </div>

                        <div className="bg-gray-200 h-2 rounded-full mt-2">

                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${Math.min(
                                100,
                                location.total /
                                Math.max(
                                  1,
                                  ...stats.locations.map(x => x.total)
                                ) * 100
                              )}%`
                            }}
                          />

                        </div>

                      </div>

                    ))

                  ) : (

                    <p className="text-gray-500">

                      No geographical records available.

                    </p>

                  )}

                </div>

              </div>

            </>

          )}

        </div>

      </main>

    </div>

  );
}