// src/components/Classes.js
import { useState, useEffect } from 'react';

function Classes({ data }) {
  // Estado local para las clases (inicia vacío)
  const [classes, setClasses] = useState([]);

  // Estados para filtros y mensajes
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState('todos');
  const [reservationMessage, setReservationMessage] = useState('');

  // --- EFECTO: CARGAR Y ADAPTAR DATOS DEL BACKEND ---
  // src/components/Classes.js

  // src/components/Classes.js

  useEffect(() => {
    if (data && data.length > 0) {
      const adaptedClasses = data.map((claseBackend) => ({
        id: claseBackend.id,
        name: claseBackend.actividad,
        instructor: claseBackend.instructor,
        schedule: claseBackend.horario,
        duration: parseInt(claseBackend.duracion) || 60,
        
        // --- CORRECCIÓN AQUÍ ---
        // Antes teníamos: image: '/placeholder_gym.jpg'
        // Ahora leemos del backend:
        image: claseBackend.imagen || '/placeholder_gym.jpg', 
        imageAlt: `Clase de ${claseBackend.actividad}`,

        // Datos simulados (estos se quedan igual porque el backend simple no los tiene)
        difficulty: ['Principiante', 'Intermedio', 'Avanzado'][Math.floor(Math.random() * 3)],
        currentCapacity: Math.floor(Math.random() * 10),
        maxCapacity: 15,
        category: ['cardio', 'fuerza', 'flexibilidad'][Math.floor(Math.random() * 3)],
        description: 'Clase dirigida por profesionales certificados.'
      }));

      console.log("Datos recibidos del backend:", data);
console.log("Clase adaptada ejemplo:", adaptedClasses[0]);

      setClasses(adaptedClasses);
    }
  }, [data]); // Se ejecuta cada vez que 'data' cambia (cuando llega del fetch en App.js)


  // --- LÓGICA DE FILTROS (Se mantiene igual) ---
  const filteredClasses = classes.filter(clase => {
    const categoryMatch = selectedCategory === 'todos' || clase.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === 'todos' || clase.difficulty === selectedDifficulty;
    return categoryMatch && difficultyMatch;
  });

  // --- FUNCIÓN RESERVAR (Se mantiene igual, afecta solo al estado local) ---
  const handleReserveClass = (classId) => {
    setClasses(prevClasses => 
      prevClasses.map(clase => {
        if (clase.id === classId && clase.currentCapacity < clase.maxCapacity) {
          setReservationMessage(`¡Reserva exitosa! Te has inscrito a ${clase.name}`);
          setTimeout(() => setReservationMessage(''), 3000);
          
          return {
            ...clase,
            currentCapacity: clase.currentCapacity + 1
          };
        } else if (clase.id === classId && clase.currentCapacity >= clase.maxCapacity) {
          setReservationMessage('❌ Lo sentimos, esta clase está llena');
          setTimeout(() => setReservationMessage(''), 3000);
        }
        return clase;
      })
    );
  };

  // --- HELPERS VISUALES (Se mantienen igual) ---
  const getCapacityPercentage = (current, max) => (current / max) * 100;

  const getCapacityColor = (current, max) => {
    const percentage = getCapacityPercentage(current, max);
    if (percentage >= 80) return 'var(--error)';
    if (percentage >= 60) return 'var(--warning)';
    return 'var(--success)';
  };

  // Listas únicas para los select
  const categories = ['todos', ...new Set(classes.map(clase => clase.category))];
  const difficulties = ['todos', ...new Set(classes.map(clase => clase.difficulty))];

  // --- RENDER ---
  return (
    <section id="clases" className="classes-section">
      <div className="container">
        <div className="section-header">
          <h2>Nuestras Clases</h2>
          <p className="muted">Filtra, encuentra tu clase ideal y reserva tu cupo al instante.</p>
        </div>

        {/* Si no hay datos cargados, mostramos un loading */}
        {classes.length === 0 && <p style={{textAlign: 'center'}}>Cargando clases disponibles...</p>}

        {/* Filtros */}
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="category-filter">Categoría:</label>
            <select 
              id="category-filter"
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category === 'todos' ? 'Todas' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="difficulty-filter">Dificultad:</label>
            <select 
              id="difficulty-filter"
              value={selectedDifficulty} 
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="filter-select"
            >
              {difficulties.map((difficulty, index) => (
                <option key={index} value={difficulty}>
                  {difficulty === 'todos' ? 'Todas' : difficulty}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mensaje de reserva */}
        {reservationMessage && (
          <div className={`reservation-message ${reservationMessage.includes('❌') ? 'error' : 'success'}`}>
            {reservationMessage}
          </div>
        )}

        {/* Grid de Clases */}
        <div className="grid classes-grid">
          {filteredClasses.map(clase => (
            <article key={clase.id} className="card class-card">
              <div className="class-image-container">
                <img 
                  src={clase.image || 'https://via.placeholder.com/300x200?text=Gimnasio'} 
                  alt={clase.imageAlt}
                  className="class-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                  }}
                />
                <div className="class-overlay">
                  {/* Usamos el ID como identificador visual */}
                  <div className="badge class-id">CL-{clase.id}</div>
                  <div className={`difficulty-badge ${clase.difficulty ? clase.difficulty.toLowerCase() : ''}`}>
                    {clase.difficulty}
                  </div>
                </div>
              </div>

              <div className="class-content">
                <h3>{clase.name}</h3>
                <p className="class-description muted">{clase.description}</p>
                
                <div className="class-details">
                  <div className="detail-item">
                    <span className="icon">⏱️</span>
                    <span>{clase.duration} min</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">👤</span>
                    <span>{clase.instructor}</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">📅</span>
                    <span>{clase.schedule}</span>
                  </div>
                </div>

                {/* Barra de progreso */}
                <div className="capacity-section">
                  <div className="capacity-info">
                    <span>Cupos: {clase.currentCapacity}/{clase.maxCapacity}</span>
                    <span className="capacity-percentage">
                      ({Math.round(getCapacityPercentage(clase.currentCapacity, clase.maxCapacity))}%)
                    </span>
                  </div>
                  <div className="capacity-bar">
                    <div 
                      className="capacity-fill"
                      style={{
                        width: `${getCapacityPercentage(clase.currentCapacity, clase.maxCapacity)}%`,
                        backgroundColor: getCapacityColor(clase.currentCapacity, clase.maxCapacity)
                      }}
                    ></div>
                  </div>
                </div>

                <div className="class-actions">
                  <button 
                    className={`btn ${clase.currentCapacity >= clase.maxCapacity ? 'btn-disabled' : 'btn-primary'}`}
                    onClick={() => handleReserveClass(clase.id)}
                    disabled={clase.currentCapacity >= clase.maxCapacity}
                  >
                    {clase.currentCapacity >= clase.maxCapacity ? 'Cupo Lleno' : 'Reservar Cupo'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Classes;