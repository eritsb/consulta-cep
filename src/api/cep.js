const BASE_URL = 'https://viacep.com.br/ws';

export function onlyDigits(value) {
  return String(value ?? '').replace(/\D/g, '');
}

export function formatCep(value) {
  const digits = onlyDigits(value).slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export async function fetchCep(cep, { signal } = {}) {
  const digits = onlyDigits(cep);

  if (digits.length !== 8) {
    throw new Error('Digite um CEP com 8 dígitos.');
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}/${digits}/json/`, { signal });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new Error('Falha de conexão. Verifique sua internet e tente novamente.');
  }

  if (!response.ok) {
    throw new Error('A consulta falhou. Tente novamente em instantes.');
  }

  const data = await response.json();

  if (data.erro) {
    throw new Error('CEP não encontrado. Confira os números digitados.');
  }

  return data;
}
