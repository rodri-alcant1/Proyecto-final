// Servicio que habla con la API REST del backend.
// La URL base sale de la variable de entorno VITE_API_URL (archivo .env)
// y, si no existe, usa la API local.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

// GET /api/usuarios  -> devuelve el array de usuarios
export async function getUsuarios() {
  const respuesta = await fetch(`${API_URL}/api/usuarios`);

  // fetch NO falla con errores HTTP (404, 500...): hay que mirar response.ok
  if (!respuesta.ok) {
    throw new Error(`Error en la solicitud (${respuesta.status})`);
  }
  return respuesta.json();
}
