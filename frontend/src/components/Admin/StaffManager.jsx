// frontend/src/components/Admin/StaffManager.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Plus, Coffee, Mail, Lock, Save, X } from 'lucide-react';

export default function StaffManager({ T }) {
  const [staff, setStaff] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBarber, setNewBarber] = useState({ name: '', email: '', password: '' });

  const token = localStorage.getItem('@BarberFlow:token');
  const api = axios.create({ baseURL: 'http://localhost:5000/api', headers: { Authorization: `Bearer ${token}` } });

  const fetchStaff = async () => {
    try {
      const res = await api.get('/staff');
      setStaff(res.data);
    } catch (e) { console.error("Erro 404? Verifique o server.js"); }
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/staff', newBarber);
      setShowAddModal(false);
      fetchStaff();
      setNewBarber({ name: '', email: '', password: '' });
    } catch (e) { alert("Erro ao criar barbeiro."); }
  };

  const updateHours = async (id, hours) => {
    await api.put(`/staff/${id}/hours`, { working_hours: hours });
    fetchStaff();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 30 }}>
        <p style={{ color: T.textMuted }}>Gerencie os horários e folgas da sua equipe.</p>
        <button onClick={() => setShowAddModal(true)} style={{ background: T.accent, color: T.bg, padding: '10px 20px', borderRadius: 8, border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', gap: 8 }}>
          <Plus size={18} /> Novo Barbeiro
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {staff.map(member => (
          <div key={member.id} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 45, height: 45, borderRadius: '50%', background: T.accentDim, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.accent }}><User /></div>
              <div>
                <div style={{ fontWeight: 700 }}>{member.name}</div>
                <div style={{ fontSize: 12, color: T.textMuted }}>{member.role === 'admin' ? 'Proprietário' : 'Barbeiro'}</div>
              </div>
            </div>

            <div style={{ background: T.surfaceAlt, padding: 15, borderRadius: 12 }}>
              <div style={{ fontSize: 13, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}><Coffee size={14} color={T.accent} /> Horário de Almoço</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="time" value={member.working_hours?.lunch_start || '12:00'} onChange={(e) => updateHours(member.id, { ...member.working_hours, lunch_start: e.target.value })} style={{ background: T.bg, color: T.text, border: `1px solid ${T.border}`, padding: 5, borderRadius: 5 }} />
                <span style={{ color: T.textMuted }}>até</span>
                <input type="time" value={member.working_hours?.lunch_end || '13:00'} onChange={(e) => updateHours(member.id, { ...member.working_hours, lunch_end: e.target.value })} style={{ background: T.bg, color: T.text, border: `1px solid ${T.border}`, padding: 5, borderRadius: 5 }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL PARA CRIAR BARBEIRO */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <form onSubmit={handleCreate} style={{ background: T.surface, padding: 30, borderRadius: 24, width: 400, border: `1px solid ${T.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3>Adicionar à Equipe</h3>
              <X onClick={() => setShowAddModal(false)} style={{ cursor: 'pointer' }} />
            </div>
            <input placeholder="Nome" style={{ width: '100%', padding: 12, marginBottom: 15, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text, borderRadius: 10 }} onChange={e => setNewBarber({...newBarber, name: e.target.value})} required />
            <input placeholder="E-mail" type="email" style={{ width: '100%', padding: 12, marginBottom: 15, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text, borderRadius: 10 }} onChange={e => setNewBarber({...newBarber, email: e.target.value})} required />
            <input placeholder="Senha de acesso" type="password" style={{ width: '100%', padding: 12, marginBottom: 20, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text, borderRadius: 10 }} onChange={e => setNewBarber({...newBarber, password: e.target.value})} required />
            <button type="submit" style={{ width: '100%', padding: 15, background: T.accent, color: T.bg, fontWeight: 700, borderRadius: 10, border: 'none', cursor: 'pointer' }}>Salvar Barbeiro</button>
          </form>
        </div>
      )}
    </div>
  );
}