// frontend/src/components/Admin/AppointmentsManager.jsx
import { useState } from 'react';
import { MessageCircle, CheckCircle, RotateCcw, CalendarDays } from 'lucide-react';
import { INIT_APTS, INIT_STAFF, STATUS_COLOR, STATUS_LABEL } from '../../utils/constants';

export default function AppointmentsManager({ T }) {
  const [apts, setApts] = useState(INIT_APTS);
  const [aptFilter, setAptFilter] = useState("today");
  const staff = INIT_STAFF; // Usando o mock constante

  // A data "hoje" mockada no sistema é 28 de Março de 2026
  const filtered = aptFilter === "today" ? apts.filter(a => a.date === "2026-03-28")
                 : aptFilter === "tomorrow" ? apts.filter(a => a.date === "2026-03-29")
                 : apts;

  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding: "18px", marginBottom: "12px" };
  const btn = { background:T.accent, color:T.btnText, border:"none", borderRadius:8, padding:"8px 14px", fontWeight:700, cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", gap:"6px" };
  const ghost = { background:"transparent", color:T.accent, border:`1px solid ${T.border}`, borderRadius:8, padding:"7px 14px", fontWeight:600, cursor:"pointer", fontSize:13, display:"flex", alignItems:"center", gap:"6px" };
  const badge = (c) => ({ background:c+"22", color:c, borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:700 });

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:22, flexWrap: "wrap" }}>
        {[["today","Hoje"], ["tomorrow","Amanhã"], ["all","Todos"]].map(([v,l]) => (
          <button key={v} onClick={() => setAptFilter(v)} 
            style={{ padding:"8px 18px", borderRadius:20, border:`1px solid ${aptFilter===v?T.accent:T.border}`, background:aptFilter===v?T.accentDim:"transparent", color:aptFilter===v?T.accent:T.textMuted, cursor:"pointer", fontSize:14, fontWeight:aptFilter===v?700:400, transition: "all .2s" }}>
            {l}
          </button>
        ))}
        <div style={{ marginLeft:"auto", color:T.textMuted, fontSize:14, display:"flex", alignItems:"center", gap: "6px" }}>
          <CalendarDays size={18} /> {filtered.length} agendamento{filtered.length!==1?"s":""}
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.length === 0 && <p style={{ color: T.textMuted, textAlign: 'center', padding: '20px' }}>Nenhum agendamento encontrado.</p>}
        
        {filtered.map(apt => {
          const mb = staff.find(x => x.id === apt.staffId);
          return (
            <div key={apt.id} style={card}>
              <div style={{ display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
                
                <div style={{ background:T.accentDim, color:T.accent, fontWeight:800, fontSize:14, padding:"10px 14px", borderRadius:10, textAlign:"center", minWidth:65 }}>
                  <div style={{ fontSize:11, fontWeight:400, color:T.textMuted, marginBottom:2 }}>{apt.date.slice(8,10)}/{apt.date.slice(5,7)}</div>
                  {apt.time}
                </div>
                
                <div style={{ flex:1, minWidth:120 }}>
                  <div style={{ fontWeight:700, fontSize:16, color: T.text }}>{apt.client}</div>
                  <div style={{ color:T.textMuted, fontSize:13 }}>📞 {apt.phone}</div>
                </div>
                
                <div style={{ fontSize:14, color: T.text }}><span style={{ color:T.textMuted }}>Serviço: </span>{apt.service}</div>
                <div style={{ fontSize:14, color: T.text }}><span style={{ color:T.textMuted }}>Com: </span>{mb?.name}</div>
                <div style={{ fontSize:14 }}><span style={{ color:T.textMuted }}>Pago: </span><span style={{ color:T.accent, fontWeight:700 }}>R${apt.paid}/R${apt.total}</span></div>
                
                <div style={badge(STATUS_COLOR[apt.status])}>{STATUS_LABEL[apt.status]}</div>
                
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginLeft: 'auto' }}>
                  <button style={ghost}><MessageCircle size={16} /> WhatsApp</button>
                  <button 
                    onClick={() => setApts(apts.map(a => a.id === apt.id ? {...a, status: a.status==="done"?"confirmed":"done"} : a))}
                    style={btn}
                  >
                    {apt.status === "done" ? <><RotateCcw size={16}/> Reabrir</> : <><CheckCircle size={16}/> Concluir</>}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}