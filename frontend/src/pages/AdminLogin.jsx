// frontend/src/pages/AdminLogin.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Scissors, Mail, Lock, ArrowRight, Home } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // SÓ REDIRECIONA SE O TOKEN REALMENTE EXISTIR NA SESSION
  useEffect(() => {
    const token = sessionStorage.getItem('@BarberFlow:token');
    if (token) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      // SALVANDO NA SESSION (SEGURANÇA ALTA)
      sessionStorage.setItem('@BarberFlow:token', response.data.token);
      sessionStorage.setItem('@BarberFlow:user', JSON.stringify(response.data.user));

      // VAI PARA O ADMIN E SUBSTITUI A HISTÓRIA (IMPEDE VOLTAR)
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  // ESTILOS (Mantenha os seus se preferir, aqui vai um padrão dark clean)
  const containerStyle = { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0b', fontFamily: "'DM Sans', sans-serif" };
  const cardStyle = { background: '#141417', padding: '40px', borderRadius: '24px', width: '100%', maxWidth: '400px', border: '1px solid #232326', textAlign: 'center' };
  const inputStyle = { width: '100%', padding: '14px', marginBottom: '15px', background: '#1c1c1f', border: '1px solid #2d2d30', borderRadius: '12px', color: '#fff', outline: 'none', boxSizing: 'border-box' };
  const btnStyle = { width: '100%', padding: '14px', background: '#d4af37', color: '#000', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ width: 60, height: 60, background: '#d4af3722', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#d4af37' }}>
          <Scissors size={28} />
        </div>
        <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: '800', marginBottom: '10px' }}>BarberFlow</h1>
        <p style={{ color: '#a1a1aa', fontSize: '14px', marginBottom: '30px' }}>Área restrita do estabelecimento</p>

        {error && <div style={{ background: '#ef444415', color: '#ef4444', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px' }}>{error}</div>}

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="E-mail" style={inputStyle} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Senha" style={inputStyle} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" style={btnStyle} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar no Painel'} <ArrowRight size={18} />
          </button>
        </form>

        <Link to="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '25px', color: '#a1a1aa', textDecoration: 'none', fontSize: '13px' }}>
          <Home size={14} /> Voltar para o início
        </Link>
      </div>
    </div>
  );
}