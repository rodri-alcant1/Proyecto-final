// Componente principal: une el hook de carga, el botón y la lista.
import useCargarUsuarios from '../hooks/useCargarUsuarios';
import BotonCargar from './BotonCargar';
import ListaUsuarios from './ListaUsuarios';

function Usuarios() {
  const { usuarios, cargando, error, cargarUsuarios } = useCargarUsuarios();

  return (
    <section className="usuarios">
      <h1>Listado de usuarios</h1>

      {/* Al hacer clic se lanza el GET a la API */}
      <BotonCargar onClick={cargarUsuarios} cargando={cargando} />

      {error && (
        <p className="mensaje-error" role="alert">
          No se han podido cargar los usuarios: {error.message}
        </p>
      )}

      <div aria-live="polite">
        <ListaUsuarios usuarios={usuarios} />
      </div>
    </section>
  );
}

export default Usuarios;
