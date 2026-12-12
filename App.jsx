import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import LoginPage from './pages/LoginPage';

import Dashboard from './pages/Dashboard';

import CasesPage from './pages/CasesPage';

import NewCasePage from './pages/NewCasePage';

import ReportsPage from './pages/ReportsPage';

import AlertsPage from './pages/AlertsPage';

import AdminPage from './pages/AdminPage';

import ProtectedRoute from './components/ProtectedRoute';

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<LoginPage/>}
        />

        <Route element={<ProtectedRoute/>}>

          <Route
            path="/dashboard"
            element={<Dashboard/>}
          />

          <Route
            path="/cases"
            element={<CasesPage/>}
          />

          <Route
            path="/new-case"
            element={<NewCasePage/>}
          />

          <Route
            path="/reports"
            element={<ReportsPage/>}
          />

          <Route
            path="/alerts"
            element={<AlertsPage/>}
          />

          <Route
            path="/admin"
            element={<AdminPage/>}
          />

        </Route>

        <Route
          path="/"
          element={<Navigate to="/dashboard" replace/>}
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace/>}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;