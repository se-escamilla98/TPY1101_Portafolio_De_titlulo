// src/components/Blog.js
import React from 'react';

function Blog({ data }) {
  
  // 1. Validación de carga: Si no hay datos, mostramos un mensaje temporal
  if (!data || data.length === 0) {
    return (
      <section id="blog">
        <div className="container">
          <h2>Blog de Campeones</h2>
          <p className="muted">Cargando consejos...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="blog">
      <div className="container">
        <h2>Blog de Campeones</h2>
        <p className="muted">Consejos, rutinas y nutrición para avanzar con cabeza.</p>
        
        <div className="grid blog-grid">
          {/* 2. Mapeamos los datos que vienen del backend */}
          {data.map((post) => (
            <article className="card" key={post.id}>
              {/* Como el backend básico no tiene "categoría", usamos la fecha o un texto fijo */}
              <span className="badge">{post.fecha}</span>
              
              <h3>{post.titulo}</h3>
              
              {/* Mostramos el autor */}
              <small className="muted" style={{ display: 'block', marginBottom: '10px' }}>
                Por: {post.autor}
              </small>

              <p className="muted">{post.resumen}</p>
              
              <button className="btn ghost">Leer más</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;