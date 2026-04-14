import React, { useState, useMemo } from 'react';
import './TicketsTable.css';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export function TicketsTable({ tickets }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 15;

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const searchStr = searchTerm.toLowerCase();
      return (
        ticket['NRO. TICKET']?.toLowerCase().includes(searchStr) ||
        ticket['CLIENTE FINAL']?.toLowerCase().includes(searchStr) ||
        ticket['ESPECIALISTA']?.toLowerCase().includes(searchStr) ||
        ticket['AREA']?.toLowerCase().includes(searchStr)
      );
    });
  }, [tickets, searchTerm]);

  const totalPages = Math.ceil(filteredTickets.length / ITEMS_PER_PAGE) || 1;
  const paginatedTickets = filteredTickets.slice(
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

  return (
    <div className="dashboard-wrapper">
      <div className="table-card fade-in">
        <div className="table-header">
          <div className="header-info">
            <h2>Todos los Tickets</h2>
            <span className="ticket-count">{filteredTickets.length} registros</span>
          </div>
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Buscar tickets..." 
              value={searchTerm}
              onChange={onSearchChange}
              className="search-input"
            />
          </div>
        </div>
        
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Nr. Ticket</th>
                <th>Estado</th>
                <th>Categoría</th>
                <th>Subcategoría</th>
                <th>Cliente Final</th>
                <th>Área y Sede</th>
                <th>Grupo Esp.</th>
                <th>Tipo Caso</th>
                <th>Tipo Reg.</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTickets.length > 0 ? (
                paginatedTickets.map((t, idx) => (
                  <tr key={idx} className="table-row">
                    <td className="font-medium ticket-id">{t['NRO. TICKET'] || '-'}</td>
                    <td>
                      <span className={`status-badge ${(t['ESTADO'] || '').toLowerCase()}`}>
                        {t['ESTADO'] || '-'}
                      </span>
                    </td>
                    <td className="truncate-text" title={t['CATEGORIA']}>{t['CATEGORIA'] || '-'}</td>
                    <td className="truncate-text" title={t['Categoria-2']}>{t['Categoria-2'] || '-'}</td>
                    <td className="client-name">{t['CLIENTE FINAL'] || '-'}</td>
                    <td className="area-sede">
                      <div className="area">{t['AREA'] || '-'}</div>
                      <div className="sede">{t['SEDE USUARIO'] || '-'}</div>
                    </td>
                    <td>{t['GRUPO ESPECIALISTA'] || '-'}</td>
                    <td>
                      <span className="case-type">{t['TIPO DE CASO'] || '-'}</span>
                    </td>
                    <td>{t['TIPO DE REGISTRO'] || '-'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-data">No se encontraron tickets con ese criterio</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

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
      </div>
    </div>
  );
}
