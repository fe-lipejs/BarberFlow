// frontend/src/utils/constants.js

export const THEMES = {
  obsidian: {
    id:"obsidian", name:"Obsidian Gold", emoji:"◈", dark:true,
    bg:"#080807", surface:"#111110", surfaceAlt:"#191917",
    border:"#262622", accent:"#c8a84a", accentHover:"#d4b860",
    accentDim:"#c8a84a18", accentLight:"#e8c870",
    text:"#f0ebe0", textMuted:"#6a6050", btnText:"#080807",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #c8a84a14, transparent)"
  },
  midnight: {
    id:"midnight", name:"Midnight Blue", emoji:"◉", dark:true,
    bg:"#050814", surface:"#0a1022", surfaceAlt:"#111838",
    border:"#1a2848", accent:"#5a9cf0", accentHover:"#70b0ff",
    accentDim:"#5a9cf018", accentLight:"#90c0ff",
    text:"#e4eeff", textMuted:"#4a6888", btnText:"#ffffff",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #5a9cf014, transparent)"
  },
  forest: {
    id:"forest", name:"Forest & Cream", emoji:"◎", dark:true,
    bg:"#070b05", surface:"#0d1309", surfaceAlt:"#141d0f",
    border:"#1e2c16", accent:"#6ab864", accentHover:"#80cc7a",
    accentDim:"#6ab86418", accentLight:"#98d494",
    text:"#eeeae0", textMuted:"#5a7250", btnText:"#070b05",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #6ab86414, transparent)"
  },
  rose: {
    id:"rose", name:"Rose Noir", emoji:"◆", dark:true,
    bg:"#090508", surface:"#140a14", surfaceAlt:"#1c1020",
    border:"#2e1636", accent:"#d46898", accentHover:"#e888b4",
    accentDim:"#d4689818", accentLight:"#f0a8c8",
    text:"#f8eef5", textMuted:"#7a5870", btnText:"#090508",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #d4689814, transparent)"
  },
  arctic: {
    id:"arctic", name:"Arctic White", emoji:"◇", dark:false,
    bg:"#eef2f7", surface:"#ffffff", surfaceAlt:"#e6eef6",
    border:"#c8d8e8", accent:"#0e80c8", accentHover:"#1898e8",
    accentDim:"#0e80c814", accentLight:"#40a8e8",
    text:"#102030", textMuted:"#5a7080", btnText:"#ffffff",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #0e80c814, transparent)"
  },
  ember: {
    id:"ember", name:"Ember Dark", emoji:"◐", dark:true,
    bg:"#0b0704", surface:"#180d08", surfaceAlt:"#20110c",
    border:"#341810", accent:"#e07838", accentHover:"#f09050",
    accentDim:"#e0783818", accentLight:"#f4a868",
    text:"#f8ede0", textMuted:"#845040", btnText:"#0b0704",
    heroGrad:"radial-gradient(ellipse 90% 60% at 50% 0%, #e0783814, transparent)"
  }
};

export const DAYS = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
export const MONTHS = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
export const STATUS_COLOR = { confirmed:"#22c55e", pending:"#f59e0b", cancelled:"#ef4444", done:"#8b9099" };
export const STATUS_LABEL = { confirmed:"Confirmado", pending:"Pendente", cancelled:"Cancelado", done:"Concluído" };

// Esses mocks vão sumir quando o nosso Node.js novo estiver pronto
export const INIT_SERVICES = [
  { id:1, name:"Corte Masculino", duration:30, price:45, desc:"Corte clássico ou moderno à sua escolha" },
  { id:2, name:"Barba Completa", duration:30, price:35, desc:"Aparo, modelagem e finalização de barba" },
];

export const INIT_STAFF = [
  { id:1, name:"Rafael Mendes", role:"Master Barber", rating:4.9, reviews:312, services:[1,2], workDays:[1,2,3,4,5], lunchStart:"12:00", lunchEnd:"13:00", startTime:"09:00", endTime:"19:00", color:"#c8a84a" },
];

export const INIT_APTS = [
  { id:1, client:"João Silva", phone:"27 99111-2233", service:"Corte + Barba", staffId:1, date:"2026-03-28", time:"09:00", status:"confirmed", paid:35, total:70 },
  { id:2, client:"Pedro Costa", phone:"27 98222-3344", service:"Corte Masculino", staffId:1, date:"2026-03-28", time:"10:00", status:"done", paid:45, total:45 },
];