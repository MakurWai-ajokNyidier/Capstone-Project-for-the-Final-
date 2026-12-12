import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import api from '../services/api';

import {
  Activity,
  Lock,
  Mail
} from 'lucide-react';

export default function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {

    e.preventDefault();

    setError('');

    setLoading(true);

    try {

      const response = await api.post(
        '/auth/login',
        {
          email,
          password
        }
      );

      localStorage.setItem(
        'token',
        response.data.access_token
      );

      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      );

      navigate('/dashboard');

    } catch (error) {

      setError(
        error.response?.data?.message ||
        'Login failed. Check your credentials.'
      );

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

        <div className="flex justify-center mb-5">

          <div className="bg-teal-100 p-4 rounded-full">

            <Activity
              size={40}
              className="text-primary"
            />

          </div>

        </div>

        <h1 className="text-2xl font-bold text-center text-secondary">

          Cholera Surveillance System

        </h1>

        <p className="text-center text-gray-500 mt-2">

          Yirol East County, Lakes State

        </p>

        <p className="text-center text-sm text-gray-500 mt-1">

          Healthcare and Well-being | SDG 3

        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          <div>

            <label className="block mb-2 font-medium">

              Email Address

            </label>

            <div className="flex border rounded-lg p-3">

              <Mail className="text-gray-400 mr-2"/>

              <input
                type="email"
                required
                className="w-full outline-none"
                placeholder="Enter email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />

            </div>

          </div>

          <div>

            <label className="block mb-2 font-medium">

              Password

            </label>

            <div className="flex border rounded-lg p-3">

              <Lock className="text-gray-400 mr-2"/>

              <input
                type="password"
                required
                className="w-full outline-none"
                placeholder="Enter password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

            </div>

          </div>

          {error && (

            <p className="text-red-600 text-sm">

              {error}

            </p>

          )}

          <button
            disabled={loading}
            className="w-full bg-primary text-white p-3 rounded-lg hover:bg-teal-700"
          >

            {loading ? 'Signing in...' : 'Login'}

          </button>

        </form>

        <p className="text-center text-gray-400 text-xs mt-8">

          Authorized Health Personnel Only

        </p>

      </div>

    </div>

  );
}