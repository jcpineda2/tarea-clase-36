# Sistema de Reservas - Backend

Aplicación backend desarrollada con Node.js y Express para gestionar reservas.

## Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn

## Instalación

1. Clona o descarga el proyecto
2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` en la raíz del proyecto:

```
PUERTO=3000
```

## Estructura del Proyecto

```
fs-2-36/
├── app.js                 # Configuración principal de Express
├── index.js              # Punto de entrada de la aplicación
├── .env                  # Variables de entorno (no versionar)
├── rutas/
│   └── ReservaRoutes.js  # Rutas relacionadas con reservas
└── controladores/
    └── ReservaController.js  # Lógica de negocio de reservas
```

## Dependencias

- **express**: Framework web para Node.js
- **cors**: Middleware para habilitar CORS
- **dotenv**: Gestión de variables de entorno

## Uso

### Iniciar la aplicación

```bash
npm start
```

O con el servidor en modo desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Rutas Disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Endpoint de prueba |
| * | `/reservas` | Rutas de gestión de reservas |

## Características

- ✅ Soporte CORS habilitado
- ✅ Parseo de datos URL-encoded
- ✅ Gestión de reservas modularizada
- ✅ Variables de entorno configurables

## Notas

- Asegúrate de tener el archivo `.env` configurado antes de ejecutar
- La aplicación escucha en el puerto especificado en `PUERTO`