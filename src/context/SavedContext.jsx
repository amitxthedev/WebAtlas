import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const SavedContext = createContext(null);
const KEY = 'webatlas_saved_resources';

function readSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState(readSaved);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const value = useMemo(() => ({
    savedIds,
    isSaved: (id) => savedIds.includes(id),
    toggleSaved: (id) => {
      setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    },
    clearSaved: () => setSavedIds([]),
  }), [savedIds]);

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved must be used within SavedProvider');
  return ctx;
}
