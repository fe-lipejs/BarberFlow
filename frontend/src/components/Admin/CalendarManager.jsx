// frontend/src/components/Admin/CalendarManager.jsx
import { useState } from 'react';
import { Calendar as CalendarIcon, Lock, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DAYS, MONTHS, INIT_APTS } from '../../utils/constants';

function getCalDays(y, m) {
  const first = new Date(y, m, 1).getDay();
  const total = new Date(y, m + 1, 0).getDate();
  const days = [];
  for(let i=0; i<first; i++) days.push(null);
  for(let d=1; d<=total; d++) days.push(d);
  return days;
}

export default function CalendarManager({ T }) {
  const [blocked, setBlocked] = useState(["2026-04-01"]);
  const [calMonth, setCalMonth] = useState({ y: 2026, m: 2 }); // Março 2026
  const apts = INIT_APTS;

  const { y, m } = calMonth;
  const calD = getCalDays(y, m);
  
  const toggleBlock = (ds) => setBlocked(blocked.includes(ds) ? blocked.filter(x=>x!==ds) : [...blocked, ds]);

  const card = { background:T.surface, border:`1px solid ${T.border}`, borderRadius:16, padding: "26px" };
  const cardAlt = { background:T.surfaceAlt, border:`1px solid ${T.border}`, borderRadius:12, padding: "10px 14px" };
  const ghost = { background:"transparent", color:T.text, border:"none", cursor:"pointer", padding:"8px", display:"flex", alignItems:"center" };

  return (
    <div>
      <p style={{ color:T.textMuted, marginBottom:28 }}>Bloqueie dias em que a barbearia estará fechada. Reflete automaticamente para toda a equipe.</p>
      
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))", gap:22, alignItems:"start" }}>
        
        {/* CALENDÁRIO */}
        <div style={card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
            <button onClick={() => setCalMonth({y:m===0?y-1:y,m:m===0?11:m-1})} style={ghost}><ChevronLeft size={20}/></button>
            <h3 style={{ fontWeight:700, fontSize:18, color: T.text }}>{MONTHS[m]} {y}</h3>
            <button onClick={() => setCalMonth({y:m===11?y+1:y,m:m===11?0:m+1})} style={ghost}><ChevronRight size={20}/></button>
          </div>
          
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:6, marginBottom:6 }}>
            {DAYS.map(d => <div key={d} style={{ textAlign:"center", fontSize:13, color:T.textMuted, fontWeight:600, paddingBottom:6 }}>{d}</div>)}
          </div>
          
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:6 }}>
            {calD.map((day,i) => {
              if(!day) return <div key={i}/>;
              const ds = `${y}-${String(m+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
              const isBlk = blocked.includes(ds);
              const hasA = apts.some(a => a.date === ds);
              
              return (
                <div key={i} onClick={() => toggleBlock(ds)}
                  style={{ aspectRatio:"1", display:"flex", alignItems:"center", justifyContent:"center", borderRadius:10, cursor:"pointer", fontSize:14, fontWeight:600, background:isBlk?"#ef444422":hasA?T.accentDim:"transparent", color:isBlk?"#ef4444":hasA?T.accent:T.text, border:`1px solid ${isBlk?"#ef444444":hasA?T.accent+"44":T.border}`, position:"relative", transition:"all .15s" }}
                  title={isBlk ? "Clique para desbloquear" : "Clique para bloquear"}
                >
                  {day}
                  {isBlk && <span style={{ position:"absolute", top:2, right:4 }}><Lock size={10} color="#ef4444"/></span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* LISTA DE BLOQUEADOS E LEGENDA */}
        <div>
          <div style={{ ...card, padding:22, marginBottom:14 }}>
            <h4 style={{ fontWeight:700, marginBottom:16, display: 'flex', alignItems: 'center', gap: '8px', color: T.text }}>
              <Lock size={18} /> Dias Bloqueados ({blocked.length})
            </h4>
            {blocked.length === 0 ? <p style={{ color:T.textMuted, fontSize:14 }}>Nenhum dia bloqueado.</p> : (
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {[...blocked].sort().map(d => (
                  <div key={d} style={{ ...cardAlt, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontWeight:600, fontSize:14, color: T.text, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CalendarIcon size={16} color={T.textMuted}/> {d}
                    </span>
                    <button onClick={() => setBlocked(blocked.filter(x=>x!==d))} style={{ background:"none", border:"none", color:"#ef4444", cursor:"pointer" }}><X size={18}/></button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div style={{ ...cardAlt, fontSize:13, color:T.textMuted, lineHeight:1.7 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Lock size={14} color="#ef4444"/> <b style={{color:T.text}}>Vermelho</b> — Dia bloqueado</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}><div style={{width: 12, height: 12, borderRadius: '50%', background: T.accent}}></div> <b style={{color:T.text}}>Sua Cor</b> — Possui agendamentos</div>
            <div style={{marginTop:8}}>Clique em qualquer dia do calendário para bloquear ou desbloquear.</div>
          </div>
        </div>

      </div>
    </div>
  );
}