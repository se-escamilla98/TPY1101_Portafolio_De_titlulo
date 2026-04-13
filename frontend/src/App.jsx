import { useState, useEffect, useCallback } from 'react';
import './style.css';

// Importación de componentes
import Header from './components/Header';
import Hero from './components/Hero';
import Plans from './components/Plans';
import Classes from './components/Classes';
import Store from './components/Store';
import Sedes from './components/Sedes';
import Blog from './components/Blog';
import Footer from './components/Footer';
import Cart from './components/Cart';
import LoginModal from './components/LoginModal';
import UsersManager from './components/UsersManager'; // ¡Importante!

function App() {
  // --- 1. ESTADOS PARA DATOS ---
  const [data, setData] = useState({
    products: [],
    plans: [],
    classes: [],
    sedes: [],
    blogPosts: [],
    users: [] // Nuevo estado para usuarios
  });

  // --- 2. ESTADOS DE CONTROL ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- 3. ESTADOS DE INTERFAZ Y USUARIO ---
  const [cartItems, setCartItems] = useState([]);
  const [isCartVisible, setCartVisible] = useState(false);
  const [isLoginVisible, setLoginVisible] = useState(false);
  
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('gymUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // --- 4. FUNCIÓN AUXILIAR CON TIMEOUT ---
  const fetchWithTimeout = (url, ms = 5000) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), ms);
    return fetch(url, { signal: controller.signal })
      .then(response => {
        clearTimeout(id);
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        return response;
      });
  };

  // --- 5. CARGA DE DATOS (REUTILIZABLE) ---
  const loadAllData = useCallback(async () => {
    // setLoading(true); // Opcional: activar spinner en cada recarga
    setError(null);

    try {
      const [tiendaRes, planesRes, clasesRes, sedesRes, blogRes, userRes] = await Promise.all([
        fetchWithTimeout('http://localhost:8080/api/gimnasio/tienda'),
        fetchWithTimeout('http://localhost:8080/api/gimnasio/planes'),
        fetchWithTimeout('http://localhost:8080/api/gimnasio/clases'),
        fetchWithTimeout('http://localhost:8080/api/gimnasio/ubicaciones'),
        fetchWithTimeout('http://localhost:8080/api/gimnasio/blog'),
        fetchWithTimeout('http://localhost:8080/api/gimnasio/usuarios') // Nuevo fetch
      ]);

      const tiendaData = await tiendaRes.json();
      const planesData = await planesRes.json();
      const clasesData = await clasesRes.json();
      const sedesData = await sedesRes.json();
      const blogData = await blogRes.json();
      const usersData = await userRes.json();

      // --- MAPEO DE DATOS ---
      
      const mappedPlans = planesData.map(plan => ({
        id: plan.id,
        name: plan.nombre || "Plan",
        price: plan.precio || 0,
        features: plan.beneficios || [] 
      }));

      const mappedProducts = tiendaData.map(item => ({
        sku: item.id.toString(),
        name: item.producto,
        price: item.precio || 0,
        image: item.imagen || '/placeholder.jpg'
      }));

      const mappedClasses = clasesData.map(clase => ({
        ...clase,
        name: clase.actividad 
      }));

      setData({
        products: mappedProducts,
        plans: mappedPlans,
        classes: mappedClasses,
        sedes: sedesData,
        blogPosts: blogData,
        users: usersData
      });

    } catch (err) {
      console.error("Error cargando datos:", err);
      setError("No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Carga inicial
  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // --- 6. FUNCIONES LÓGICAS ---
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('gymUser', JSON.stringify(userData));
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gymUser');
  };
  const openLogin = () => setLoginVisible(true);
  const openCart = () => setCartVisible(true);

  const handleAddToCart = (sku) => {
    const product = data.products.find(p => p.sku === sku);
    if (!product) return;
    setCartItems(prev => {
      const exists = prev.find(i => i.sku === sku);
      return exists 
        ? prev.map(i => i.sku === sku ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, quantity: 1 }];
    });
  };
  const handleDecreaseQuantity = (sku) => {
    setCartItems(prev => {
      const item = prev.find(i => i.sku === sku);
      if (!item) return prev;
      return item.quantity <= 1 
        ? prev.filter(i => i.sku !== sku) 
        : prev.map(i => i.sku === sku ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };
  const handleRemoveFromCart = (sku) => setCartItems(prev => prev.filter(i => i.sku !== sku));

  // --- 7. RENDERIZADO ---
  if (loading) return <div className="loading-screen"><div className="spinner"></div><p>Cargando...</p></div>;
  if (error) return <div className="error-screen"><h2>⚠️ Error</h2><p>{error}</p><button onClick={loadAllData} className="btn primary">Reintentar</button></div>;

  return (
    <>
      <Header
        onCartClick={openCart}
        onLoginClick={openLogin}
        cartItemCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        user={user}
        onLogout={handleLogout}
      />

      <main>
        <Hero />
        
        {/* Pasamos 'user' y 'refreshData' a TODOS los componentes para que el Admin pueda editar */}
        <Plans data={data.plans} user={user} refreshData={loadAllData} />
        
        <Classes data={data.classes} user={user} refreshData={loadAllData} />
        
        <Store 
          products={data.products} 
          onAddToCart={handleAddToCart} 
          user={user} 
          refreshData={loadAllData} 
        />
        
        <Sedes data={data.sedes} user={user} refreshData={loadAllData} />
        
        <Blog data={data.blogPosts} user={user} refreshData={loadAllData} />

        {/* Sección Exclusiva Admin: Gestión de Usuarios */}
        {user && user.rol === 'admin' && (
           <UsersManager users={data.users} refreshData={loadAllData} />
        )}
      </main>

      <Footer />

      <Cart
        isVisible={isCartVisible}
        onClose={() => setCartVisible(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onDecreaseItem={handleDecreaseQuantity}
        onIncreaseItem={handleAddToCart}
      />

      <LoginModal
        isVisible={isLoginVisible}
        onClose={() => setLoginVisible(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}

export default App;