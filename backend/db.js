const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log("intentando conectar..."); // 1. Saber si entra aquí
        
        // Verificamos si la variable existe (sin mostrar la clave completa por seguridad)
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error("La variable MONGO_URI no está definida en el archivo .env");
        }
        console.log("URI detectada:", uri.substring(0, 20) + "..."); // 2. Ver si lee el archivo

        await mongoose.connect(uri);
        
        console.log('✅ MongoDB Conectado Exitosamente');
    } catch (error) {
        console.error('❌ Error CRÍTICO conectando a MongoDB:');
        console.error('Mensaje:', error.message);
        
        // Si el error es de autenticación o red, nos dará pistas
        if (error.message.includes('bad auth')) console.log("👉 Pista: Revisa tu usuario y contraseña en el .env");
        if (error.code === 'ECONNREFUSED' || error.message.includes('queryTxt')) console.log("👉 Pista: Revisa el Network Access en Atlas (IP Whitelist)");
        
        process.exit(1);
    }
};

module.exports = connectDB;