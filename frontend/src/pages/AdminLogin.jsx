// frontend/src/pages/AdminLogin.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { THEMES } from '../utils/constants';
import { Scissors, Lock, Mail, ArrowRight, Home } from 'lucide-react';
import api from '../api'; // IMPORTANDO NOSSA CONEXÃO COM O NODE.JS

export default function AdminLogin() {
  const navigate = useNavigate();
  const T = THEMES.obsidian;

  const [email, setEmail] = useState('admin@navalhareal.com');
  const [password, setPassword] = useState('12345678');
  const [loading, setLoading] = useState(false); // Para dar um feedback visual

  // ... (mantenha as variáveis de estilo pg, card, btn, etc. iguais) ...
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", padding: "20px" };
  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:24, padding: "40px", width: "100%", maxWidth: "420px", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:12, padding:"14px", fontWeight:700, cursor:"pointer", fontSize:16, width: "100%", display:"flex", alignItems:"center", justifyContent:"center", gap:"10px", transition:"all .15s", marginTop: "10px" };
  const inpWrap = { position: "relative", marginBottom: "20px" };
  const inpIcon = { position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: T.textMuted };
  const inp = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 16px 14px 48px", color:T.text, fontSize:16, width:"100%", outline:"none", boxSizing:"border-box" };
  const ghost = { background:"transparent", color:T.textMuted, border:"none", cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", gap:"6px", marginTop: "20px" };

  // A NOVA FUNÇÃO DE LOGIN REAL!
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Bate lá no nosso Node.js
      const response = await api.post('/auth/login', { email, password });
      
      // Se deu certo, o Node.js mandou o token e os dados do usuário. Vamos guardar no navegador!
      localStorage.setItem('@BarberFlow:token', response.data.token);
      localStorage.setItem('@BarberFlow:user', JSON.stringify(response.data.user));

      // Redireciona para o painel
      navigate('/admin');
      
    } catch (error) {
      // Se a senha estiver errada, o Node.js manda um erro 401
      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert("Erro ao conectar com o servidor. O backend está rodando?");
      }
    } finally {
      setLoading(false);
    }
  };

  // ... (mantenha o return com o formulário igual, só mudando o texto do botão para mostrar "Carregando..." se o loading for true)
  return (
    <div style={pg}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:opsz,wght@9..40,400;500;700&display=swap" rel="stylesheet"/>
      
      <div style={card}>
        {/* LOGO E TÍTULO */}
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ width:64, height:64, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accentLight})`, display:"flex", alignItems:"center", justifyContent:"center", color:T.bg, margin:"0 auto 20px", boxShadow:`0 8px 32px ${T.accent}44` }}>
            <Scissors size={32} />
          </div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:800, marginBottom:8 }}>BarberFlow</h1>
          <p style={{ color:T.textMuted }}>Área restrita do estabelecimento</p>
        </div>

        {/* FORMULÁRIO */}
        <form onSubmit={handleLogin}>
          <div style={inpWrap}>
            <Mail size={20} style={inpIcon} />
            <input style={inp} type="email" placeholder="Seu e-mail profissional" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <div style={inpWrap}>
            <Lock size={20} style={inpIcon} />
            <input style={inp} type="password" placeholder="Sua senha secreta" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <button type="submit" style={btn} disabled={loading}>
            {loading ? "Verificando..." : <>Entrar no Painel <ArrowRight size={20} /></>}
          </button>
        </form>

        <div style={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
            <button onClick={() => navigate("/")} style={ghost}>
                <Home size={16} /> Voltar para o início
            </button>
        </div>
      </div>
    </div>
  );
}