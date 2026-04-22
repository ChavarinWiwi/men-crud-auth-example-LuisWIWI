# Authentication & Product Management API

Una API REST robusta y segura para gestionar autenticación de usuarios y operaciones CRUD de productos, construida con **Node.js**, **Express.js** y **MongoDB**.

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [API Endpoints](#api-endpoints)
- [Autenticación](#autenticación)
- [Validaciones](#validaciones)
- [Manejo de Errores](#manejo-de-errores)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)

---

## ✨ Características

✅ **Autenticación Segura**
- Registro e inicio de sesión de usuarios
- Tokens JWT con expiración configurable
- Contraseñas hasheadas con bcrypt (10 rondas)
- Validación de contraseñas robusta

✅ **Gestión de Productos**
- CRUD completo (Crear, Leer, Actualizar, Eliminar)
- Relación con usuarios (creador del producto)
- Manejo de imágenes de productos
- Control de inventario

✅ **Seguridad**
- Protección de cabeceras con Helmet
- CORS configurado
- Validación de entrada con express-validator
- Middleware de autenticación JWT
- Manejo centralizado de errores

✅ **Desarrollo**
- Recarga automática con Nodemon
- Estructura modular y escalable
- Códigos HTTP personalizados
- Async/Await handlers

---

## 📦 Requisitos Previos

- **Node.js** >= 14.x
- **npm** >= 6.x
- **MongoDB** >= 4.x (local o Atlas)

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <URL-del-repositorio>
cd backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Crear archivo `.env`

Copia el archivo `.env.example` o crea uno nuevo en la raíz del proyecto:

```bash
cp .env.example .env
```

---

## ⚙️ Configuración

### Variables de Entorno (`.env`)

```env
# Base de Datos
MONGO_URI=mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/<database>

# JWT
JWT_SECRET=tu_clave_secreta_muy_segura_aqui
JWT_EXPIRES_IN=7d

# Servidor
PORT=5000
NODE_ENV=development

# CORS
ALLOWED_ORIGINS=http://localhost:3000
```

### Ejecutar el servidor

**Desarrollo (con Nodemon):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

---

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── app.js                 # Configuración de Express
│   ├── server.js              # Punto de entrada principal
│   ├── controllers/
│   │   └── authControllers.js # Lógica de autenticación
│   ├── models/
│   │   ├── User.js            # Esquema de usuario
│   │   └── Product.js         # Esquema de producto
│   ├── middleware/
│   │   ├── authMiddleware.js  # Verificación de JWT
│   │   ├── errorHandler.js    # Manejador de errores global
│   │   ├── notFound.js        # Rutas no encontradas
│   │   └── uploadMiddleware.js # Manejo de uploads
│   ├── database/
│   │   └── connection.js      # Conexión a MongoDB
│   ├── validators/
│   │   ├── authValidators.js  # Validaciones de auth
│   │   ├── productValidators.js # Validaciones de productos
│   │   └── validate.js        # Middleware de validación
│   ├── utils/
│   │   ├── appError.js        # Clase de errores personalizada
│   │   ├── asyncHandler.js    # Wrapper para async/await
│   │   └── httpCodes.js       # Códigos HTTP
│   └── uploads/               # Almacenamiento de archivos
├── package.json
└── README.md
```

---

## 🔗 API Endpoints

### Autenticación

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Registrar nuevo usuario | ❌ |
| POST | `/auth/login` | Iniciar sesión | ❌ |
| GET | `/auth/profile` | Obtener perfil del usuario | ✅ |

### Productos

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/products` | Listar todos los productos | ❌ |
| GET | `/products/:id` | Obtener producto por ID | ❌ |
| POST | `/products` | Crear nuevo producto | ✅ |
| PUT | `/products/:id` | Actualizar producto | ✅ |
| DELETE | `/products/:id` | Eliminar producto | ✅ |

---

## 🔐 Autenticación

### Registro de Usuario

**Request:**
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "password": "MiPassword123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "64f3b2c1a5e9c8d2f1g3h4i5",
      "name": "Juan Pérez",
      "email": "juan@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Usar Token JWT

Incluye el token en el header de `Authorization`:

```bash
curl -X GET http://localhost:5000/auth/profile \
  -H "Authorization: Bearer <tu_token_jwt>"
```

---

## ✔️ Validaciones

### Registro de Usuario

| Campo | Validación |
|-------|-----------|
| **name** | Requerido, mín. 2 caracteres, máx. 50 |
| **email** | Requerido, formato válido, único en la BD |
| **password** | Requerido, mín. 8 caracteres, 1 mayúscula, 1 número |

### Productos

| Campo | Validación |
|-------|-----------|
| **name** | Requerido, mín. 2 caracteres, máx. 100 |
| **description** | Requerido, máx. 400 caracteres |
| **price** | Requerido, número >= 0 |
| **stock** | Requerido, número >= 0 (default: 0) |
| **image** | Opcional, ruta del archivo |

---

## ⚠️ Manejo de Errores

La API utiliza una clase personalizada `AppError` para manejar errores de forma consistente.

### Estructura de Respuesta de Error

```json
{
  "success": false,
  "message": "Descripción del error",
  "statusCode": 400
}
```

### Códigos HTTP Utilizados

| Código | Significado |
|--------|------------|
| `200` | OK - Solicitud exitosa |
| `201` | Created - Recurso creado |
| `400` | Bad Request - Solicitud inválida |
| `401` | Unauthorized - Token inválido/expirado |
| `403` | Forbidden - No autorizado |
| `404` | Not Found - Recurso no encontrado |
| `500` | Internal Server Error - Error del servidor |

---

## 📦 Dependencias Principales

```json
{
  "bcryptjs": "^3.0.3",         // Hashing de contraseñas
  "cors": "^2.8.6",             // Habilitación de CORS
  "dotenv": "^17.4.2",          // Gestión de variables de entorno
  "express": "^5.2.1",          // Framework web
  "express-validator": "^7.3.2", // Validación de datos
  "helmet": "^8.1.0",           // Seguridad de cabeceras
  "jsonwebtoken": "^9.0.3",     // Tokens JWT
  "mongoose": "^8.x.x",         // ODM para MongoDB
  "multer": "^2.1.1"            // Manejo de uploads
}
```

---

## 🛠️ Herramientas de Desarrollo

- **Nodemon** - Recarga automática durante el desarrollo
- **Express-Validator** - Validación y sanitización
- **Mongoose** - ODM para MongoDB

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia ISC. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Creado como ejemplo de autenticación y gestión de productos en Node.js.

---

## 📞 Soporte

Si encuentras problemas o tienes preguntas, abre un **Issue** en el repositorio.

---

**Última actualización:** 22 de abril de 2026