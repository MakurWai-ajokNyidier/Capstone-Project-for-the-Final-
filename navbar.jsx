import { Bell, UserCircle } from 'lucide-react';

export default function Navbar() {

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  return (

    <header className="bg-white shadow-sm p-4 flex justify-between items-center">

      <div>

        <h2 className="font-bold text-secondary">

          Cholera Outbreak Monitoring

        </h2>

        <p className="text-xs text-gray-500">

          Yirol East County, Lakes State

        </p>

      </div>

      <div className="flex items-center gap-5">

        <Bell className="text-gray-500"/>

        <div className="flex items-center gap-2">

          <UserCircle size={28}/>

          <div>

            <p className="font-semibold text-sm">

              {user.fullName}

            </p>

            <p className="text-xs text-gray-500">

              {user.role}

            </p>

          </div>

        </div>

      </div>

    </header>

  );
}