import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

interface HealthResult {
  ok: boolean;
  version: string;
  env: string;
}

export function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthResult, setHealthResult] = useState<HealthResult | null>(null);
  const [healthError, setHealthError] = useState('');

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleHealth = async () => {
    setHealthError('');
    setHealthResult(null);
    setHealthLoading(true);
    try {
      const data = await api.health();
      setHealthResult(data);
    } catch (err: unknown) {
      const msg = (err as { message?: string }).message ?? 'Error al conectar';
      setHealthError(msg);
    } finally {
      setHealthLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <nav className="dashboard-nav">
        <div className="dashboard-nav-brand">
          <div className="auth-logo-mark">B</div>
          BigAnalytics
        </div>
        <button className="btn btn-danger" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </nav>

      <main className="dashboard-content">
        <div className="dashboard-welcome">
          <h1>Bienvenido</h1>
          <p>Has iniciado sesión correctamente. Esta área está protegida.</p>
        </div>

        <div className="card">
          <div className="card-title">Estado del servidor</div>
          <div className="card-desc">
            Verifica la conexión con la API y obtén información del entorno.
          </div>

          <button
            className="btn btn-outline"
            onClick={handleHealth}
            disabled={healthLoading}
          >
            {healthLoading ? <span className="spinner" style={{ borderTopColor: 'var(--accent2)' }} /> : '🔌'}
            {healthLoading ? 'Verificando...' : 'Probar conexión'}
          </button>

          {healthError && (
            <div className="alert alert-error" style={{ marginTop: 16 }}>
              <span>⚠</span> {healthError}
            </div>
          )}

          {healthResult && (
            <div className="health-result">
              <div>
                <span className="key">ok</span>:{' '}
                <span className="val-true">
                  <span className="dot" />
                  {String(healthResult.ok)}
                </span>
              </div>
              <div>
                <span className="key">version</span>:{' '}
                <span className="val-str">"{healthResult.version}"</span>
              </div>
              <div>
                <span className="key">env</span>:{' '}
                <span className="val-str">"{healthResult.env}"</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
