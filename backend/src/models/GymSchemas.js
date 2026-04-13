const mongoose = require('mongoose');

// 1. Esquema de Planes (Ajustado a tu data)
const PlanSchema = new mongoose.Schema({
    id: Number,
    nombre: String,
    precio: Number,
    periodo: String,
    beneficios: [String] // Antes era 'características', ahora coincide con tu data
});

// 2. Esquema de Clases
const ClaseSchema = new mongoose.Schema({
    id: Number,
    actividad: String, // Antes era 'nombre'
    instructor: String,
    horario: String,
    duracion: String,
    imagen: String
});

// 3. Esquema de Productos (Tienda)
const ProductoSchema = new mongoose.Schema({
    id: Number,
    producto: String,
    precio: Number,
    imagen: String
});

// 4. Esquema de Sedes
const SedeSchema = new mongoose.Schema({
    id: Number,
    ciudad: String, // Antes era 'sede'
    direccion: String,
    horario: String,
    // Agregamos esto para que el mapa funcione (lo llenaremos en el seed)
    coordenadas: {
        lat: Number,
        lng: Number
    }
});

// 5. Esquema de Blog
const BlogSchema = new mongoose.Schema({
    id: Number,
    categoria: String,
    titulo: String,
    resumen: String
});

// 6. Esquema de Usuarios
const UsuarioSchema = new mongoose.Schema({
    id: Number,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    nombre: String,
    rol: { type: String, default: 'cliente' }
});

module.exports = {
    Plan: mongoose.model('Plan', PlanSchema),
    Clase: mongoose.model('Clase', ClaseSchema),
    Producto: mongoose.model('Producto', ProductoSchema),
    Sede: mongoose.model('Sede', SedeSchema),
    Blog: mongoose.model('Blog', BlogSchema),
    Usuario: mongoose.model('Usuario', UsuarioSchema)
};