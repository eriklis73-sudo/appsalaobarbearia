import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useAuth } from "./AuthContext";

export default function AdminPainel() {
  const [active, setActive] = useState("dashboard");
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin) { navigate("/admin"); return; }
    carregarUsuarios();
  }, []);

  async function carregarUsuarios() {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, "usuarios"));
      setUsuarios(snap.docs.map(d => d.data()));
    } catch(e) {}
    setLoading(false);
  }

  async function handleLogout() {
    await signOut(auth);
    navigate("/admin");
  }

  return (
    <div className="dash-layout">
      <div className="admin-topbar">
        <div className="admin-brand">SalãoPro <span className="admin-pill">Admin</span></div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:12,color:"rgba(255,255,255,0.55)"}}>{user?.email}</span>
          <button className="btn-logout" onClick={handleLogout}>Sair</button>
        </div>
      </div>
      <div className="dash-body">
        <div className="dash-sidebar admin-sidebar">
          {[["dashboard","Dashboard"],["usuarios","Usuários"]].map(([id,label]) => (
            <div key={id} className={`sidebar-link ${active===id?"active":""}`} onClick={() => setActive(id)}>
              <svg viewBox="0 0 24 24" style={{width:14,height:14}}><circle cx="12" cy="12" r="2"/></svg>
              {label}
            </div>
          ))}
        </div>
        <div className="dash-content">
          <div className="page-title">{active === "dashboard" ? "Painel administrativo" : "Usuários"}</div>
          <div className="admin-stats">
            {[["Usuários",usuarios.length||"—"],["Salões","—"],["Receita/mês","—"],["MRR","—"]].map(([l,v]) => (
              <div className="metric" key={l}><div className="metric-label">{l}</div><div className="metric-value">{v}</div></div>
            ))}
          </div>
          {loading ? <div className="spinner"/> : (
            <div className="table-box">
              <table>
                <thead><tr><th>Nome</th><th>CPF</th><th>Celular</th><th>Cadastro</th></tr></thead>
                <tbody>
                  {usuarios.map(u => (
                    <tr key={u.cpf}>
                      <td>{u.nome}</td>
                      <td style={{fontFamily:"monospace",fontSize:12}}>{u.cpf?.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,"$1.$2.$3-$4")}</td>
                      <td>{u.celular}</td>
                      <td style={{fontSize:12,color:"var(--gray-400)"}}>{u.criadoEm ? new Date(u.criadoEm).toLocaleDateString("pt-BR") : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}