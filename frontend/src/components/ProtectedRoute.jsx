// frontend/src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('@BarberFlow:token');

  // Se NÃO tem token, ele nem renderiza os "children" (o Admin),
  // ele já retorna um comando de redirecionamento imediato.
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}