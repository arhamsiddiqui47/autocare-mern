import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider }   from './context/AuthContext';
import Navbar             from './components/Navbar';
import ProtectedRoute     from './components/ProtectedRoute';

import Home               from './pages/Home';
import Login              from './pages/Login';
import Register           from './pages/Register';
import Services           from './pages/Services';
import BookAppointment    from './pages/BookAppointment';
import MyAppointments     from './pages/MyAppointments';
import AdminDashboard     from './pages/admin/AdminDashboard';
import ManageServices     from './pages/admin/ManageServices';
import ManageAppointments from './pages/admin/ManageAppointments';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/login"   element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/book/:serviceId" element={<ProtectedRoute><BookAppointment /></ProtectedRoute>} />
          <Route path="/my-appointments" element={<ProtectedRoute><MyAppointments /></ProtectedRoute>} />
          <Route path="/admin"   element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/services"     element={<ProtectedRoute adminOnly><ManageServices /></ProtectedRoute>} />
          <Route path="/admin/appointments" element={<ProtectedRoute adminOnly><ManageAppointments /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;