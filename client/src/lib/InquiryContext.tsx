import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type InquiryItem = {
  id: string;
  title: string;
  note?: string;
  image?: string;
};

type InquiryContextValue = {
  items: InquiryItem[];
  itemCount: number;
  addItem: (item: InquiryItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  hasItem: (id: string) => boolean;
};

const STORAGE_KEY = "albaraka-inquiry-items";
const InquiryContext = createContext<InquiryContextValue | null>(null);

function readStoredItems(): InquiryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>(readStoredItems);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<InquiryContextValue>(() => {
    return {
      items,
      itemCount: items.length,
      addItem: item => {
        setItems(current => {
          if (current.some(existing => existing.id === item.id)) return current;
          return [...current, item];
        });
      },
      removeItem: id => {
        setItems(current => current.filter(item => item.id !== id));
      },
      clearItems: () => setItems([]),
      hasItem: id => items.some(item => item.id === id),
    };
  }, [items]);

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) throw new Error("useInquiry must be used within InquiryProvider");
  return context;
}
