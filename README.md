# Proyecto final – Desarrollo de interfaces

```
proyecto-final/
├── backend/               API REST en Node.js puro (sin dependencias)   → puerto 3000
│   ├── package.json
│   └── api.js
├── frontend/              Cliente React + Vite                          → puerto 5173
│   ├── package.json · vite.config.js · index.html · .env.example
│   └── src/
│       ├── main.jsx · App.jsx · App.css · index.css
│       ├── services/usuariosApi.js      ← GET a la API REST (fetch)
│       ├── hooks/useCargarUsuarios.js   ← estado + función de carga
│       └── components/  Usuarios.jsx · BotonCargar.jsx · ListaUsuarios.jsx
├── componentes-usuarios/  Paquete npm con los 3 componentes (para npm pack)
├── .vscode/tasks.json     Tareas para arrancar todo desde VS Code
└── GUIA_PASO_A_PASO.md    Explicación de cada paso + guion del vídeo
```

## Cómo abrirlo en Visual Studio Code

1. `File > Open Folder…` y elige la carpeta **proyecto-final**.
2. Abre dos terminales (`Ctrl + ñ`, o `Ctrl + Shift + ñ`):

**Terminal 1 – Backend**
```
cd backend
npm start
```
Comprueba `http://localhost:3000/api/usuarios` en el navegador.

**Terminal 2 – Frontend**
```
cd frontend
npm install
npm run dev
```
Abre `http://localhost:5173` y pulsa **Mostrar usuarios**.

## 1. Backend (`backend/`) — Parte 1

| Archivo | Para qué sirve |
|---|---|
| `package.json` | `"type": "module"` (necesario para `import`) y el script `npm start` → `node api.js`. Sin dependencias. |
| `api.js` | Servidor con el módulo nativo `http`. |

Qué hace `api.js`:
1. `import http from 'http'` → módulo nativo.
2. Array `usuarios` con `id, nombre, apellidos, urlImagen, fechaNacimiento` (**pon aquí a los estudiantes de tu clase**).
3. `http.createServer(...)`: pone las cabeceras **CORS**, responde 204 a `OPTIONS` (preflight) y atiende dos rutas **GET**:
   - `GET /api/usuarios` → lista completa en JSON (200).
   - `GET /api/usuarios/:id` → un usuario, o 404 si no existe.
   - Cualquier otra ruta → 404; otro método → 405.
4. `server.listen(3000)`.

Arranque: `cd backend` → `npm start`. Prueba en el navegador `http://localhost:3000/api/usuarios`.

## 2. Frontend (`frontend/`)

Proyecto Vite + React con su propio `package.json` (`npm install`, `npm run dev`, puerto 5173).

Flujo (de fuera hacia dentro):

| Archivo | Responsabilidad |
|---|---|
| `services/usuariosApi.js` | **La llamada GET REST**: `fetch(API_URL + '/api/usuarios')`, comprueba `response.ok` y devuelve `.json()`. La URL base sale de `VITE_API_URL` (opcional, ver `.env.example`) o, por defecto, `http://localhost:3000`. |
| `hooks/useCargarUsuarios.js` | **Componente 1 – carga.** Guarda `usuarios`, `cargando`, `error` con `useState` y expone `cargarUsuarios()` (try/catch/finally). Es un hook porque un componente no devuelve datos a su padre (pista del enunciado). |
| `components/BotonCargar.jsx` | **Componente 2 – botón.** Solo pinta el botón y ejecuta el `onClick` que recibe. Props con valores por defecto. |
| `components/ListaUsuarios.jsx` | **Componente 3 – lista.** Recibe `usuarios` por props y dibuja foto, nombre, apellidos y fecha con `map` y `key`. |
| `components/Usuarios.jsx` | Componente principal: llama al hook y pasa datos/funciones a los otros dos. |
| `App.jsx`, `main.jsx` | Monta `<Usuarios />` en `#root`. |
| `App.css`, `index.css` | Estilos (contraste alto, foco visible, letra de 18 px). |

## 3. Paquete reutilizable (`componentes-usuarios/`)

Contiene los mismos tres componentes con su `package.json` (name, version, entrada) y un `src/index.js` que los exporta.

```
cd componentes-usuarios
npm install          # instala esbuild (compila el JSX)
npm run build        # crea dist/index.js
npm pack             # crea componentes-usuarios-1.0.0.tgz
```
Instalar en el frontend y usarlo:
```
cd ../frontend
npm install ../componentes-usuarios/componentes-usuarios-1.0.0.tgz
```

Además, paso captura de como se ve el resultado final de la página (solo hubo un problema y es que al parecer se ha caido la página de "randomuser")

![Inicio de página](image.png)
![Usuarios cargados](image-1.png)
![Prueba de error de la página randomuser](image-2.png) | Aquí está la prueba, llego a esta conclusión ya que en clase cuando lo probe si me funcionaba sin problema |

El siguiente enlace permitira ver como ha sido el resultado en Figma, además agrego imagenes en las cuales se ve el resultado en la parte de la edición de Figma.
![1. Inicio](image-4.png)
![2. Resultados](image-7.png)
![3. Error](image-3.png) (En caso no hubiera usuarios)
![Componentes usados en el Figma](image-6.png) (Son los componentes creados para reutilizar en Figma)

https://www.figma.com/proto/rK3ZnDQ5J6c0Cqw3nMN0tD/Proyecto-final---Prototipo-Usuarios?timeline=keyframe&node-id=1-10&p=f&t=dFzATQIxibdIGrxk-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A10