import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@consulta-cep:history';
const HISTORY_LIMIT = 10;

export async function loadHistory() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function persist(items) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

export async function addHistoryEntry(entry) {
  const current = await loadHistory();
  const next = [
    { ...entry, savedAt: new Date().toISOString() },
    ...current.filter((item) => item.cep !== entry.cep),
  ].slice(0, HISTORY_LIMIT);

  await persist(next);
  return next;
}

export async function clearHistory() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

export { HISTORY_LIMIT, STORAGE_KEY };
