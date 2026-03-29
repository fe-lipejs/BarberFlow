// frontend/src/pages/AdminDashboard.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { THEMES, INIT_APTS } from '../utils/constants';

import { 
  LayoutDashboard, CalendarDays, Scissors, Users, 
  CalendarOff, Palette, Bell, LogOut, ExternalLink, Menu, X, DollarSign, Star, Upload, Image as ImageIcon
} from 'lucide-react';

import AppointmentsManager from '../components/Admin/AppointmentsManager';
import ServicesManager from '../components/Admin/ServicesManager';
import StaffManager from '../components/Admin/StaffManager';
import CalendarManager from '../components/Admin/CalendarManager';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('@BarberFlow:token');

  // ===================== ESTADOS GLOBAIS (SINCRONIZADOS COM O BANCO) =====================
  const [shopData, setShopData] = useState({
    name: "Carregando...",
    bio: "",
    logo_url: null,
    theme: "obsidian",
    operating_hours: null
  });
  
  const [adminSection, setAdminSection] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [apts] = useState(INIT_APTS);

  // Instância do Axios com o Token
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  });

  // ===================== BUSCAR DADOS REAIS DO BANCO AO ENTRAR =====================
  const fetchShopSettings = async () => {
    try {
      const response = await api.get('/shop/settings');
      setShopData({
        ...response.data,
        operating_hours: response.data.operating_hours || {
          domingo: { isOpen: false, open: '09:00', close: '13:00' },
          segunda: { isOpen: true, open: '09:00', close: '19:00' },
          terca: { isOpen: true, open: '09:00', close: '19:00' },
          quarta: { isOpen: true, open: '09:00', close: '19:00' },
          quinta: { isOpen: true, open: '09:00', close: '19:00' },
          sexta: { isOpen: true, open: '09:00', close: '20:00' },
          sabado: { isOpen: true, open: '09:00', close: '18:00' },
        }
      });
    } catch (error) {
      if (error.response?.status === 401) navigate('/login');
    }
  };

  useEffect(() => {
    if (!token) navigate('/login');
    else fetchShopSettings();
  }, [token]);

  const T = THEMES[shopData.theme] || THEMES.obsidian;

  // ===================== SUB-COMPONENTES =====================
  const DashboardView = () => (
    <div>
      <p style={{ color:T.textMuted, marginBottom:24, fontSize:15 }}>Sábado, 28 de Março de 2026</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:16, marginBottom:28 }}>
        {[
          { l:"Agendamentos Hoje", v:apts.length, icon: CalendarDays, c:T.accent },
          { l:"Faturamento Hoje", v:`R$ 450`, icon: DollarSign, c:"#22c55e" },
          { l:"Avaliação Média", v:"4.9", icon: Star, c:"#f59e0b" },
        ].map(kpi => {
          const KpiIcon = kpi.icon;
          return (
            <div key={kpi.l} style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                <span style={{ color:T.textMuted, fontSize:13 }}>{kpi.l}</span>
                <span style={{ color: kpi.c }}><KpiIcon size={22} /></span>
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

    const handleSave = async () => {
      try {
        await api.put('/shop/settings', localData);
        setShopData(localData); // Atualiza o global (sidebar, etc)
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
      } catch (e) { alert('Erro no upload'); }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <h2 style={{ fontSize: 24, fontWeight: 700 }}>Personalizar Loja</h2>
           <button onClick={handleSave} style={{ background: T.accent, color: T.bg, padding: "10px 20px", borderRadius: 8, fontWeight: 700, border: "none", cursor: "pointer" }}>Salvar Tudo</button>
        </div>

        {/* LOGO DINÂMICA */}
        <div style={{ background: T.surface, padding: 26, borderRadius: 16, border: `1px solid ${T.border}` }}>
          <h3 style={{ marginBottom: 20 }}>🖼️ Logomarca</h3>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ width: 100, height: 100, borderRadius: '50%', background: T.surfaceAlt, overflow: 'hidden', border: `2px dashed ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {localData.logo_url ? <img src={localData.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageIcon color={T.textMuted} />}
            </div>
            <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleLogoUpload} />
            <button onClick={() => fileInputRef.current.click()} style={{ background: T.surfaceAlt, color: T.text, border: `1px solid ${T.border}`, padding: '10px', borderRadius: 8, cursor: 'pointer' }}>Mudar Foto</button>
          </div>
        </div>

        {/* INFO BÁSICA */}
        <div style={{ background: T.surface, padding: 26, borderRadius: 16, border: `1px solid ${T.border}` }}>
          <h3 style={{ marginBottom: 20 }}>📝 Identidade</h3>
          <input style={{ background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding:12, color:T.text, width:'100%', marginBottom:15 }} value={localData.name} onChange={e => setLocalData({...localData, name: e.target.value})} />
          <textarea style={{ background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding:12, color:T.text, width:'100%', minHeight:80 }} value={localData.bio} onChange={e => setLocalData({...localData, bio: e.target.value})} />
        </div>

        {/* HORÁRIOS DINÂMICOS */}
        <div style={{ background: T.surface, padding: 26, borderRadius: 16, border: `1px solid ${T.border}` }}>
          <h3 style={{ marginBottom: 20 }}>⏰ Horários</h3>
          {Object.keys(localData.operating_hours).map(dia => (
            <div key={dia} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, borderBottom: `1px solid ${T.border}` }}>
              <span style={{ textTransform: 'capitalize' }}>{dia}</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <input type="checkbox" checked={localData.operating_hours[dia].isOpen} onChange={e => {
                  const newHours = {...localData.operating_hours};
                  newHours[dia].isOpen = e.target.checked;
                  setLocalData({...localData, operating_hours: newHours});
                }} />
                {localData.operating_hours[dia].isOpen && (
                  <>
                    <input type="time" value={localData.operating_hours[dia].open} onChange={e => {
                      const newHours = {...localData.operating_hours};
                      newHours[dia].open = e.target.value;
                      setLocalData({...localData, operating_hours: newHours});
                    }} style={{ background: T.bg, color: T.text, border: 'none' }} />
                    <input type="time" value={localData.operating_hours[dia].close} onChange={e => {
                      const newHours = {...localData.operating_hours};
                      newHours[dia].close = e.target.value;
                      setLocalData({...localData, operating_hours: newHours});
                    }} style={{ background: T.bg, color: T.text, border: 'none' }} />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight:"100vh", background:T.bg, color:T.text, display:"flex", fontFamily: "'DM Sans', sans-serif" }}>
      {/* SIDEBAR */}
      <div style={{ width: 260, background: T.surface, borderRight: `1px solid ${T.border}`, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 20, borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: T.accent, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {shopData.logo_url ? <img src={shopData.logo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Scissors color={T.bg} />}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{shopData.name}</div>
            <div style={{ fontSize: 11, color: T.textMuted }}>Painel Admin</div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: '10px 0' }}>
          {NAV.map(item => (
            <button key={item.id} onClick={() => setAdminSection(item.id)} style={{ width: '100%', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12, background: adminSection === item.id ? T.accentDim : 'transparent', border: 'none', color: adminSection === item.id ? T.accent : T.textMuted, cursor: 'pointer', textAlign: 'left', fontWeight: adminSection === item.id ? 700 : 400, borderLeft: `3px solid ${adminSection === item.id ? T.accent : 'transparent'}` }}>
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>

        <button onClick={() => { localStorage.clear(); window.location.replace('/login'); }} style={{ padding: 20, borderTop: `1px solid ${T.border}`, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
          <LogOut size={16} /> Sair do Sistema
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ height: 60, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${T.border}`, background: T.surface }}>
          <h1 style={{ fontSize: 18, fontWeight: 700 }}>{NAV.find(n => n.id === adminSection)?.label}</h1>
          <Bell size={20} color={T.textMuted} />
        </header>
        <main style={{ padding: 30, overflowY: 'auto' }}>
          {adminSection === "dashboard" && <DashboardView />}
          {adminSection === "customize" && <CustomizeView />}
          {adminSection === "services" && <ServicesManager T={T} />}
          {adminSection === "staff" && <StaffManager T={T} />}
        </main>
      </div>
    </div>
  );
}