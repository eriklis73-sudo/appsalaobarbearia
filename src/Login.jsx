import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import { formatCPF, validateCPF } from "./validators";

export default function Login() {
  const [cpf, setCpf] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const raw = cpf.replace(/\D/g, "");
    if (!validateCPF(raw)) {
      setError("CPF inválido. Verifique e tente novamente.");
      return;
    }
    setLoading(true);
    try {
      const ref = doc(db, "usuarios", raw);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        localStorage.setItem("salaopro_cpf", raw);
        navigate("/dashboard");
      } else {
        navigate("/cadastro", { state: { cpf: raw } });
      }
    } catch (err) {
      setError("Erro ao consultar. Tente novamente.");
    }
    setLoading(false);
  }

  return (
    <div className="app-center">
      <div className="card">
        <div className="card-header-dark">
          <div className="card-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <div className="card-title">SalãoPro</div>
          <div className="card-subtitle">Gestão para salões e barbearias</div>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>CPF — sua chave de acesso</label>
              <input
                type="text"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={(e) => setCpf(formatCPF(e.target.value))}
                maxLength={14}
                autoFocus
              />
              <div className="field-hint">Informe seu CPF para entrar ou criar conta</div>
            </div>
            {error && (
              <div className="alert alert-error">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                {error}
              </div>
            )}
            <button type="submit" className="btn btn-dark" disabled={loading}>
              {loading ? "Verificando..." : "Continuar"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}