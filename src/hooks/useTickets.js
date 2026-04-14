import { useState, useEffect } from 'react';
import { fetchTickets } from '../services/api';

export function useTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTickets()
      .then(data => {
        setTickets(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching API:', err);
        setLoading(false);
      });
  }, []);

  return { tickets, loading };
}
