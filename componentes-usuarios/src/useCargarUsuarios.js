// COMPONENTE 1: la función de carga.
// En React un componente no devuelve datos a su padre, así que la lógica de
// carga se encapsula en un HOOK PERSONALIZADO (su nombre empieza por "use",
// igual que useApiData del Capítulo 10).
import { useState } from 'react';

// url: dirección de la API (por defecto, la API local en el puerto 3000)
function useCargarUsuarios(url = 'http://localhost:3000/api/usuarios') {
  // Tres estados: los datos, si se está cargando y si ha habido un error
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Esta función NO se ejecuta sola: la lanza el botón (evento onClick)
  async function cargarUsuarios() {
    setCargando(true);
    setError(null);
    try {
      const respuesta = await fetch(url);
      // fetch no falla con errores HTTP (404, 500...): hay que mirar response.ok
      if (!respuesta.ok) {
        throw new Error('Error en la solicitud (' + respuesta.status + ')');
      }
      const datos = await respuesta.json();
      setUsuarios(datos);
    } catch (err) {
      setError(err);
    } finally {
      // finally se ejecuta siempre, tanto si va bien como si falla
      setCargando(false);
    }
  }

  // Devolvemos todo lo que necesita el componente padre
  return { usuarios, cargando, error, cargarUsuarios };
}

export default useCargarUsuarios;
