// frontend/src/pages/AdminDashboard.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  THEMES, DAYS, MONTHS, STATUS_COLOR, STATUS_LABEL, 
  INIT_SERVICES, INIT_STAFF 
} from '../utils/constants';

import AppointmentsManager from '../components/Admin/AppointmentsManager';
import ServicesManager from '../components/Admin/ServicesManager';
import StaffManager from '../components/Admin/StaffManager';
import CalendarManager from '../components/Admin/CalendarManager';

// Ícones profissionais (Lucide React)
import { 
  LayoutDashboard, CalendarDays, Scissors, Users, 
  CalendarOff, Palette, Bell, LogOut, ExternalLink, Menu, X 
} from 'lucide-react';

const INIT_APTS = [
  { id:1, client:"João Silva", phone:"27 99111-2233", service:"Corte + Barba", staffId:1, date:"2026-03-28", time:"09:00", status:"confirmed", paid:35, total:70 },
  { id:2, client:"Pedro Costa", phone:"27 98222-3344", service:"Corte Masculino", staffId:1, date:"2026-03-28", time:"10:00", status:"done", paid:45, total:45 },
];

const NAV = [
  { id:"dashboard", icon: LayoutDashboard, label:"Dashboard" },
  { id:"appointments", icon: CalendarDays, label:"Agendamentos" },
  { id:"services", icon: Scissors, label:"Serviços" },
  { id:"staff", icon: Users, label:"Equipe" },
  { id:"calendar", icon: CalendarOff, label:"Calendário" },
  { id:"customize", icon: Palette, label:"Personalizar" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  // ===================== ESTADOS GLOBAIS DO ADMIN =====================
  const [adminSection, setAdminSection] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [themeId, setThemeId] = useState("obsidian");
  const [shopName, setShopName] = useState("Navalha Real");
  
  const [services, setServices] = useState(INIT_SERVICES);
  const [staff, setStaff] = useState(INIT_STAFF);
  const [apts, setApts] = useState(INIT_APTS);
  const [showNotif, setShowNotif] = useState(false);

  const T = THEMES[themeId];
  const todayA = apts.filter(a => a.date === "2026-03-28");

  // ===================== ESTILOS REUTILIZÁVEIS =====================
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif", display:"flex" };
  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16 };

  // ===================== SUB-COMPONENTES (TELAS) =====================
  const DashboardView = () => {
    const paid = todayA.reduce((s,a)=>s+a.paid,0);
    return (
      <div>
        <p style={{ color:T.textMuted, marginBottom:24, fontSize:15 }}>Resumo de Hoje</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:16, marginBottom:28 }}>
          {[
            { l:"Agendamentos", v:todayA.length, i:"📅", c:T.accent },
            { l:"Receita Hoje", v:`R$ ${paid}`, i:"💰", c:"#22c55e" },
            { l:"Avaliação", v:"4.9 ⭐", i:"⭐", c:"#f59e0b" },
          ].map(kpi => (
            <div key={kpi.l} style={{ ...card, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                <span style={{ color:T.textMuted, fontSize:13 }}>{kpi.l}</span>
                <span style={{ fontSize:22 }}>{kpi.i}</span>
              </div>
              <div style={{ fontSize:26, fontWeight:800, color:kpi.c }}>{kpi.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const CustomizeView = () => (
    <div>
      <p style={{ color:T.textMuted, marginBottom:32 }}>Personalize a aparência do seu link público</p>
      <div style={{ ...card, padding:26, marginBottom:22 }}>
        <h3 style={{ fontWeight:700, marginBottom:20, fontSize:17 }}>🎨 Escolha o Tema</h3>
        
        <div className="theme-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
          {Object.values(THEMES).map(th => (
            <div key={th.id} onClick={() => setThemeId(th.id)}
              style={{ borderRadius:12, overflow:"hidden", cursor:"pointer", border:`2px solid ${themeId===th.id?T.accent:"transparent"}`, transform:themeId===th.id?"scale(1.02)":"scale(1)" }}
            >
              <div style={{ height:56, background:`linear-gradient(135deg,${th.bg} 0%,${th.surfaceAlt} 100%)`, position:"relative" }}>
                <div style={{ position:"absolute", bottom:0, left:0, right:0, height:4, background:`linear-gradient(90deg,${th.accent},${th.accentLight})` }}/>
                <div style={{ position:"absolute", top:8, left:8, fontSize:14, color:th.accent }}>{th.emoji}</div>
              </div>
              <div style={{ padding:"10px 12px", background:th.surface, borderTop:`1px solid ${th.border}` }}>
                <div style={{ fontSize:12, fontWeight:700, color:th.text }}>{th.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ===================== RENDERIZAÇÃO DO LAYOUT =====================
  return (
    <div style={pg}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"/>
      
      {/* OVERLAY: Fundo escuro no mobile */}
      <div 
        className={`mobile-overlay ${isSidebarOpen ? 'open' : ''}`} 
        onClick={() => setIsSidebarOpen(false)} 
      />

      {/* 1. BARRA LATERAL (SIDEBAR) */}
      <div 
        className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`} 
        style={{ background:T.surface, borderRight:`1px solid ${T.border}`, display:"flex", flexDirection:"column" }}
      >
        <div style={{ padding:"20px 18px", borderBottom:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:38, height:38, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accentLight})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>💈</div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, color: T.text }}>{shopName}</div>
              <div style={{ color:T.textMuted, fontSize:12 }}>Painel Admin</div>
            </div>
          </div>
          <button className="hamburger-btn" style={{ color: T.text }} onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <nav style={{ flex:1, padding:"10px 0", overflowY:"auto" }}>
          {NAV.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} 
                onClick={() => { 
                  setAdminSection(item.id);
                  setIsSidebarOpen(false); 
                }}
                style={{ width:"100%", padding:"11px 18px", display:"flex", alignItems:"center", gap:12, background:adminSection===item.id?T.accentDim:"transparent", border:"none", cursor:"pointer", color:adminSection===item.id?T.accent:T.textMuted, fontSize:14, fontWeight:adminSection===item.id?700:400, textAlign:"left", borderLeft:`3px solid ${adminSection===item.id?T.accent:"transparent"}`, transition:"all .15s" }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
        
        <div style={{ padding:"8px 0", borderTop:`1px solid ${T.border}` }}>
          <button onClick={() => navigate("/navalha-real")} style={{ width:"100%", padding:"10px 18px", display:"flex", alignItems:"center", gap:10, background:"none", border:"none", cursor:"pointer", color:T.textMuted, fontSize:13 }}>
            <ExternalLink size={16} /> Ver loja pública
          </button>
          <button onClick={() => navigate("/")} style={{ width:"100%", padding:"10px 18px", display:"flex", alignItems:"center", gap:10, background:"none", border:"none", cursor:"pointer", color:"#ef4444", fontSize:13 }}>
            <LogOut size={16} /> Sair
          </button>
        </div>
      </div>

      {/* 2. ÁREA PRINCIPAL (MAIN CONTENT) */}
      <div className="admin-main">
        
        {/* Cabeçalho */}
        <div style={{ height:60, background:T.surface, borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", position:"sticky", top:0, zIndex:40 }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button 
              className="hamburger-btn" 
              style={{ color: T.text }} 
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 style={{ fontSize:18, fontWeight:700 }}>{NAV.find(n=>n.id===adminSection)?.label}</h1>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <button onClick={() => setShowNotif(!showNotif)} style={{ background:"none", border:"none", cursor:"pointer", color: T.textMuted }}>
              <Bell size={20} />
            </button>
            <div style={{ width:34, height:34, borderRadius:"50%", background:`linear-gradient(135deg,${T.accent},${T.accentLight})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:T.btnText, fontSize:15 }}>A</div>
          </div>
        </div>
        
        {/* Conteúdo Dinâmico */}
        <div style={{ padding: "20px", flex:1 }}>
          {adminSection === "dashboard" && <DashboardView />}
          {adminSection === "customize" && <CustomizeView />}
          
          {/* RENDERIZANDO OS COMPONENTES QUE ACABAMOS DE CRIAR! */}
          {adminSection === "appointments" && <AppointmentsManager T={T} />}
          {adminSection === "services" && <ServicesManager T={T} />}
          {adminSection === "staff" && <StaffManager T={T} />}
          {adminSection === "calendar" && <CalendarManager T={T} />}
        </div>
        
      </div>
    </div>
  );
}