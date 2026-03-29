import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, roleRequired }) {
  const token = sessionStorage.getItem('@BarberFlow:token');
  const user = JSON.parse(sessionStorage.getItem('@BarberFlow:user'));

  // 1. Se não tem token, tchau!
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Se a página exige ser Admin e você é Staff, tchau!
  if (roleRequired && user.role !== roleRequired) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}