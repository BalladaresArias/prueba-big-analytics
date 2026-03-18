import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export function RecuperarContrasenaPage() {
  const [correo, setCorreo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.recuperarContrasena(correo);
      setSent(true);
    } catch (err: unknown) {
      const msg = (err as { message?: string }).message ?? 'Error al enviar el correo';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">B</div>
          <span className="auth-logo-text">BigAnalytics</span>
        </div>

        <h1 className="auth-title">Recuperar contraseña</h1>
        <p className="auth-subtitle">
          Te enviaremos un enlace para restablecer tu contraseña
        </p>

        {error && (
          <div className="alert alert-error">
            <span>⚠</span> {error}
          </div>
        )}

        {sent ? (
          <div className="alert alert-success">
            <span>✓</span> Correo enviado. Revisa tu bandeja de entrada y sigue el enlace para restablecer tu contraseña.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="correo">Correo electrónico</label>
              <input
                id="correo"
                type="email"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : null}
              {loading ? 'Enviando...' : 'Enviar enlace'}
            </button>
          </form>
        )}

        <div className="auth-link-row">
          <Link to="/login" className="btn btn-ghost">
            ← Volver al inicio de sesión
          </Link>
        </div>
      </div>
    </div>
  );
}
