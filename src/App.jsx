import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Activity } from 'lucide-react';
import './App.css';
import { useTickets } from './hooks/useTickets';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { TicketsTable } from './features/tickets/TicketsTable';
import { SpecialistsDashboard } from './features/specialists/SpecialistsDashboard';
import { CmdbLaptops } from './features/cmdb/CmdbLaptops';

function App() {
  const { tickets, loading } = useTickets();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Activity className="animate-spin" size={48} />
        <h2>Conectando con la API y construyendo tu Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <Routes>
          <Route path="/" element={<Dashboard tickets={tickets} />} />
          <Route path="/tickets" element={<TicketsTable tickets={tickets} />} />
          <Route path="/especialistas" element={<SpecialistsDashboard tickets={tickets} />} />
          <Route path="/cmdb/laptops" element={<CmdbLaptops />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
