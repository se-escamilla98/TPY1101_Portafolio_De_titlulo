const express = require('express');
const router = express.Router();
const controller = require('../controllers/gym.controller');

// GET (Ver)
router.get('/info', controller.getInfoGeneral);
router.get('/planes', controller.getPlanes);
router.get('/clases', controller.getClases);
router.get('/tienda', controller.getTienda);
router.get('/blog', controller.getBlog);
router.get('/ubicaciones', controller.getUbicaciones);
router.get('/usuarios', controller.getUsuarios); // ¡Nuevo!
router.get('/tienda/:id', controller.getProductoById);

// LOGIN
router.post('/login', controller.login);

// --- RUTAS DE ADMINISTRADOR (Crear y Borrar TODO) ---

// Tienda
router.post('/tienda', controller.createProducto);
router.delete('/tienda/:id', controller.deleteProducto);

// Planes
router.post('/planes', controller.createPlan);
router.delete('/planes/:id', controller.deletePlan);

// Clases
router.post('/clases', controller.createClase);
router.delete('/clases/:id', controller.deleteClase);

// Sedes
router.post('/ubicaciones', controller.createSede);
router.delete('/ubicaciones/:id', controller.deleteSede);

// Blog
router.post('/blog', controller.createBlog);
router.delete('/blog/:id', controller.deleteBlog);

// Usuarios
router.post('/usuarios', controller.createUsuario);
router.delete('/usuarios/:id', controller.deleteUsuario);

module.exports = router;