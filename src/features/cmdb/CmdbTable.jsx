import { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export function CmdbTable({ data }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 15;

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const searchStr = searchTerm.toLowerCase();
      return (
        item['HOSTNAME']?.toLowerCase().includes(searchStr) ||
        item['COLABORADOR RESPONSABLE']?.toLowerCase().includes(searchStr) ||
        item['MARCA']?.toLowerCase().includes(searchStr) ||
        item['SERIE']?.toLowerCase().includes(searchStr)
      );
    });
  }, [data, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const onSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  if (!data || data.length === 0) return null;

  return (
    <div className="card table-card fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="table-header">
        <div className="header-info">
          <h2>Inventario General de Dispositivos</h2>
          <span className="ticket-count">{filteredData.length} registros</span>
        </div>
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Buscar por hostname, colaborador, serie..." 
            value={searchTerm}
            onChange={onSearchChange}
            className="search-input"
          />
        </div>
      </div>
      
      <div className="table-responsive">
        <table className="custom-table cmdb-table">
          <thead>
            <tr>
              <th>Hostname</th>
              <th>Responsable</th>
              <th>Marca</th>
              <th>Modelo & Serie</th>
              <th>Hardware (RAM / Disco)</th>
              <th>Estado</th>
              <th>Disponibilidad</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, idx) => (
              <tr key={idx} className="table-row">
                <td className="font-medium text-primary">{item['HOSTNAME'] || '-'}</td>
                <td className="truncate-text" title={item['COLABORADOR RESPONSABLE']}>
                  {item['COLABORADOR RESPONSABLE'] || '-'}
                </td>
                <td className="font-medium">{item['MARCA'] || '-'}</td>
                <td>
                  <div className="text-secondary">{item['MODELO'] || '-'}</div>
                  <div className="text-micro font-mono">SN: {item['SERIE'] || '-'}</div>
                </td>
                <td>
                  <span className="hw-badge">{item['RAM'] || '-'}</span> 
                  <span className="hw-badge ml-1">{item['Disco Duro'] || '-'}</span>
                </td>
                <td>
                  <span className={`status-badge ${(item['ESTADO (TECNOLOGICO)'] || '').toLowerCase()}`}>
                    {item['ESTADO (TECNOLOGICO)'] || '-'}
                  </span>
                </td>
                <td>
                  <span className={`avail-badge ${(item['DISPONIBILIDAD DEL EQUIPO'] || '').toLowerCase().replace(/ /g, '-')}`}>
                    {item['DISPONIBILIDAD DEL EQUIPO'] || '-'}
                  </span>
                </td>
              </tr>
            ))}
            {paginatedData.length === 0 && (
               <tr>
                 <td colSpan="7" className="text-center p-4">No se encontraron resultados</td>
               </tr>
            )}
          </tbody>
        </table>
      </div>

      {filteredData.length > 0 && (
        <div className="pagination">
          <span className="page-info">Página {currentPage} de {totalPages}</span>
          <div className="pagination-controls">
            <button 
              className="page-btn" 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              className="page-btn" 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
