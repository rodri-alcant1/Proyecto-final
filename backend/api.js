// API REST con Node.js puro: solo el módulo nativo 'http' (sin dependencias).
// Necesita "type": "module" en el package.json de esta carpeta.
import http from 'http';

// TODO: sustituye estos datos por los de TODOS los estudiantes de la clase
// de Desarrollo de Interfaces (id, nombre, apellidos, foto y fecha de nacimiento).
const usuarios = [
  {
    id: 1,
    nombre: 'Rodrigo',
    apellidos: 'Alcántara',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '1990-05-15',
    gmail:`rodrigo.alcantara@example.com`
  },
  {
    id: 2,
    nombre: 'Evis',
    apellidos: 'Amponsah',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '1985-10-30',
    gmail:`evis.amponsah@example.com`
  },
  {
    id: 3,
    nombre: 'Daniel',
    apellidos: 'Ionut',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2000-01-01',
    gmail:`daniel.ionut@example.com`
  },
  {
    id: 4,
    nombre: 'Cristian',
    apellidos: 'Ceamanos',
    urlImagen: 'https://randomuser.me/api/portraits/women/4.jpg',
    fechaNacimiento: '2001-02-02',
    gmail:`cristian.ceamanos@example.com`
  },
  {
    id: 5,
    nombre: 'Andres',
    apellidos: 'Dimidov',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '1990-05-15',
    gmail:`andres.dimidov@example.com`
  },
  {
    id: 6,
    nombre: 'Abderrahaman',
    apellidos: 'Labiod',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '1985-10-30',
    gmail:`abderrahaman.labiod@example.com`
  },
  {
    id: 7,
    nombre: 'Gonzalo',
    apellidos: 'Lazaro',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2000-01-01',
    gmail:`gonzalo.lazaro@example.com`
  },
  {
    id: 8,
    nombre: 'Noelia',
    apellidos: 'Orleans',
    urlImagen: 'https://randomuser.me/api/portraits/women/4.jpg',
    fechaNacimiento: '2001-02-02',
    gmail:`noelia.orleans@example.com`
  },
  {
    id: 9,
    nombre: 'Sergio',
    apellidos: 'Ruiz-Peinado',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '1990-05-15',
    gmail:`sergio.ruiz-peinado@example.com`
  },
  {
    id: 10,
    nombre: 'Jorge',
    apellidos: 'Ucendo',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '1985-10-30',
    gmail:`jorge.ucendo@example.com`
  },
  {
    id: 11,
    nombre: 'Maximo',
    apellidos: 'Yuste',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2000-01-01',
    gmail:`maximo.yuste@example.com`
  }
];

// Envía una respuesta JSON con el código de estado indicado
function responderJSON(res, codigo, cuerpo) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(cuerpo));
}

const server = http.createServer((req, res) => {
  // CORS: el cliente (localhost:5173) y la API (localhost:3000) son orígenes
  // distintos; el navegador solo deja leer la respuesta si la API lo autoriza.
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Petición "preflight" del navegador
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method !== 'GET') {
    return responderJSON(res, 405, { error: 'Método no permitido' });
  }

  // Quitamos posibles parámetros (?x=y) para comparar solo la ruta
  const ruta = req.url.split('?')[0];

  // GET /api/usuarios  -> lista completa
  if (ruta === '/api/usuarios') {
    return responderJSON(res, 200, usuarios);
  }

  // GET /api/usuarios/:id  -> un usuario
  const coincidencia = ruta.match(/^\/api\/usuarios\/(\d+)$/);
  if (coincidencia) {
    const usuario = usuarios.find((u) => u.id === Number(coincidencia[1]));
    return usuario
      ? responderJSON(res, 200, usuario)
      : responderJSON(res, 404, { error: 'Usuario no encontrado' });
  }

  responderJSON(res, 404, { error: 'No encontrado' });
});

server.listen(3000, () => {
  console.log('API escuchando en http://localhost:3000/api/usuarios');
});
