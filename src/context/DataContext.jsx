import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../utils/api.js';

const DataContext = createContext(null);

export function normalizeResource(r) {
  const categoryId = r.category_id || r.category || '';
  const categoryLabel = r.categoryLabel || r.category_label || r.category || '';
  return {
    ...r,
    tags: Array.isArray(r.tags) ? r.tags : [],
    isNew: !!(r.isNew ?? r.is_new),
    featured: !!r.featured,
    category: categoryId,
    categoryLabel: categoryLabel,
    pricingDetail: r.pricingDetail || r.pricing_detail || r.pricing || '',
    longDescription: r.longDescription || r.long_description || r.description || '',
    problems: Array.isArray(r.problems) ? r.problems : [],
    notes: Array.isArray(r.notes) ? r.notes : [],
    publishedAt: r.published_at || r.publishedAt || r.date_label || '',
    date: r.date || r.date_label || r.published_at || '',
  };
}

export function DataProvider({ children }) {
  const [resources, setResources] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryData, setCategoryData] = useState({});
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [resR, resC, resCol] = await Promise.allSettled([
        api('/api/resources'),
        api('/api/categories'),
        api('/api/collections'),
      ]);
      if (resR.status === 'fulfilled' && Array.isArray(resR.value.items)) {
        setResources(resR.value.items.map(normalizeResource));
      } else {
        setResources([]);
      }
      if (resC.status === 'fulfilled' && Array.isArray(resC.value.items)) {
        const cats = resC.value.items.map((c) => ({ ...c, id: c.id || c.slug, name: c.name, label: c.name }));
        setCategories(cats);
        const next = {};
        for (const c of cats) { next[c.id] = c; }
        setCategoryData(next);
      } else {
        setCategories([]);
        setCategoryData({});
      }
      if (resCol.status === 'fulfilled' && Array.isArray(resCol.value.items)) {
        setCollections(resCol.value.items);
      } else {
        setCollections([]);
      }
      const anyFailed = [resR,resC,resCol].some(r => r.status === 'rejected');
      if (anyFailed) setError('Could not load data from server.');
    } catch (e) {
      setError('Could not load data from server.');
      setResources([]); setCategories([]); setCollections([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const value = useMemo(() => ({
    resources, categories, categoryData, collections, loading, error, refresh: load,
  }), [resources, categories, categoryData, collections, loading, error]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
