// Hook personalizado: encapsula el estado y la función de carga.
// Un componente no devuelve datos a su padre, por eso se usa un hook (Cap. 10).
import { useState } from 'react';
import { getUsuarios } from '../services/usuariosApi';

function useCargarUsuarios() {
  // Tres estados: los datos, si se está cargando y si ha habido un error
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // La lanza el botón (evento onClick); no se ejecuta sola
  async function cargarUsuarios() {
    setCargando(true);
    setError(null);
    try {
      const datos = await getUsuarios();   // petición GET a la API REST
      setUsuarios(datos);
    } catch (err) {
      setError(err);
    } finally {
      setCargando(false);                  // se ejecuta siempre
    }
  }

  return { usuarios, cargando, error, cargarUsuarios };
}

export default useCargarUsuarios;
