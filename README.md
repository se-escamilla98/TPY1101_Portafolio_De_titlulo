$readmeContent = @"
# 🏋️ Gym E-Commerce Platform

> Plataforma web de comercio electrónico para gimnasios con carrito de compras, gestión de membresías y productos, desarrollada con React, Node.js y MongoDB Atlas.

**Asignatura:** Taller Aplicado de Programación (TPY 1101)  
**Institución:** DUOC UC - Ingeniería en Informática  
**Equipo:** 3 integrantes  
**Semestre:** 2026-1  

---

## 📋 Tabla de Contenidos
- [🎯 Descripción del Proyecto](#-descripción-del-proyecto)
- [🛠️ Stack Tecnológico](#️-stack-tecnológico)
- [🏗️ Arquitectura](#️-arquitectura)
- [📁 Estructura del Repositorio](#-estructura-del-repositorio)
- [🚀 Instalación y Desarrollo Local](#-instalación-y-desarrollo-local)
- [🐳 Docker y Despliegue](#-docker-y-despliegue)
- [🧪 Pruebas](#-pruebas)
- [🔐 Seguridad](#-seguridad)
- [📊 Métricas de Calidad](#-métricas-de-calidad)
- [👥 Roles del Equipo](#-roles-del-equipo)
- [📅 Planificación](#-planificación)
- [📄 Documentación](#-documentación)
- [🤝 Contribuciones](#-contribuciones)
- [📜 Licencia](#-licencia)

---

## 🎯 Descripción del Proyecto

Los gimnasios tradicionales enfrentan dificultades para gestionar de forma integrada la venta de membresías, suplementos y equipamiento. Esta plataforma centraliza el catálogo de productos y servicios, incorporando un **carrito de compras persistente** y una arquitectura escalable que permite:

✅ Visualización de productos y membresías con filtros dinámicos  
✅ Carrito de compras con persistencia en sesión/BD  
✅ Checkout simulado con validación de datos  
✅ Gestión de inventario y estados de pedido  
✅ Autenticación de usuarios con JWT  

**Público objetivo:** Usuarios activos/potenciales del gimnasio y personal administrativo.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Versión | Propósito |
|------|-----------|---------|-----------|
| **Frontend** | React + Vite | 18.x | SPA responsiva, gestión de estado del carrito |
| **Estilos** | Tailwind CSS / CSS Modules | - | Diseño mobile-first, accesibilidad |
| **Backend** | Node.js + Express | 20.x / 4.x | API RESTful, autenticación, lógica de negocio |
| **Base de Datos** | MongoDB Atlas | 7.x | Almacenamiento NoSQL flexible para productos, usuarios, pedidos |
| **Autenticación** | JWT + bcrypt | - | Tokens seguros, hashing de contraseñas |
| **Validación** | Zod / Joi | - | Validación de schemas en backend y frontend |
| **Pruebas** | Jest + Supertest, React Testing Library | - | Unitarias, integración, E2E |
| **Containerización** | Docker + Docker Compose | - | Entornos reproducibles, despliegue en AWS |
| **Cloud** | AWS (EC2/ECS + VPC) | - | Despliegue escalable con aislamiento de red |
| **Control de Versiones** | GitHub + Git Flow | - | Colaboración, CI/CD futuro |

---

## 🏗️ Arquitectura

```mermaid
graph LR
    A[Cliente: React SPA] -->|HTTPS/REST| B[Backend: Express API]
    B -->|Mongoose| C[(MongoDB Atlas)]
    B -->|JWT| D[Autenticación]
    E[AWS VPC] -.->|Security Groups| C
    F[Docker] --> A & B
    style C fill:#e1f5fe,stroke:#0288d1
    style E fill:#fff3e0,stroke:#ff9800