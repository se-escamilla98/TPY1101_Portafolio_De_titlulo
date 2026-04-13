// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');       // Importamos la conexión desde db.js
const gimnasioRoutes = require('./src/routes/gym.routes');  // Ruta correcta dentro de backend

const app = express();
const PORT = process.env.BACKEND_PORT || 8080;

// Conectar a MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/gimnasio', gimnasioRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});