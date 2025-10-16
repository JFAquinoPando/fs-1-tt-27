# Proyecto de Consulta a la NASA

Este repositorio contiene dos proyectos relacionados con Node.js que demuestran diferentes aspectos del desarrollo web moderno.

## 📁 Estructura del Proyecto

```
.
├── node-parte-1/         # Servidor backend con Express
└── node-parte-2/         # Frontend con Vite
    └── consultar-a-la-nasa/
```

## 🚀 node-parte-1: Servidor Express

Este es el backend del proyecto que sirve datos a través de una API REST.

### Archivos principales:
- `server.js`: Servidor Express que expone dos endpoints:
  - `/`: Retorna un array de números
  - `/nasa`: Sirve el archivo `datos.json` con información de la NASA
- `package.json`: Configuración del proyecto y dependencias
  - Express 5.1.0
  - Cors 2.8.5
  - Axios 1.12.2

### Cómo ejecutar:
```bash
cd node-parte-1
npm install
npm run dev
```

El servidor se ejecutará en `http://127.0.0.1:3000` con hot-reload gracias al flag `--watch`.

## ⚡ node-parte-2: Frontend con Vite

Este proyecto utiliza Vite como herramienta de desarrollo y construcción. 

### ¿Por qué Vite?

Vite (palabra francesa para "rápido") es una herramienta de construcción moderna que ofrece:
- Servidor de desarrollo extremadamente rápido
- Hot Module Replacement (HMR) instantáneo
- Optimización de construcción con rollup
- Soporte incorporado para TypeScript, JSX, CSS y más
- Zero-config para muchos frameworks populares

### Archivos principales:
- `src/main.js`: Punto de entrada de la aplicación
- `src/pedirDatos.js`: Módulo para hacer peticiones al backend usando Axios
- `src/counter.js`: Componente de contador de ejemplo
- `index.html`: Página principal de la aplicación
- `public/`: Directorio para archivos estáticos

### Cómo ejecutar:
```bash
cd node-parte-2/consultar-a-la-nasa
npm install
npm run dev
```

Vite iniciará un servidor de desarrollo en `http://localhost:5173` (o el siguiente puerto disponible).

### Scripts disponibles:
- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Vista previa de la construcción de producción

## 🔧 Configuración del Proyecto

### Backend (node-parte-1)
El servidor usa:
- `cors` para permitir peticiones cross-origin
- `express` para el servidor web
- `axios` para realizar peticiones HTTP

### Frontend (node-parte-2)
Utiliza:
- Vite como herramienta de construcción
- Axios para comunicarse con el backend
- CSS modules para estilos
- JavaScript moderno con ES modules

## 🌐 Flujo de Trabajo

1. El backend (node-parte-1) sirve los datos a través de la API
2. El frontend (node-parte-2) consume estos datos usando Axios
3. Los datos se muestran en una interfaz moderna construida con Vite

## 📝 Notas Importantes

- Asegúrate de que el backend esté corriendo antes de iniciar el frontend
- Los puertos por defecto son:
  - Backend: 3000
  - Frontend: 5173
- El proyecto utiliza ES modules (`"type": "module"` en package.json)
