// frontend/src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  // ATENÇÃO AQUI: Deve ser sessionStorage!
  const token = sessionStorage.getItem('@BarberFlow:token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}