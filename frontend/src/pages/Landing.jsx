// frontend/src/pages/Landing.jsx
import { useNavigate } from 'react-router-dom';
import { THEMES } from '../utils/constants';

const Landing = () => {
  const navigate = useNavigate();
  const T = THEMES.obsidian; // Tema padrão da landing page

  // Estilos reaproveitados
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:10, padding:"12px 24px", fontWeight:700, cursor:"pointer", fontSize:15, transition:"all .15s" };
  const ghost = { background:"transparent", color:T.accent, border:`1px solid ${T.border}`, borderRadius:10, padding:"11px 24px", fontWeight:600, cursor:"pointer", fontSize:15 };
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif", overflow:"hidden" };
  const badge = (c) => ({ background:c+"22", color:c, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:700, display:"inline-block" });

  return (
    <div style={pg}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"/>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, borderBottom:`1px solid ${T.border}`, background:T.bg+"d8", backdropFilter:"blur(20px)", padding:"0 5%" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ fontSize:26, color:T.accent }}>💈</span>
            <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700 }}>BarberFlow</span>
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button onClick={() => navigate("/login")} style={ghost}>Área Admin</button>
            <button onClick={() => navigate("/navalha-real")} style={btn}>Ver Demo →</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ paddingTop:130, paddingBottom:80, textAlign:"center", position:"relative" }}>
        <div style={{ position:"absolute", inset:0, background:T.heroGrad, pointerEvents:"none" }}/>
        <div style={{ position:"relative", maxWidth:900, margin:"0 auto", padding:"0 5%" }}>
          <div style={{ ...badge(T.accent), marginBottom:28, fontSize:13, letterSpacing:.5 }}>🌍 PLATAFORMA GLOBAL DE AGENDAMENTOS</div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(38px,7.5vw,78px)", fontWeight:900, lineHeight:1.08, marginBottom:28, color:T.text }}>
            Seu tempo é<br/><span style={{ color:T.accent, fontStyle:"italic" }}>precioso demais</span><br/>pra filas.
          </h1>
          <p style={{ fontSize:"clamp(16px,2vw,20px)", color:T.textMuted, maxWidth:580, margin:"0 auto 44px", lineHeight:1.75 }}>
            Conecta clientes com as melhores barbearias e salões. Agende em segundos, apareça no horário exato.
          </p>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <button onClick={() => navigate("/navalha-real")} style={{ ...btn, fontSize:17, padding:"16px 40px", borderRadius:50 }}>✂ Agendar Agora</button>
            <button onClick={() => navigate("/login")} style={{ ...ghost, fontSize:17, padding:"16px 40px", borderRadius:50 }}>Sou Proprietário</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;