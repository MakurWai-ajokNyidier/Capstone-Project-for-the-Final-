import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import api from '../services/api';

import Sidebar from '../components/Sidebar';

import Navbar from '../components/Navbar';

export default function NewCasePage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    patientCode: '',

    patientName: '',

    age: '',

    sex: 'MALE',

    village: '',

    payam: '',

    facility: '',

    symptoms: '',

    onsetDate: '',

    status: 'SUSPECTED',

    outcome: 'UNDER_TREATMENT',

    latitude: '',

    longitude: '',

    notes: ''

  });

  const [message, setMessage] = useState('');

  function handleChange(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const data = {
        ...form,

        age: Number(form.age),

        latitude:
          form.latitude === ''
            ? undefined
            : Number(form.latitude),

        longitude:
          form.longitude === ''
            ? undefined
            : Number(form.longitude)

      };

      await api.post('/cases', data);

      setMessage('Cholera case successfully registered.');

      setTimeout(() => {
        navigate('/cases');
      }, 1200);

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        'Unable to register case.'
      );

    }
  }

  const fields = [

    ['patientCode', 'Patient Code'],

    ['patientName', 'Patient Name (Optional)'],

    ['age', 'Age'],

    ['village', 'Village'],

    ['payam', 'Payam'],

    ['facility', 'Health Facility'],

    ['symptoms', 'Symptoms'],

    ['onsetDate', 'Date of Symptom Onset'],

    ['latitude', 'Latitude (Optional)'],

    ['longitude', 'Longitude (Optional)']

  ];

  return (

    <div className="flex min-h-screen">

      <Sidebar/>

      <main className="flex-1">

        <Navbar/>

        <div className="p-6">

          <div className="bg-white rounded-xl p-7 shadow-sm max-w-4xl">

            <h1 className="text-2xl font-bold text-secondary mb-2">

              Register Cholera Case

            </h1>

            <p className="text-gray-500 mb-6">

              Enter the surveillance information below.

            </p>

            {message && (

              <p className="bg-teal-100 text-teal-800 p-3 mb-5 rounded">

                {message}

              </p>

            )}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >

              {fields.map(([name, label]) => (

                <div key={name}>

                  <label className="block font-medium mb-2">

                    {label}

                  </label>

                  <input
                    name={name}
                    type={
                      name === 'onsetDate'
                        ? 'date'
                        : name === 'age' ||
                          name === 'latitude' ||
                          name === 'longitude'
                          ? 'number'
                          : 'text'
                    }
                    required={[
                      'patientCode',
                      'age',
                      'village',
                      'payam',
                      'facility',
                      'symptoms',
                      'onsetDate'
                    ].includes(name)}
                    step={
                      name === 'latitude' ||
                      name === 'longitude'
                        ? 'any'
                        : undefined
                    }
                    value={form[name]}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                  />

                </div>

              ))}

              <div>

                <label className="block font-medium mb-2">

                  Sex

                </label>

                <select
                  name="sex"
                  value={form.sex}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                >

                  <option value="MALE">Male</option>

                  <option value="FEMALE">Female</option>

                  <option value="OTHER">Other</option>

                </select>

              </div>

              <div>

                <label className="block font-medium mb-2">

                  Case Classification

                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                >

                  <option value="SUSPECTED">Suspected</option>

                  <option value="CONFIRMED">Confirmed</option>

                </select>

              </div>

              <div>

                <label className="block font-medium mb-2">

                  Patient Outcome

                </label>

                <select
                  name="outcome"
                  value={form.outcome}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
                >

                  <option value="UNDER_TREATMENT">

                    Under Treatment

                  </option>

                  <option value="RECOVERED">

                    Recovered

                  </option>

                  <option value="DECEASED">

                    Deceased

                  </option>

                  <option value="REFERRED">

                    Referred

                  </option>

                </select>

              </div>

              <div className="md:col-span-2">

                <label className="block font-medium mb-2">

                  Additional Notes

                </label>

                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  rows="3"
                />

              </div>

              <button className="md:col-span-2 bg-primary text-white p-3 rounded-lg">

                Submit Case Report

              </button>

            </form>

          </div>

        </div>

      </main>

    </div>

  );
}