import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Ticket, Users, Activity, HelpCircle, Server, MonitorIcon, ChevronDown, ChevronRight } from 'lucide-react';

export function Sidebar() {
  const [openMesa, setOpenMesa] = useState(true);
  const [openCmdb, setOpenCmdb] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Activity size={28} />
        <span>MetricFlow</span>
      </div>
      <nav className="sidebar-nav">
        
        {/* GRUPO: MESA DE AYUDA */}
        <div className="nav-group">
          <div 
            className="nav-group-header" 
            onClick={() => setOpenMesa(!openMesa)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <HelpCircle size={20} />
              <span style={{ fontWeight: 600 }}>Mesa de Ayuda</span>
            </div>
            {openMesa ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
          
          <div className={`nav-group-content ${openMesa ? 'open' : ''}`}>
            <NavLink to="/" end className="nav-item">
              <LayoutDashboard size={18} />
              Resumen General
            </NavLink>
            <NavLink to="/tickets" className="nav-item">
              <Ticket size={18} />
              Todos los Tickets
            </NavLink>
            <NavLink to="/especialistas" className="nav-item">
              <Users size={18} />
              Especialistas
            </NavLink>
          </div>
        </div>

        {/* GRUPO: CMDB */}
        <div className="nav-group" style={{ marginTop: '0.5rem' }}>
          <div 
            className="nav-group-header" 
            onClick={() => setOpenCmdb(!openCmdb)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Server size={20} />
              <span style={{ fontWeight: 600 }}>CMDB</span>
            </div>
            {openCmdb ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
          
          <div className={`nav-group-content ${openCmdb ? 'open' : ''}`}>
            <NavLink to="/cmdb/laptops" className="nav-item">
              <MonitorIcon size={18} />
              Laptops y Computadoras
            </NavLink>
          </div>
        </div>

      </nav>
    </aside>
  );
}
