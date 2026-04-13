import React from 'react';

function Header({ onCartClick, onLoginClick, cartItemCount, user, onLogout }) {
  return (
    <header className="main-header">
      <div className="container">
        <div className="logo">
          <h1>Gym <span>Coleman</span></h1>
        </div>

        <nav>
          <ul>
            <li><a href="#planes">Planes</a></li>
            <li><a href="#clases">Clases</a></li>
            <li><a href="#sedes">Sedes</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </nav>

        <div className="actions">
          {/* Lógica de Usuario: Si está logueado mostramos su nombre, si no, botón Ingresar */}
          {user ? (
            <div className="user-info">
              <span>Hola, {user.nombre}</span>
              <button onClick={onLogout} className="btn-logout" title="Cerrar Sesión">
                🚪
              </button>
            </div>
          ) : (
            <button onClick={onLoginClick} className="btn-login">
              Ingresar 👤
            </button>
          )}

          {/* Botón del Carrito */}
          <button onClick={onCartClick} className="cart-btn">
            🛒 <span className="badge">{cartItemCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;