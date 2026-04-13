const { Plan, Clase, Producto, Sede, Blog, Usuario } = require('../models/GymSchemas');

// --- GETTERS (LECTURA) ---
const getInfoGeneral = (req, res) => res.json({ nombre: "Gym Coleman", frase: "Yeah Buddy!" });
const getPlanes = async (req, res) => res.json(await Plan.find());
const getClases = async (req, res) => res.json(await Clase.find());
const getTienda = async (req, res) => res.json(await Producto.find());
const getBlog = async (req, res) => res.json(await Blog.find());
const getUbicaciones = async (req, res) => res.json(await Sede.find());
const getUsuarios = async (req, res) => res.json(await Usuario.find()); // ¡Nuevo!

const getProductoById = async (req, res) => {
    try {
        const producto = await Producto.findOne({ id: parseInt(req.params.id) });
        producto ? res.json(producto) : res.status(404).json({ msg: "No encontrado" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email, password });
        if (usuario) {
            res.json({ success: true, user: { nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } });
        } else {
            res.status(401).json({ success: false, msg: "Credenciales malas" });
        }
    } catch (e) { res.status(500).json({ error: e.message }); }
};

// --- FUNCIONES GENÉRICAS DE CREAR Y BORRAR (Para ahorrar código) ---

const createItem = async (Model, data, res) => {
    try {
        const newItem = new Model({ ...data, id: Date.now() }); // ID automático
        await newItem.save();
        res.json({ success: true, item: newItem });
    } catch (e) { res.status(500).json({ error: "Error al guardar" }); }
};

const deleteItem = async (Model, id, res) => {
    try {
        await Model.deleteOne({ id: parseInt(id) });
        res.json({ success: true, msg: "Eliminado" });
    } catch (e) { res.status(500).json({ error: "Error al borrar" }); }
};

// --- EXPORTAMOS FUNCIONES ESPECÍFICAS USANDO LA LÓGICA GENÉRICA ---

module.exports = {
    getInfoGeneral, getPlanes, getClases, getTienda, getBlog, getUbicaciones, getUsuarios, getProductoById, login,

    // TIENDA
    createProducto: (req, res) => createItem(Producto, req.body, res),
    deleteProducto: (req, res) => deleteItem(Producto, req.params.id, res),

    // PLANES
    createPlan: (req, res) => createItem(Plan, req.body, res),
    deletePlan: (req, res) => deleteItem(Plan, req.params.id, res),

    // CLASES
    createClase: (req, res) => createItem(Clase, req.body, res),
    deleteClase: (req, res) => deleteItem(Clase, req.params.id, res),

    // SEDES
    createSede: (req, res) => createItem(Sede, req.body, res),
    deleteSede: (req, res) => deleteItem(Sede, req.params.id, res),

    // BLOG
    createBlog: (req, res) => createItem(Blog, req.body, res),
    deleteBlog: (req, res) => deleteItem(Blog, req.params.id, res),

    // USUARIOS
    createUsuario: (req, res) => createItem(Usuario, req.body, res),
    deleteUsuario: (req, res) => deleteItem(Usuario, req.params.id, res),
};