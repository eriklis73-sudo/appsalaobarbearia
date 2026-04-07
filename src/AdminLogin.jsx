import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, ADMIN_EMAIL } from "./firebase";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleGoogle() {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.email !== ADMIN_EMAIL) {
        await auth.signOut();
        setError("Acesso negado. Somente a conta autorizada pode entrar.");
      } else {
        navigate("/admin/painel");
      }
    } catch (err) {
      setError("Erro ao autenticar. Tente novamente.");
    }
    setLoading(false);
  }

  return (
    <div className="app-center">
      <div className="card" style={{maxWidth:360}}>
        <div className="card-header-admin">
          <div className="card-title">Painel Administrador</div>
          <div className="card-subtitle">Acesso restrito</div>
        </div>
        <div className="card-body">
          <div className="alert alert-warning">
            <svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Área exclusiva. Acesso somente para o administrador.
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <button className="btn btn-outline" onClick={handleGoogle} disabled={loading}>
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {loading ? "Autenticando..." : "Entrar com Google"}
          </button>
          <div className="gmail-chip">
            <div className="gmail-chip-dot"></div>
            eriklis73@gmail.com
          </div>
        </div>
      </div>
    </div>
  );
}