import { useEffect, useState } from 'react';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

export default function CasesPage() {

  const [cases, setCases] = useState([]);

  useEffect(() => {

    api.get('/cases')

      .then(response => setCases(response.data))

      .catch(error => console.error(error));

  }, []);

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <h1 className="text-2xl font-bold mb-6">

            Patient and Case Records

          </h1>

          <div className="bg-white rounded-xl shadow overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-4">Patient Code</th>

                  <th>Age</th>

                  <th>Sex</th>

                  <th>Village</th>

                  <th>Payam</th>

                  <th>Facility</th>

                  <th>Status</th>

                  <th>Outcome</th>

                </tr>

              </thead>

              <tbody>

                {cases.map(item => (

                  <tr
                    key={item.id}
                    className="border-t"
                  >

                    <td className="p-4">

                      {item.patientCode}

                    </td>

                    <td>{item.age}</td>

                    <td>{item.sex}</td>

                    <td>{item.village}</td>

                    <td>{item.payam}</td>

                    <td>{item.facility}</td>

                    <td>

                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">

                        {item.status}

                      </span>

                    </td>

                    <td>{item.outcome}</td>

                  </tr>

                ))}

              </tbody>

            </table>

            {cases.length === 0 && (

              <p className="p-5 text-center text-gray-500">

                No patient records found.

              </p>

            )}

          </div>

        </div>

      </main>

    </div>

  );
}