import React, { useState } from 'react';

function Store({ products, onAddToCart, user, refreshData }) {
  
  // Estado para el formulario de "Nuevo Producto"
  const [newProduct, setNewProduct] = useState({ name: '', price: '' });

  // --- FUNCIÓN: BORRAR PRODUCTO ---
  const handleDelete = async (sku) => {
    // Confirmación de seguridad
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) return;

    try {
      const response = await fetch(`/api/gimnasio/tienda/${sku}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        alert("Producto eliminado correctamente");
        refreshData(); // Recargamos la lista para que desaparezca
      } else {
        alert("Error al eliminar el producto");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión al intentar borrar");
    }
  };

  // --- FUNCIÓN: AGREGAR PRODUCTO ---
  const handleAdd = async (e) => {
    e.preventDefault(); // Evita que se recargue la página
    try {
      const response = await fetch('/api/gimnasio/tienda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          producto: newProduct.name, // El backend espera 'producto'
          precio: parseInt(newProduct.price), // El backend espera 'precio' numérico
          imagen: "" // Dejamos vacío para que se ponga la imagen por defecto
        })
      });

      if (response.ok) {
        setNewProduct({ name: '', price: '' }); // Limpiar formulario
        refreshData(); // Recargar lista
        alert("¡Producto agregado exitosamente!");
      } else {
        alert("No se pudo agregar el producto");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión al crear");
    }
  };

  // Si los productos no han cargado aún
  if (!products) return <p>Cargando tienda...</p>;

  return (
    <section id="tienda" style={{ padding: '4rem 0' }}>
      <div className="container">
        <h2>Tienda Oficial</h2>
        <p className="muted">Suplementos y accesorios (Gestión en tiempo real).</p>

        {/* --- PANEL DE ADMINISTRADOR (SOLO ADMIN LO VE) --- */}
        {user && user.rol === 'admin' && (
          <div style={{ 
            background: '#f0f9ff', 
            padding: '20px', 
            borderRadius: '10px', 
            marginBottom: '30px', 
            border: '2px dashed #0ea5e9' 
          }}>
            <h3 style={{ marginTop: 0, color: '#0ea5e9' }}>⚡ Panel Admin: Agregar Nuevo Producto</h3>
            
            <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '5px' }}>Nombre</label>
                <input 
                  type="text" 
                  placeholder="Ej: Creatina 500g" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  required
                  style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '5px' }}>Precio</label>
                <input 
                  type="number" 
                  placeholder="25000" 
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  required
                  style={{ width: '120px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
              </div>

              <button type="submit" className="btn primary" style={{ height: '38px' }}>
                + Agregar
              </button>
            </form>
          </div>
        )}

        {/* --- LISTA DE PRODUCTOS --- */}
        <div className="store">
          {products.map((product) => (
            <article className="card product-card" key={product.sku}>
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  onError={(e) => e.target.src = 'https://via.placeholder.com/200?text=Producto'}
                />
              </div>
              
              <div className="product-content">
                <strong>{product.name}</strong>
                <div className="muted">${product.price.toLocaleString('es-CL')}</div>

                <div style={{ marginTop: '15px', display: 'flex', gap: '5px', alignItems: 'center' }}>
                  {/* Botón para TODOS (Agregar al carrito) */}
                  <button 
                    className="btn secondary sm" 
                    onClick={() => onAddToCart(product.sku)} 
                    style={{ flex: 1 }}
                  >
                    Agregar 🛒
                  </button>

                  {/* Botón SOLO ADMIN (Eliminar) */}
                  {user && user.rol === 'admin' && (
                    <button 
                      className="btn sm" 
                      onClick={() => handleDelete(product.sku)}
                      style={{ 
                        background: '#fee2e2', 
                        color: '#dc2626', 
                        border: '1px solid #dc2626',
                        padding: '8px 12px'
                      }}
                      title="Eliminar producto permanentemente"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Store;