'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { PortfolioContent } from '@/lib/content';
import { defaultContent } from '@/lib/content';

type ContentContextValue = {
  content: PortfolioContent;
  updateContent: (updater: (prev: PortfolioContent) => PortfolioContent) => void;
  resetContent: () => void;
  importContent: (raw: PortfolioContent) => void;
};

const STORAGE_KEY = 'agentic-portfolio-content';

const ContentContext = createContext<ContentContextValue | null>(null);

type Props = {
  children: ReactNode;
};

export function ContentProvider({ children }: Props) {
  const [content, setContent] = useState<PortfolioContent>(defaultContent);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioContent;
        setContent({ ...parsed });
      }
    } catch (error) {
      console.error('Failed to restore portfolio content', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (error) {
      console.error('Failed to persist portfolio content', error);
    }
  }, [content]);

  const value = useMemo<ContentContextValue>(
    () => ({
      content,
      updateContent: (updater) => {
        setContent((prev) => {
          const updated = updater(prev);
          return { ...updated };
        });
      },
      resetContent: () => {
        setContent(defaultContent);
      },
      importContent: (raw) => {
        setContent({ ...raw });
      },
    }),
    [content],
  );

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
}

export function usePortfolioContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('usePortfolioContent must be used within ContentProvider');
  }
  return ctx;
}
