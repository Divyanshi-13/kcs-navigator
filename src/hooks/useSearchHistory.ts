import { useState, useEffect } from 'react';
import type { AnalysisResult } from '../types';

export interface SearchHistoryItem {
  id: string;
  timestamp: number;
  caseSummary: string;
  analysis: AnalysisResult;
  recommendationCount: number;
}

const MAX_HISTORY_ITEMS = 20;
const STORAGE_KEY = 'kcs-search-history';

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchHistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addToHistory = (caseSummary: string, analysis: AnalysisResult, recommendationCount: number) => {
    const item: SearchHistoryItem = {
      id: `search-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      caseSummary: caseSummary.slice(0, 200),
      analysis,
      recommendationCount
    };

    setHistory(prev => [item, ...prev].slice(0, MAX_HISTORY_ITEMS));
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory
  };
}
