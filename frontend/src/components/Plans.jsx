import React, { useState } from 'react';

function Plans({ data, user, refreshData }) {
  const [newPlan, setNewPlan] = useState({ nombre: '', precio: '' });

  // BORRAR PLAN
  const handleDelete = async (id) => {
    if (!window.confirm("¿Borrar plan?")) return;
    await fetch(`/api/gimnasio/planes/${id}`, { method: 'DELETE' });
    refreshData();
  };

  // AGREGAR PLAN
  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch('/api/gimnasio/planes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
          nombre: newPlan.nombre, 
          precio: parseInt(newPlan.precio),
          beneficios: ["Acceso Total", "Sin restricciones"] // Hardcodeado por simplicidad
      })
    });
    setNewPlan({ nombre: '', precio: '' });
    refreshData();
  };

  return (
    <section className="plans-section" id="planes">
      <div className="container">
        <h2>Planes y Suscripciones</h2>
        
        {/* PANEL ADMIN */}
        {user && user.rol === 'admin' && (
          <div className="admin-panel">
            <h3>+ Nuevo Plan</h3>
            <form onSubmit={handleAdd}>
              <input placeholder="Nombre Plan" value={newPlan.nombre} onChange={e => setNewPlan({...newPlan, nombre: e.target.value})} required />
              <input type="number" placeholder="Precio" value={newPlan.precio} onChange={e => setNewPlan({...newPlan, precio: e.target.value})} required />
              <button type="submit" className="btn primary">Crear</button>
            </form>
          </div>
        )}

        <div className="grid plans">
          {data.map((plan) => (
            <div className="card plan" key={plan.id}>
              <div className="head">
                <h3>{plan.name}</h3>
                <div className="price">${plan.price ? plan.price.toLocaleString('es-CL') : 0}</div>
              </div>
              <hr />
              <ul>{plan.features.map((f, i) => <li key={i}>✅ {f}</li>)}</ul>
              
              <button className="btn primary full-width">Elegir</button>
              
              {/* BOTÓN BORRAR */}
              {user && user.rol === 'admin' && (
                <button className="btn full-width" style={{marginTop:'10px', background:'red', border:'none', color:'white'}} onClick={() => handleDelete(plan.id)}>
                  Eliminar Plan
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Plans;