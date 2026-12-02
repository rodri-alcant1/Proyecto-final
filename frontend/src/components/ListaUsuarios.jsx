// COMPONENTE 3: la lista de usuarios.
// Recibe el array por props y solo lo dibuja (imagen, nombre, apellidos y fecha).

// "1990-05-15" -> "15/05/1990" (sin usar Date, para evitar desfases de zona horaria)
function formatearFecha(fecha) {
  if (!fecha) return '';
  const [anio, mes, dia] = fecha.split('-');
  return `${dia}/${mes}/${anio}`;
}

function ListaUsuarios({ usuarios = [] }) {
  // Renderizado condicional: si no hay datos, mostramos un mensaje claro
  if (usuarios.length === 0) {
    return <p className="lista-vacia">Aún no hay usuarios. Pulsa el botón para cargarlos.</p>;
  }

  return (
    <ul className="lista-usuarios">
      {/* map crea un <li> por usuario; key identifica cada elemento */}
      {usuarios.map((u) => (
        <li key={u.id} className="usuario">
          <img
            className="usuario-foto"
            src={u.urlImagen}
            alt={`Foto de ${u.nombre} ${u.apellidos}`}
            width="56"
            height="56"
          />
          <div className="usuario-datos">
            <span className="usuario-nombre">
              {u.nombre} {u.apellidos} 
            </span>
            <span className="usuario-gmail">{u.gmail}</span>
            <span className="usuario-fecha">{formatearFecha(u.fechaNacimiento)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;
