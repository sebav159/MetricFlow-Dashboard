import React from 'react';
import { Moon, Sun } from 'lucide-react';

export function Header({ theme, toggleTheme }) {
  return (
    <header className="top-header">
      <div className="header-title">Panel de TI</div>
      <div className="header-user">
        
        <button 
          onClick={toggleTheme} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', padding: '0.25rem' }}
          title={theme === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} color="#FBBF24" />}
        </button>

        <div className="avatar">CG</div>
        <span>Cristian Guevara</span>
      </div>
    </header>
  );
}
