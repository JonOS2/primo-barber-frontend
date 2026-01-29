const API_URL = process.env.REACT_APP_BACKEND_URL;

export async function getServices() {
  const res = await fetch(`${API_URL}/api/services?active=true`);

  if (!res.ok) {
    throw new Error('Erro ao buscar serviços');
  }

  return res.json();
}
