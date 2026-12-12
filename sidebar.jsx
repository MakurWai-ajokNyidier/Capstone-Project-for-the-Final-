import { NavLink, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  FilePlus,
  FileText,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';

export default function Sidebar() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  function logout() {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

    navigate('/login');
  }

  const links = [

    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard
    },

    {
      name: 'Patients / Cases',
      path: '/cases',
      icon: Users
    },

    {
      name: 'Report Case',
      path: '/new-case',
      icon: FilePlus
    },

    {
      name: 'Reports',
      path: '/reports',
      icon: FileText
    },

    {
      name: 'Alerts',
      path: '/alerts',
      icon: Bell
    }

  ];

  return (

    <aside className="w-64 bg-secondary text-white min-h-screen p-5">

      <h2 className="font-bold text-xl mb-2">

        CHOLERA WATCH

      </h2>

      <p className="text-xs text-gray-300 mb-10">

        YIROL EAST SURVEILLANCE

      </p>

      <nav className="space-y-3">

        {links.map(link => {

          const Icon = link.icon;

          return (

            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex gap-3 items-center p-3 rounded-lg ${
                  isActive
                    ? 'bg-primary'
                    : 'hover:bg-slate-700'
                }`
              }
            >

              <Icon size={20}/>

              {link.name}

            </NavLink>

          );

        })}

        {user.role === 'ADMIN' && (

          <NavLink
            to="/admin"
            className="flex gap-3 items-center p-3 rounded-lg hover:bg-slate-700"
          >

            <Settings size={20}/>

            Administration

          </NavLink>

        )}

      </nav>

      <button
        onClick={logout}
        className="flex items-center gap-3 mt-16 p-3 w-full hover:bg-red-600 rounded-lg"
      >

        <LogOut size={20}/>

        Logout

      </button>

    </aside>

  );
}