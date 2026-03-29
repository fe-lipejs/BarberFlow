// frontend/src/components/Admin/ServicesManager.jsx
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Scissors, Plus, Edit2, Trash2, Clock, DollarSign, AlignLeft, Upload, Image as ImageIcon } from 'lucide-react';

export default function ServicesManager({ T }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', duration: 30, price: '' });
  
  // Novos estados para a imagem
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const token = localStorage.getItem('@BarberFlow:token');
  const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { Authorization: `Bearer ${token}` }
  });

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data);
    } catch (error) {
      console.error("Erro ao buscar serviços:", error);
    }
  };

  useEffect(() => { fetchServices(); }, []);

  // Quando o cara escolhe a foto no PC
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); // Mostra o preview na hora
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Como tem foto, temos que usar FormData em vez de JSON
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('duration', formData.duration);
    data.append('price', formData.price);
    if (imageFile) {
      data.append('image', imageFile); // 'image' tem que bater com o Multer no backend
    }

    try {
      if (editingId) {
        // Para enviar arquivo via PUT/POST no axios usando formData, o header multipart/form-data vai automático
        await api.put(`/services/${editingId}`, data);
        alert('Serviço atualizado!');
      } else {
        await api.post('/services', data);
        alert('Serviço criado!');
      }
      
      resetForm();
      fetchServices();
    } catch (error) {
      alert(error.response?.data?.error || "Erro ao salvar o serviço.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service) => {
    setEditingId(service.id);
    setFormData({ name: service.name, description: service.description, duration: service.duration, price: service.price });
    setImagePreview(service.image_url); // Se já tinha foto, mostra ela
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir?")) return;
    try {
      await api.delete(`/services/${id}`);
      fetchServices();
    } catch (error) {
      alert("Erro ao excluir.");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({name: '', description: '', duration: 30, price: ''});
    setImageFile(null);
    setImagePreview(null);
  };

  const card = { background: T.surface, border: `1px solid ${T.border}`, borderRadius: 16, padding: "24px", marginBottom: "20px" };
  const inpWrap = { marginBottom: "16px" };
  const label = { display: "block", marginBottom: "8px", fontSize: "14px", color: T.textMuted, fontWeight: 500 };
  const inpWrapIcon = { position: "relative", display: "flex", alignItems: "center" };
  const iconStyle = { position: "absolute", left: "12px", color: T.textMuted };
  const inp = { background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 12px 12px 40px", color: T.text, fontSize: 15, width: "100%", outline: "none", boxSizing: "border-box" };

  return (
    <div>
      <p style={{ color: T.textMuted, marginBottom: 24 }}>Cadastre os cortes com foto.</p>

      <div style={{ ...card, border: `2px solid ${editingId ? T.accent : T.border}` }}>
        <h3 style={{ fontWeight: 700, marginBottom: 20, fontSize: 18, display: "flex", alignItems: "center", gap: "8px" }}>
          {editingId ? <><Edit2 size={20} color={T.accent} /> Editando</> : <><Plus size={20} color={T.accent} /> Novo Serviço</>}
        </h3>
        
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
          
          {/* UPLOAD DE IMAGEM */}
          <div style={{ gridColumn: "1 / -1", display: "flex", gap: "20px", alignItems: "center", marginBottom: "20px", padding: "16px", background: T.surfaceAlt, borderRadius: "12px", border: `1px dashed ${T.border}` }}>
            <div style={{ width: 80, height: 80, borderRadius: 12, background: T.surface, border: `1px solid ${T.border}`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {imagePreview ? <img src={imagePreview} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageIcon size={24} color={T.textMuted} />}
            </div>
            <div>
              <p style={{ margin: "0 0 8px 0", fontWeight: 700, fontSize: 14 }}>Foto do Corte</p>
              <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleImageChange} />
              <button type="button" onClick={() => fileInputRef.current.click()} style={{ background: T.accent, color: T.bg, border: "none", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                <Upload size={14} /> Anexar Foto
              </button>
            </div>
          </div>

          <div style={{ ...inpWrap, gridColumn: "1 / -1" }}>
            <label style={label}>Nome do Serviço</label>
            <div style={inpWrapIcon}>
              <Scissors size={18} style={iconStyle} />
              <input style={inp} type="text" placeholder="Ex: Degradê" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
          </div>

          <div style={inpWrap}>
            <label style={label}>Preço (R$)</label>
            <div style={inpWrapIcon}>
              <DollarSign size={18} style={iconStyle} />
              <input style={inp} type="number" step="0.01" placeholder="Ex: 45.00" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            </div>
          </div>

          <div style={inpWrap}>
            <label style={label}>Duração (min)</label>
            <div style={inpWrapIcon}>
              <Clock size={18} style={iconStyle} />
              <input style={inp} type="number" placeholder="Ex: 30" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} required />
            </div>
          </div>

          <div style={{ ...inpWrap, gridColumn: "1 / -1" }}>
            <label style={label}>Descrição (Opcional)</label>
            <div style={{ ...inpWrapIcon, alignItems: "flex-start" }}>
              <AlignLeft size={18} style={{ ...iconStyle, top: "14px" }} />
              <textarea style={{ ...inp, minHeight: "80px" }} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
          </div>

          <div style={{ gridColumn: "1 / -1", display: "flex", gap: "12px", marginTop: "10px" }}>
            <button type="submit" disabled={loading} style={{ background: T.accent, color: T.bg, border: "none", padding: "12px 24px", borderRadius: 10, fontWeight: 700, cursor: "pointer", flex: 1 }}>
              {loading ? "Salvando..." : editingId ? "Atualizar Serviço" : "Salvar Serviço"}
            </button>
            {editingId && <button type="button" onClick={resetForm} style={{ background: "transparent", color: T.text, border: `1px solid ${T.border}`, padding: "12px 24px", borderRadius: 10, cursor: "pointer" }}>Cancelar</button>}
          </div>
        </form>
      </div>

      {/* LISTA DE SERVIÇOS CADASTRADOS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px", marginTop: "40px" }}>
        {services.length === 0 ? (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: T.textMuted, border: `1px dashed ${T.border}`, borderRadius: 16 }}>Nenhum serviço cadastrado.</div>
        ) : (
          services.map(service => (
            <div key={service.id} style={{ background: T.surfaceAlt, border: `1px solid ${T.border}`, borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              
              {/* IMAGEM DO SERVIÇO NA LISTA */}
              <div style={{ width: "100%", height: 140, background: T.surface, borderBottom: `1px solid ${T.border}`, backgroundImage: `url(${service.image_url})`, backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {!service.image_url && <ImageIcon size={32} color={T.textMuted} />}
              </div>

              <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{service.name}</h4>
                  <span style={{ fontWeight: 800, color: T.accent, fontSize: 16 }}>R$ {Number(service.price).toFixed(2)}</span>
                </div>
                <p style={{ color: T.textMuted, fontSize: 13, marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}><Clock size={14} /> {service.duration} min</p>
                
                <div style={{ display: "flex", gap: "8px", borderTop: `1px solid ${T.border}`, paddingTop: "16px", marginTop: "auto" }}>
                  <button onClick={() => handleEdit(service)} style={{ flex: 1, background: "transparent", border: `1px solid ${T.border}`, color: T.text, padding: "8px", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: 13, fontWeight: 600 }}>
                    <Edit2 size={14} /> Editar
                  </button>
                  <button onClick={() => handleDelete(service.id)} style={{ flex: 1, background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", color: "#ef4444", padding: "8px", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: 13, fontWeight: 600 }}>
                    <Trash2 size={14} /> Excluir
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}