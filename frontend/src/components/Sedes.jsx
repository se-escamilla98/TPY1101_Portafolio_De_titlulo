// Recibimos la prop 'data' que viene desde App.js
function Sedes({ data }) {

  // Validación: Si los datos aún no llegan del servidor, mostramos carga o nada
  if (!data || data.length === 0) {
    return (
      <section id="sedes">
        <div className="container">
          <h2>Nuestras Sedes</h2>
          <p>Cargando información de ubicaciones...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="sedes">
      <div className="container">
        <h2>Nuestras Sedes en Chile</h2>
        <p className="muted">Busca tu sede más cercana y conoce sus horarios.</p>
        
        <div className="grid sedes-grid">
          {/* Recorremos el arreglo de datos del backend */}
          {data.map((sede) => (
            <div className="card" key={sede.id}>
              {/* Usamos los campos definidos en tu archivo gimnasio.data.js */}
              <strong>{sede.sede}</strong>
              <p className="muted">{sede.direccion}</p>
              <span className="badge">{sede.horario}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sedes;