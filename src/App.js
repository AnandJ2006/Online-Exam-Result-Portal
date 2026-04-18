import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './Common/AuthContext';
import PrivateRoute from './Common/PrivateRoute';
import Login from './Pages/Login';
import StudentDashboard from './Pages/StudentDashboard';
import FacultyDashboard from './Pages/FacultyDashboard';
import AddResult from './Components/AddResult';
import EditResult from './Components/ViewResult';
import AdminPanel from './Components/AdminPanel';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          
          <Route
            path='/student-dashboard'
            element={
              <PrivateRoute requiredRole="student">
                <StudentDashboard />
              </PrivateRoute>
            }
          />

          <Route
            path='/faculty-dashboard'
            element={
              <PrivateRoute requiredRole="faculty">
                <FacultyDashboard />
              </PrivateRoute>
            }
          />

          <Route
            path='/admin-panel'
            element={
              <PrivateRoute requiredRole="faculty">
                <AdminPanel />
              </PrivateRoute>
            }
          />

          <Route
            path='/add-result'
            element={
              <PrivateRoute requiredRole="faculty">
                <AddResult />
              </PrivateRoute>
            }
          />

          <Route
            path='/edit-result/:resultId'
            element={
              <PrivateRoute requiredRole="faculty">
                <EditResult />
              </PrivateRoute>
            }
          />

          <Route path='*' element={<Navigate to='/' />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
