import React, { useState } from 'react';

function LoginModal({ isVisible, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isVisible) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      console.log("🔵 Intentando login con:", email, password);

      // PETICIÓN AL BACKEND (Puerto 8080)
      const response = await fetch('/api/gimnasio/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json' // ¡CRUCIAL! Sin esto el servidor no lee los datos
        },
        body: JSON.stringify({ email, password })
      });

      console.log("🔵 Respuesta del servidor status:", response.status);

      const data = await response.json();

      if (response.ok && data.success) {
        // ¡ÉXITO!
        onLoginSuccess(data.user);
        onClose();
        // Limpiamos los campos
        setEmail('');
        setPassword('');
      } else {
        // ERROR DE CREDENCIALES
        setError(data.mensaje || 'Credenciales inválidas');
      }
    } catch (err) {
      console.error("🔴 Error de conexión:", err);
      setError('Error de conexión con el servidor. Revisa si el backend (8080) está encendido.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content login-modal">
        <button className="close-btn" onClick={onClose}>×</button>
        
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Iniciar Sesión</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@coleman.cl"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123"
              required 
            />
          </div>

          {error && <div className="error-msg" style={{color: 'red', textAlign: 'center', marginBottom: '10px'}}>{error}</div>}

          <button 
            type="submit" 
            className="btn primary full-width" 
            style={{ width: '100%', padding: '10px' }}
            disabled={isLoading}
          >
            {isLoading ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>

        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }} className="muted">
          <p>Datos de prueba:</p>
          <small>Admin: admin@coleman.cl / 123</small><br/>
          <small>Cliente: cliente@coleman.cl / 123</small>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;