import React from 'react';

function Cart({ isVisible, onClose, items, onRemoveItem, onDecreaseItem, onIncreaseItem }) {
  
  // Calculamos el total
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* 1. Fondo Oscuro (Click afuera cierra el carrito) */}
      <div 
        className={`cart-backdrop ${isVisible ? 'show' : ''}`} 
        onClick={onClose}
      />

      {/* 2. Panel Lateral */}
      <aside className={`offcanvas ${isVisible ? 'show' : ''}`}>
        
        {/* Encabezado */}
        <div className="offcanvas-header">
          <h2 className="offcanvas-title">Tu Carrito 🛒</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>

        {/* Cuerpo (Lista de productos) */}
        <div className="offcanvas-body">
          {items.length === 0 ? (
            <p className="muted" style={{textAlign: 'center', marginTop: '2rem'}}>
              Tu carrito está vacío. <br/> ¡Ve a la tienda a buscar equipo!
            </p>
          ) : (
            items.map((item) => (
              <div key={item.sku} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="muted">${item.price.toLocaleString('es-CL')}</div>
                </div>
                
                <div className="cart-controls">
                  <button className="btn-qty" onClick={() => onDecreaseItem(item.sku)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="btn-qty" onClick={() => onIncreaseItem(item.sku)}>+</button>
                  
                  <button 
                    className="btn-remove" 
                    onClick={() => onRemoveItem(item.sku)}
                    title="Eliminar"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pie (Total y Pagar) */}
        {items.length > 0 && (
          <div className="offcanvas-footer">
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.2rem'}}>
              <span>Total:</span>
              <span>${total.toLocaleString('es-CL')}</span>
            </div>
            <button className="btn primary full-width" style={{width: '100%'}}>
              Ir a Pagar
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default Cart;