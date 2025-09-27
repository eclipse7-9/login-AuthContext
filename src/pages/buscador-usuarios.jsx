import { useEffect, useState, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import SearchInput from '../components/SearchInput';
import axios from 'axios';
import './Dashboard.css';

export default function Dashboard() {
  const { logout } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [paginaActual, setPaginaActual] = useState(1);
  const filasPorPagina = 5;
  const timeoutRef = useRef(null);

  // Obtener usuarios del backend
  const obtenerUsuarios = async () => {
    try {
      const res = await axios.get('http://localhost:3001/usuarios');
      setUsuarios(res.data);
      setFiltrados(res.data);
    } catch {
      // Error al cargar usuarios
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  // Filtrado con delay
  const filtrarUsuarios = useCallback(
    (query) => {
      setCargando(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        if (query.trim() === '') {
          setFiltrados(usuarios);
        } else {
          const q = query.trim().toLowerCase();
          const resultados = usuarios.filter((u) =>
            [u.nombre, u.apellidos, u.perfil, u.intereses, u.correo].some(
              (campo) => String(campo).toLowerCase().includes(q)
            )
          );
          setFiltrados(resultados);
        }
        setCargando(false);
        setPaginaActual(1); // Reiniciar página al buscar
      }, 300);
    },
    [usuarios]
  );

  // Paginación
  const indexUltimo = paginaActual * filasPorPagina;
  const indexPrimero = indexUltimo - filasPorPagina;
  const usuariosPaginados = filtrados.slice(indexPrimero, indexUltimo);
  const totalPaginas = Math.ceil(filtrados.length / filasPorPagina);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">BUSCADOR DE USUARIOS</h1>
        <button className="logout-btn" onClick={logout}>Cerrar sesión</button>
      </div>

      <div className="search-wrapper">
        <SearchInput onSearch={filtrarUsuarios} className="search-input" />
      </div>

      {cargando && (
        <div className="spinner-wrapper">
          <div className="spinner"></div>
        </div>
      )}

      {!cargando && Array.isArray(filtrados) && (
        <>
          <div className="card-grid">
            {usuariosPaginados.map((usuario) => (
              <Card key={usuario.id} usuario={usuario} className="card-item" />
            ))}
          </div>

          <div className="pagination">
            {Array.from({ length: totalPaginas }, (_, i) => (
              <button
                key={i + 1}
                className={`page-btn ${paginaActual === i + 1 ? 'active' : ''}`}
                onClick={() => setPaginaActual(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="page-btn"
              onClick={() =>
                setPaginaActual((prev) => Math.min(prev + 1, totalPaginas))
              }
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}
