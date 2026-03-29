// frontend/src/components/Admin/AppointmentsManager.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Clock, User, Plus, CheckCircle } from 'lucide-react';

export default function AppointmentsManager({ T }) {
  const [appointments, setAppointments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newApt, setNewApt] = useState({ client_name: '', date: '', time: '', service_id: '', staff_id: '' });

  const token = localStorage.getItem('@BarberFlow:token');
  const user = JSON.parse(localStorage.getItem('@BarberFlow:user')); // Pega quem está logado

  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  });

  const fetchApts = async () => {
    const res = await api.get('/appointments');
    setAppointments(res.data);
  };

  useEffect(() => { fetchApts(); }, []);

  const handleManualAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post('/appointments/admin-add', {
        ...newApt,
        shop_id: user.shop_id,
        staff_id: user.role === 'admin' ? newApt.staff_id : user.id // Se for staff, ele agenda pra ele mesmo
      });
      alert("Encaixe/Bloqueio realizado!");
      setShowAddModal(false);
      fetchApts();
    } catch (e) { alert("Erro ao salvar."); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20 }}>Agenda de Hoje</h2>
        <button 
          onClick={() => setShowAddModal(true)}
          style={{ background: T.accent, color: T.bg, border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', display: 'flex', gap: 8 }}
        >
          <Plus size={18} /> Novo Encaixe / Bloqueio
        </button>
      </div>

      {/* LISTA DE AGENDAMENTOS REAIS DO BANCO */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {appointments.map(apt => (
          <div key={apt.id} style={{ background: T.surface, padding: 16, borderRadius: 12, border: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{apt.client_name}</div>
              <div style={{ color: T.textMuted, fontSize: 13, display: 'flex', gap: 10, marginTop: 4 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14}/> {apt.time}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><User size={14}/> Barbeiro: {apt.staff_name || 'Geral'}</span>
              </div>
            </div>
            <div style={{ color: T.accent }}><CheckCircle /></div>
          </div>
        ))}
      </div>

      {/* MODAL SIMPLES DE ENCAIXE */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <form onSubmit={handleManualAdd} style={{ background: T.surface, padding: 30, borderRadius: 20, width: 400, border: `1px solid ${T.border}` }}>
            <h3 style={{ marginBottom: 20 }}>Novo Agendamento Manual</h3>
            <input placeholder="Nome do Cliente (ou 'BLOQUEIO')" style={{ width: '100%', padding: 12, marginBottom: 10, background: T.bg, color: T.text, border: `1px solid ${T.border}`, borderRadius: 8 }} onChange={e => setNewApt({...newApt, client_name: e.target.value})} />
            <div style={{ display: 'flex', gap: 10 }}>
              <input type="date" style={{ flex: 1, padding: 12, marginBottom: 10, background: T.bg, color: T.text, border: `1px solid ${T.border}`, borderRadius: 8 }} onChange={e => setNewApt({...newApt, date: e.target.value})} />
              <input type="time" style={{ flex: 1, padding: 12, marginBottom: 10, background: T.bg, color: T.text, border: `1px solid ${T.border}`, borderRadius: 8 }} onChange={e => setNewApt({...newApt, time: e.target.value})} />
            </div>
            <button type="submit" style={{ width: '100%', padding: 14, background: T.accent, color: T.bg, border: 'none', borderRadius: 8, fontWeight: 700 }}>Confirmar Encaixe</button>
            <button type="button" onClick={() => setShowAddModal(false)} style={{ width: '100%', marginTop: 10, background: 'none', color: T.textMuted, border: 'none' }}>Cancelar</button>
          </form>
        </div>
      )}
    </div>
  );
}