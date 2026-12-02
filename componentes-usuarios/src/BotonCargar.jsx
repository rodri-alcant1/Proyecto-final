// COMPONENTE 2: el botón de acción.
// Solo dibuja el botón y, al hacer clic, ejecuta la función que le llega por props.
// Las props tienen valores por defecto (Capítulo 6).
function BotonCargar({
  onClick,
  texto = 'Mostrar usuarios',
  textoCargando = 'Cargando...',
  cargando = false
}) {
  return (
    <button
      type="button"
      className="boton-cargar"
      onClick={onClick}
      disabled={cargando}
    >
      {cargando ? textoCargando : texto}
    </button>
  );
}

export default BotonCargar;
