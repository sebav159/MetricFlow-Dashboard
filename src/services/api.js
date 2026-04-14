export const fetchTickets = async () => {
  const response = await fetch('https://sheetdb.io/api/v1/dryzm309flqmh');
  if (!response.ok) {
    throw new Error('Error en la API de SheetDB');
  }
  return response.json();
};
