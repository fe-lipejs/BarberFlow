// frontend/src/pages/AdminDashboard.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { THEMES, INIT_APTS } from '../utils/constants';

import { 
  LayoutDashboard, CalendarDays, Scissors, Users, 
  CalendarOff, Palette, Bell, LogOut, Menu, X, DollarSign, Star, Upload, Image as ImageIcon
} from 'lucide-react';

import AppointmentsManager from '../components/Admin/AppointmentsManager';
import ServicesManager from '../components/Admin/ServicesManager';
import StaffManager from '../components/Admin/StaffManager';
import CalendarManager from '../components/Admin/CalendarManager';

const NAV = [
  { id:"dashboard", icon: LayoutDashboard, label:"Dashboard", roles: ['admin', 'barber'] },
  { id:"appointments", icon: CalendarDays, label:"Agendamentos", roles: ['admin', 'barber'] },
  { id:"services", icon: Scissors, label:"Serviços", roles: ['admin'] },
  { id:"staff", icon: Users, label:"Equipe", roles: ['admin'] },
  { id:"calendar", icon: CalendarOff, label:"Calendário", roles: ['admin', 'barber'] },
  { id:"customize", icon: Palette, label:"Personalizar", roles: ['admin'] },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  // SEGURANÇA ALTA
  const token = sessionStorage.getItem('@BarberFlow:token');
  const user = JSON.parse(sessionStorage.getItem('@BarberFlow:user') || '{}');

  const [shopData, setShopData] = useState({ name: "Carregando...", bio: "", logo_url: null, theme: "obsidian", operating_hours: null });
  const [adminSection, setAdminSection] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // O controle do celular
  const [apts] = useState(INIT_APTS);

  const api = axios.create({ baseURL: 'http://localhost:5000/api', headers: { Authorization: `Bearer ${token}` } });

  useEffect(() => {
    if (!token) handleLogout();
    else {
      api.get('/shop/settings')
        .then(res => setShopData({ ...res.data, operating_hours: res.data.operating_hours || {} }))
        .catch(err => { if (err.response?.status === 401) handleLogout(); });
    }
  }, [token]);

  const handleLogout = () => {
    sessionStorage.clear();
    window.location.replace('/login');
  };

  const T = THEMES[shopData.theme] || THEMES.obsidian;
  const pg = { minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'DM Sans',sans-serif", display:"flex" };

  // VIEWS GLOBAIS
  const DashboardView = () => (
    <div>
      <h2 style={{ marginBottom: 20, fontSize: 24 }}>Visão Geral</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:20, marginBottom:28 }}>
        {[
          { l:"Agendamentos Hoje", v:apts.length, icon: CalendarDays, c:T.accent },
          { l:"Faturamento (Mock)", v:`R$ 450`, icon: DollarSign, c:"#22c55e" },
          { l:"Sua Avaliação", v:"4.9", icon: Star, c:"#f59e0b" },
        ].map(kpi => {
          const KpiIcon = kpi.icon;
          return (
            <div key={kpi.l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                <span style={{ color:T.textMuted, fontSize:13 }}>{kpi.l}</span>
                <span style={{ color: kpi.c }}><KpiIcon size={22} fill={kpi.l === "Sua Avaliação" ? "currentColor" : "none"}/></span>
              </div>
              <div style={{ fontSize:26, fontWeight:800, color:kpi.c }}>{kpi.v}</div>
            </div>
          )
        })}
      </div>
    </div>
  );

  const CustomizeView = () => {
    const fileInputRef = useRef(null);
    const [localData, setLocalData] = useState(shopData);
    const diasSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

    const handleSave = async () => {
      try {
        await api.put('/shop/settings', localData);
        setShopData(localData);
        alert('Configurações salvas!');
      } catch (e) { alert('Erro ao salvar'); }
    };

    const handleLogoUpload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const formData = new FormData();
      formData.append('logo', file);
      try {
        const res = await api.post('/shop/upload-logo', formData);
        setLocalData({...localData, logo_url: res.data.logo_url});
        setShopData({...shopData, logo_url: res.data.logo_url});
        alert('Logo atualizada!');
      } catch (e) { alert('Erro no upload da logo'); }
    };

    return (
      <div style={{ maxWidth: 900 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
           <div>
             <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Personalizar Loja</h2>
             <p style={{ color:T.textMuted, marginTop: 4, fontSize: 14 }}>Aparência e funcionamento do seu espaço.</p>
           </div>
           <button onClick={handleSave} style={{ background: T.accent, color: T.bg, padding: "10px 20px", borderRadius: 8, fontWeight: 700, border: "none", cursor: "pointer" }}>Salvar Tudo</button>
        </div>

        {/* LOGO */}
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 26, marginBottom: 20 }}>
          <h3 style={{ marginBottom: 20, fontSize: 16 }}>🖼️ Logomarca</h3>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: T.surfaceAlt, overflow: 'hidden', border: `2px dashed ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {localData.logo_url ? <img src={localData.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon color={T.textMuted} />}
            </div>
            <div>
              <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleLogoUpload} />
              <button onClick={() => fileInputRef.current.click()} style={{ background: T.surfaceAlt, color: T.text, border: `1px solid ${T.border}`, padding: '10px 16px', borderRadius: 8, cursor: 'pointer', fontWeight: 700, display: 'flex', gap: 8, alignItems: 'center' }}><Upload size={16}/> Mudar Foto</button>
            </div>
          </div>
        </div>

        {/* HORÁRIOS */}
        <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 26 }}>
          <h3 style={{ marginBottom: 20, fontSize: 16 }}>⏰ Horários de Funcionamento</h3>
          <p style={{ color: T.textMuted, fontSize: 13, marginBottom: 20 }}>Defina os horários em que a loja está aberta. A agenda vai respeitar este limite.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {diasSemana.map(dia => (
              <div key={dia} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: T.surfaceAlt, borderRadius: 12, border: `1px solid ${T.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "120px" }}>
                  <input type="checkbox" checked={localData.operating_hours[dia]?.isOpen} onChange={e => setLocalData({...localData, operating_hours: {...localData.operating_hours, [dia]: {...localData.operating_hours[dia], isOpen: e.target.checked}}})} style={{ width: 18, height: 18, accentColor: T.accent, cursor: "pointer" }} />
                  <span style={{ textTransform: "capitalize", fontWeight: localData.operating_hours[dia]?.isOpen ? 700 : 400, color: localData.operating_hours[dia]?.isOpen ? T.text : T.textMuted }}>{dia}</span>
                </div>
                {localData.operating_hours[dia]?.isOpen ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <input type="time" value={localData.operating_hours[dia]?.open} onChange={e => setLocalData({...localData, operating_hours: {...localData.operating_hours, [dia]: {...localData.operating_hours[dia], open: e.target.value}}})} style={{ background: T.bg, border: `1px solid ${T.border}`, color: T.text, padding: "8px", borderRadius: 8, outline: "none" }} />
                    <span style={{ color: T.textMuted }}>até</span>
                    <input type="time" value={localData.operating_hours[dia]?.close} onChange={e => setLocalData({...localData, operating_hours: {...localData.operating_hours, [dia]: {...localData.operating_hours[dia], close: e.target.value}}})} style={{ background: T.bg, border: `1px solid ${T.border}`, color: T.text, padding: "8px", borderRadius: 8, outline: "none" }} />
                  </div>
                ) : <div style={{ color: "#ef4444", fontSize: 13, fontWeight: 700 }}>Fechado</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={pg}>
      {/* OVERLAY MOBILE */}
      <div className={`mobile-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)} />

      {/* SIDEBAR */}
      <div className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`} style={{ background:T.surface, borderRight:`1px solid ${T.border}`, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"20px 18px", borderBottom:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, overflow: 'hidden' }}>
            <div style={{ width:38, height:38, borderRadius: 10, background: T.accent, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                {shopData.logo_url ? <img src={shopData.logo_url} style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:10}}/> : <Scissors size={20} color={T.bg} />}
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, color: T.text, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', width: 140 }}>{shopData.name}</div>
              <div style={{ color:T.textMuted, fontSize:11, textTransform: 'uppercase', letterSpacing: 1 }}>{user.role}</div>
            </div>
          </div>
          <button className="hamburger-btn" style={{ color: T.text }} onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>
        
        <nav style={{ flex:1, padding:"15px 0", overflowY:"auto" }}>
          {NAV.filter(item => item.roles.includes(user.role)).map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => { setAdminSection(item.id); setIsSidebarOpen(false); }}
                style={{ width:"100%", padding:"12px 20px", display:"flex", alignItems:"center", gap:14, background:adminSection===item.id?T.accentDim:"transparent", border:"none", cursor:"pointer", color:adminSection===item.id?T.accent:T.textMuted, fontSize:14, fontWeight:adminSection===item.id?700:400, textAlign:"left", borderLeft:`4px solid ${adminSection===item.id?T.accent:"transparent"}`, transition:"all .2s" }}
              >
                <Icon size={18} /> {item.label}
              </button>
            );
          })}
        </nav>
        
        <div style={{ padding: 20, borderTop:`1px solid ${T.border}` }}>
          <button onClick={handleLogout} style={{ width:"100%", padding:"12px", borderRadius: 10, background:"#ef444415", border:"1px solid #ef444433", cursor:"pointer", color:"#ef4444", fontSize:14, fontWeight: 700, display: "flex", gap: 10, alignItems: "center", justifyContent: "center" }}>
            <LogOut size={16} /> Sair do Sistema
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="admin-main" style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        <header style={{ height:70, background:T.surface, borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 25px" }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button className="hamburger-btn" style={{ color: T.text, background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 style={{ fontSize:20, fontWeight:700, margin: 0 }}>{NAV.find(n=>n.id===adminSection)?.label}</h1>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <Bell size={20} color={T.textMuted} style={{ cursor: 'pointer' }} />
            <div style={{ width:38, height:38, borderRadius:"50%", background: T.surfaceAlt, border: `1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:T.text, fontSize:15 }}>{user.name?.charAt(0)}</div>
          </div>
        </header>
        
        <main style={{ padding: "30px", flex:1, overflowY: "auto" }}>
          {adminSection === "dashboard" && <DashboardView />}
          {adminSection === "customize" && <CustomizeView />}
          {adminSection === "appointments" && <AppointmentsManager T={T} />}
          {adminSection === "services" && <ServicesManager T={T} />}
          {adminSection === "staff" && <StaffManager T={T} />}
          {adminSection === "calendar" && <CalendarManager T={T} />}
        </main>
      </div>
    </div>
  );
}