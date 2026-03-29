// frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { THEMES } from '../utils/constants';
import { Scissors, Lock, Mail, User, Store, ArrowRight, Home } from 'lucide-react';
import api from '../api';

export default function Register() {
  const navigate = useNavigate();
  const T = THEMES.obsidian;

  const [formData, setFormData] = useState({ shopName: '', ownerName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/register', formData);
      alert(response.data.message);
      navigate('/login'); // Manda o cara pro login depois de criar a conta
    } catch (error) {
      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert("Erro ao conectar com o servidor.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ESTILOS
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif", display:"flex", alignItems:"center", justifyContent:"center", padding: "20px" };
  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:24, padding: "40px", width: "100%", maxWidth: "460px", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:12, padding:"14px", fontWeight:700, cursor:"pointer", fontSize:16, width: "100%", display:"flex", alignItems:"center", justifyContent:"center", gap:"10px", transition:"all .15s", marginTop: "10px", opacity: loading ? 0.7 : 1 };
  const inpWrap = { position: "relative", marginBottom: "20px" };
  const inpIcon = { position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: T.textMuted };
  const inp = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding:"14px 16px 14px 48px", color:T.text, fontSize:15, width:"100%", outline:"none", boxSizing:"border-box" };

  return (
    <div style={pg}>
      <div style={card}>
        <div style={{ textAlign:"center", marginBottom:30 }}>
          <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accentLight})`, display:"flex", alignItems:"center", justifyContent:"center", color:T.bg, margin:"0 auto 16px", boxShadow:`0 8px 32px ${T.accent}44` }}>
            <Scissors size={28} />
          </div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, marginBottom:8 }}>Crie sua Loja</h1>
          <p style={{ color:T.textMuted }}>30 dias grátis. Cancele quando quiser.</p>
        </div>

        <form onSubmit={handleRegister}>
          <div style={inpWrap}>
            <Store size={20} style={inpIcon} />
            <input style={inp} name="shopName" type="text" placeholder="Nome da Barbearia" value={formData.shopName} onChange={handleChange} required />
          </div>

          <div style={inpWrap}>
            <User size={20} style={inpIcon} />
            <input style={inp} name="ownerName" type="text" placeholder="Seu Nome Completo" value={formData.ownerName} onChange={handleChange} required />
          </div>

          <div style={inpWrap}>
            <Mail size={20} style={inpIcon} />
            <input style={inp} name="email" type="email" placeholder="E-mail comercial" value={formData.email} onChange={handleChange} required />
          </div>

          <div style={inpWrap}>
            <Lock size={20} style={inpIcon} />
            <input style={inp} name="password" type="password" placeholder="Crie uma senha forte" minLength="6" value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" style={btn} disabled={loading}>
            {loading ? "Criando sistema..." : <>Abrir minha barbearia <ArrowRight size={20} /></>}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: "20px" }}>
            <button onClick={() => navigate("/")} style={{ background:"transparent", color:T.textMuted, border:"none", cursor:"pointer", fontSize:14, display:"inline-flex", alignItems:"center", gap:"6px" }}>
                <Home size={16} /> Voltar para o início
            </button>
        </div>
      </div>
    </div>
  );
}