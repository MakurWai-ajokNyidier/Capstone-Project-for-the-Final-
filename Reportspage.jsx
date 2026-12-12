import { useState } from 'react';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

export default function ReportsPage() {

  const [start, setStart] = useState('');

  const [end, setEnd] = useState('');

  const [report, setReport] = useState(null);

  const [error, setError] = useState('');

  async function generate() {

    setError('');

    if (!start || !end || start > end) {

      setError('Select a valid reporting period.');

      return;
    }

    try {

      const response = await api.get('/reports', {

        params: {
          start,
          end
        }

      });

      setReport(response.data);

    } catch (error) {

      setError('Unable to generate report.');

    }
  }

  function downloadCSV() {

    if (!report) return;

    const headers = [
      'Patient Code',
      'Age',
      'Sex',
      'Village',
      'Payam',
      'Facility',
      'Status',
      'Outcome'
    ];

    const rows = report.records.map(item => [

      item.patientCode,
      item.age,
      item.sex,
      item.village,
      item.payam,
      item.facility,
      item.status,
      item.outcome

    ]);

    const csv = [
      headers,
      ...rows
    ].map(row =>
      row.map(value =>
        `"${String(value ?? '').replace(/"/g, '""')}"`
      ).join(',')
    ).join('\n');

    const blob = new Blob(
      [csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;

    link.download = 'cholera-surveillance-report.csv';

    link.click();

    URL.revokeObjectURL(url);
  }

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <h1 className="text-2xl font-bold mb-6">

            Cholera Surveillance Reports

          </h1>

          <div className="bg-white p-6 rounded-xl shadow-sm">

            <div className="flex flex-wrap gap-4">

              <input
                type="date"
                value={start}
                onChange={e => setStart(e.target.value)}
                className="border p-3 rounded-lg"
              />

              <input
                type="date"
                value={end}
                onChange={e => setEnd(e.target.value)}
                className="border p-3 rounded-lg"
              />

              <button
                onClick={generate}
                className="bg-primary text-white px-6 rounded-lg"
              >

                Generate Report

              </button>

            </div>

            {error && (

              <p className="text-red-600 mt-4">{error}</p>

            )}

            {report && (

              <div className="mt-8">

                <h2 className="font-bold text-xl mb-5">

                  Report Summary

                </h2>

                <p>Total Cases: {report.totalCases}</p>

                <p>Deaths: {report.deaths}</p>

                <p>Recovered: {report.recovered}</p>

                <p>Suspected: {report.suspected}</p>

                <p>Confirmed: {report.confirmed}</p>

                <button
                  onClick={downloadCSV}
                  className="bg-green-600 text-white p-3 mt-5 rounded-lg"
                >

                  Download CSV Report

                </button>

              </div>

            )}

          </div>

        </div>

      </main>

    </div>

  );
}