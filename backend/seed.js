require('dotenv').config();
const mongoose = require('mongoose');
const { Plan, Clase, Producto, Sede, Blog, Usuario } = require('../src/models/GymSchemas');
const data = require('../src/data/gym.data');

const importData = async () => {
    try {
        console.log("🔌 Conectando a MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log("🧹 Borrando datos antiguos...");
        await Plan.deleteMany();
        await Clase.deleteMany();
        await Producto.deleteMany();
        await Sede.deleteMany();
        await Blog.deleteMany();
        await Usuario.deleteMany();

        console.log("🌱 Preparando datos...");

        // --- TRUCO: Agregamos coordenadas a las sedes para que el mapa funcione ---
        const sedesConCoordenadas = data.sedes.map(sede => {
            let coords = { lat: -33.4489, lng: -70.6693 }; // Default Santiago
            if (sede.ciudad === "Arica") coords = { lat: -18.4783, lng: -70.3126 };
            if (sede.ciudad === "Punta Arenas") coords = { lat: -53.1638, lng: -70.9171 };
            
            return { ...sede, coordenadas: coords };
        });
        // -------------------------------------------------------------------------

        console.log("🚀 Insertando datos nuevos...");
        await Plan.insertMany(data.planes);
        await Clase.insertMany(data.clases);
        await Producto.insertMany(data.tienda);
        await Sede.insertMany(sedesConCoordenadas); // Usamos las sedes mejoradas
        await Blog.insertMany(data.blog);
        await Usuario.insertMany(data.usuarios);

        console.log("✅ ¡Datos importados exitosamente!");
        process.exit();
    } catch (error) {
        console.error("❌ Error con la importación:", error);
        process.exit(1);
    }
};

importData();