// frontend/src/components/Admin/StaffManager.jsx
import { useState } from 'react';
import { Users, PlusCircle, Trash2, Star } from 'lucide-react';
import { INIT_STAFF, INIT_SERVICES, DAYS } from '../../utils/constants';

export default function StaffManager({ T }) {
  const [staff, setStaff] = useState(INIT_STAFF);
  const [showAdd, setShowAdd] = useState(false);
  const services = INIT_SERVICES;

  const [newMbr, setNewMbr] = useState({ 
    name:"", role:"", startTime:"09:00", endTime:"18:00", 
    lunchStart:"12:00", lunchEnd:"13:00", workDays:[1,2,3,4,5], services:[], color: T.accent 
  });

  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding: "22px" };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer", fontSize:14, display:"flex", alignItems:"center", gap:"8px" };
  const ghost = { background:"transparent", color:T.accent, border:`1px solid ${T.border}`, borderRadius:10, padding:"9px 20px", fontWeight:600, cursor:"pointer", fontSize:14 };
  const inp = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:10, padding:"12px", color:T.text, fontSize:14, width:"100%", outline:"none", boxSizing:"border-box" };
  const badge = (c) => ({ background:c+"22", color:c, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:700 });

  const addStaff = () => {
    if(!newMbr.name) return alert("Preencha o nome!");
    setStaff([...staff, { ...newMbr, id: Date.now(), rating: 5.0, reviews: 0 }]);
    setShowAdd(false);
  };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <p style={{ color:T.textMuted }}>Gerencie os profissionais da equipe e seus horários.</p>
        <button onClick={() => setShowAdd(!showAdd)} style={btn}><PlusCircle size={18} /> Novo Profissional</button>
      </div>

      {showAdd && (
        <div style={{ ...card, marginBottom:24, borderColor:T.accent+"44" }}>
          <h3 style={{ fontWeight:700, marginBottom:18 }}>Adicionar Profissional</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:14, marginBottom:14 }}>
            <div><label style={{ display:"block", marginBottom:7, fontSize:14, color:T.textMuted }}>Nome</label><input style={inp} placeholder="Ex: Lucas" value={newMbr.name} onChange={e=>setNewMbr({...newMbr,name:e.target.value})}/></div>
            <div><label style={{ display:"block", marginBottom:7, fontSize:14, color:T.textMuted }}>Função</label><input style={inp} placeholder="Ex: Master Barber" value={newMbr.role} onChange={e=>setNewMbr({...newMbr,role:e.target.value})}/></div>
            <div><label style={{ display:"block", marginBottom:7, fontSize:14, color:T.textMuted }}>Início (Hora)</label><input style={inp} type="time" value={newMbr.startTime} onChange={e=>setNewMbr({...newMbr,startTime:e.target.value})}/></div>
            <div><label style={{ display:"block", marginBottom:7, fontSize:14, color:T.textMuted }}>Fim (Hora)</label><input style={inp} type="time" value={newMbr.endTime} onChange={e=>setNewMbr({...newMbr,endTime:e.target.value})}/></div>
          </div>
          
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block", marginBottom:10, fontSize:14, color:T.textMuted }}>Dias de trabalho</label>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {DAYS.map((d,i) => (
                <button key={i} onClick={() => setNewMbr({...newMbr,workDays:newMbr.workDays.includes(i)?newMbr.workDays.filter(x=>x!==i):[...newMbr.workDays,i]})}
                  style={{ width:40, height:40, borderRadius:"50%", border:`1px solid ${newMbr.workDays.includes(i)?T.accent:T.border}`, background:newMbr.workDays.includes(i)?T.accent:"transparent", color:newMbr.workDays.includes(i)?T.btnText:T.textMuted, cursor:"pointer", fontWeight:600, fontSize:12, transition: 'all .2s' }}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display:"flex", gap:12, marginTop: 20 }}>
            <button onClick={addStaff} style={btn}>Salvar</button>
            <button onClick={() => setShowAdd(false)} style={ghost}>Cancelar</button>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))", gap:18 }}>
        {staff.map(mb => (
          <div key={mb.id} style={card}>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
              <div style={{ width:54, height:54, borderRadius:"50%", background:`${mb.color}28`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:22, border:`2px solid ${mb.color}44`, color:mb.color, flexShrink:0 }}>{mb.name[0]}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:17, color: T.text }}>{mb.name}</div>
                <div style={{ color:T.textMuted, fontSize:14 }}>{mb.role}</div>
                <div style={{ color:T.accent, fontSize:13, marginTop:2, display:"flex", alignItems:"center", gap:"4px" }}><Star size={12} fill="currentColor"/> {mb.rating} ({mb.reviews} av)</div>
              </div>
              <button onClick={() => setStaff(staff.filter(x=>x.id!==mb.id))} style={{ background:"none", border:"none", cursor:"pointer", color:"#ef4444" }}><Trash2 size={20}/></button>
            </div>
            
            <div style={{ display:"flex", flexDirection:"column", gap:8, color: T.text }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}><span style={{ color:T.textMuted, fontSize:14 }}>Horário</span><span style={{ fontSize:14 }}>{mb.startTime} – {mb.endTime}</span></div>
              <div style={{ display:"flex", justifyContent:"space-between" }}><span style={{ color:T.textMuted, fontSize:14 }}>Almoço</span><span style={{ fontSize:14 }}>{mb.lunchStart} – {mb.lunchEnd}</span></div>
              <div style={{ marginTop:8 }}>
                <div style={{ color:T.textMuted, fontSize:14, marginBottom:8 }}>Dias de trabalho</div>
                <div style={{ display:"flex", gap:4 }}>
                  {DAYS.map((d,i) => <div key={i} style={{ width:28, height:28, borderRadius:"50%", background:mb.workDays.includes(i)?T.accentDim:"transparent", color:mb.workDays.includes(i)?T.accent:T.border, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, border:`1px solid ${mb.workDays.includes(i)?T.accent+"44":T.border}` }}>{d}</div>)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}