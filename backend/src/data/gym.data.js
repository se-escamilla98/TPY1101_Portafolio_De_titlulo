// src/data/gym.data.js

let gimnasio = {
    infoGeneral: {
        nombre: "Fake Gimnasio Coleman",
        slogan: "Yeah! Buddy ¡Light weight, baby!",
        ubicacion: "Av. Providencia 1234, Santiago, Chile",
        contacto: "+56 9 1234 5678",
        horario: "Lunes a Viernes: 06:00 - 23:00 | Sábados: 09:00 - 18:00",
        descripcion: "Somos un centro de entrenamiento integral enfocado en salud, bienestar y alto rendimiento. Contamos con máquinas de última generación y entrenadores certificados."
    },
    planes: [
        {
            id: 1,
            nombre: "Suscripción Normal",
            precio: 25000,
            periodo: "Mensual",
            beneficios: [
                "Acceso a todas las sucursales nacionales",
                "Asesoramiento en taller de máquinas",
                "Hasta 2 acompañantes (6-8 veces/mes)"
            ]
        },
        {
            id: 2,
            nombre: "Suscripción Intermedia",
            precio: 45000,
            periodo: "Mensual",
            beneficios: [
                "Todo lo del plan Normal",
                "Consultas con nutricionista (2/mes)",
                "10% Dcto. en tienda",
            ]
        },
        {
            id: 3,
            nombre: "Suscripción Premium",
            precio: 70000,
            periodo: "Mensual",
            beneficios: [
                "Todo lo del plan Intermedio",
                "Reserva de salas y actividades",
                "25% Dcto. en tienda"
            ]
        }
    ],
    clases: [
        {
            id: 1,
            actividad: "Spinning Intenso",
            instructor: "María González",
            horario: "Lunes y Miércoles 18:00 hrs",
            duracion: "60 min",
            imagen: "/spinin_fake_coleman.jpg"
        },{
            id: 2,
            actividad: "Crossfit Funcional",
            instructor: "Carlos Rodriguez",
            horario: "Martes y Jueves 19:00 hrs",
            duracion: "45 min",
            imagen: "/crossfit_fake_coleman.jpg"
        },{
            id: 3,
            actividad: "Yoga Restaurativo",
            instructor: "Ana Silva",
            horario: "Lunes a Viernes 07:00 hrs",
            duracion: "60 min",
            imagen: "/yoga_fake_coleman.jpg"
        },{
            id: 4,
            actividad: "Boxeo Fitness",
            instructor: "Pedro Martínez",
            horario: "Miércoles y Viernes 20:00",
            duracion: "50 min",
            imagen: "/boxeo_fake_coleman.jpg"
        },{
            id: 5,
            actividad: "Pilates Mat",
            instructor: "Laura Fernández",
            horario: "Lunes y Jueves 17:00 hrs",
            duracion: "55 min",
            imagen: "/pilates_fake_coleman.jpg"
        },{
            id: 6,
            actividad: "TRX Training",
            instructor: "Javier López",
            horario: "Martes y Viernes 18:30 hrs",
            duracion: "30 min",
            imagen: "/trx_fake_coleman.jpg"
        }
    ], 
    tienda: [
        {
            id: 1,
            producto: "Guantes Coleman",
            precio: 10000,
            imagen: "/guantes_fake_coleman.jpg"
        },{
            id: 2,
            producto: "Botella Deportiva",
            precio: 8000,
            imagen: "/botella_fake_coleman.jpg"
        },{
            id: 3,
            producto: "Bandas Elasticas",
            precio: 12000,
            imagen: "/bandas_fake_coleman.jpg"
        },{
            id: 4,
            producto: "Polerón Oficial",
            precio: 20000,
            imagen: "/poleron_fake_coleman.jpg"
        },{
            id: 5,
            producto: "Jabón Antibacterial",
            precio: 2000,
            imagen: "/jabon_fake_coleman.jpg"
        }
    ],sedes: [
        {
            id: 1,
            ciudad: "Santiago",
            direccion: "Av. Ficticia 123",
            horario: "Lunes a Viernes 08:00 hasta 22:00 hrs"
        },{
            id: 2,
            ciudad: "Arica",
            direccion: "Calle Ejemplo 456, Arica Centro",
            horario: "Lunes a Sábado 07:00 hasta 21:00 hrs"
        },{ 
            id: 3,
            ciudad: "Punta Arenas",
            direccion: "Pasaje Austral 789, Punta Arenas",
            horario: "Lunes a Viernes 08:00 hasta 22:00 hrs"
        }
    ], blog: [
        {
            id: 1,
            categoria: "Nutrición",
            titulo: "Proteínas: ¿cuánto necesitas realmente?",
            resumen: "Guía rápida para no pasarte ni quedarte corto."
        },{
            id: 2,
            categoria: "Fuerza",
            titulo: "Progresión 5x5: la clave para subir cargas",
            resumen: "Cómo aplicarla sin lesionarte."
        },{            
            id: 3,
            categoria: "Movilidad",
            titulo: "Recuperación activa en días de descanso",
            resumen: "Mantén la racha sin sobrecargar tu cuerpo."
        }
    ],// ... (todo el código anterior de planes, clases, etc.)

    
    // --- NUEVO: USUARIOS PARA LOGIN ---
    usuarios: [
        {
            id: 1,
            email: "admin@coleman.cl",
            password: "123", // En la vida real esto iría encriptado
            nombre: "Ronnie Admin",
            rol: "admin" // Este usuario podrá ver cosas ocultas
        },
        {
            id: 2,
            email: "cliente@coleman.cl",
            password: "123",
            nombre: "Juan Cliente",
            rol: "cliente"
        }
    ]
};
module.exports = gimnasio;