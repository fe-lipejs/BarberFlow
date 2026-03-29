// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Shop from './pages/Shop';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Explore from './pages/Explore';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* ROTAS PÚBLICAS */}
        <Route path="/" element={<Landing />} />
        <Route path="/explorar" element={<Explore />} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/cadastro" element={<Register />} />
        <Route path="/:shopLink" element={<Shop />} />

        {/* PAINEL ADMIN (PROTEÇÃO ALTA) */}
        {/* Usamos o caminho /admin/* para que o Dashboard 
            possa gerenciar suas próprias sub-seções internamente 
        */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* REDIRECIONAMENTO DE SEGURANÇA */}
        <Route path="/dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;