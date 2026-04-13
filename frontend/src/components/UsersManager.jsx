import React, { useState } from 'react';

function UsersManager({ users, refreshData }) {
  const [newUser, setNewUser] = useState({ nombre: '', email: '', password: '', rol: 'cliente' });

  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch('/api/gimnasio/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    });
    setNewUser({ nombre: '', email: '', password: '', rol: 'cliente' });
    refreshData();
    alert("Usuario creado");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Borrar usuario?")) return;
    await fetch(`/api/gimnasio/usuarios/${id}`, { method: 'DELETE' });
    refreshData();
  };

  return (
    <section style={{ padding: '40px 0', background: '#f8f9fa' }}>
      <div className="container">
        <h2>👥 Gestión de Usuarios (Admin)</h2>
        
        {/* FORMULARIO */}
        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h3>Registrar Nuevo Usuario</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            <input placeholder="Nombre" value={newUser.nombre} onChange={e => setNewUser({...newUser, nombre: e.target.value})} required style={{padding:'8px'}}/>
            <input placeholder="Email" type="email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required style={{padding:'8px'}}/>
            <input placeholder="Contraseña" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required style={{padding:'8px'}}/>
            <select value={newUser.rol} onChange={e => setNewUser({...newUser, rol: e.target.value})} style={{padding:'8px'}}>
              <option value="cliente">Cliente</option>
              <option value="admin">Administrador</option>
            </select>
            <button type="submit" className="btn primary">Registrar</button>
          </form>
        </div>

        {/* TABLA DE USUARIOS */}
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
            <thead>
                <tr style={{ background: '#111827', color: 'white', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Nombre</th>
                <th style={{ padding: '10px' }}>Email</th>
                <th style={{ padding: '10px' }}>Rol</th>
                <th style={{ padding: '10px' }}>Acción</th>
                </tr>
            </thead>
            <tbody>
                {users && users.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{u.nombre}</td>
                    <td style={{ padding: '10px' }}>{u.email}</td>
                    <td style={{ padding: '10px' }}>
                        <span className="badge" style={{ background: u.rol === 'admin' ? '#fee2e2' : '#dcfce7', color: u.rol === 'admin' ? 'red' : 'green' }}>
                            {u.rol}
                        </span>
                    </td>
                    <td style={{ padding: '10px' }}>
                        <button onClick={() => handleDelete(u.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>
                            Borrar
                        </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </section>
  );
}

export default UsersManager;