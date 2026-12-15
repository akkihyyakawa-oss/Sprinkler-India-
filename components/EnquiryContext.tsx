'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useSyncExternalStore,
} from 'react';
import type { IrrigationProduct } from '@/lib/products-data';

export interface EnquiryBasketItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  qty: number;
}

export interface PlannerPrefill {
  cropLabel: string;
  acres: number;
  summaryText: string;
  interestLabel: string;
}

interface EnquiryContextValue {
  items: EnquiryBasketItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: IrrigationProduct) => void;
  addMultipleProducts: (products: IrrigationProduct[]) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, delta: number) => void;
  clearBasket: () => void;
  isInBasket: (id: string) => boolean;
  totalCount: number;
  plannerPrefill: PlannerPrefill | null;
  setPlannerPrefill: (prefill: PlannerPrefill | null) => void;
}

const STORAGE_KEY = 'sprinkler_india_enquiry_basket_v1';
const EMPTY_ITEMS: EnquiryBasketItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: EnquiryBasketItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeBasket(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      notifyListeners();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function getClientSnapshot(): EnquiryBasketItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_ITEMS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): EnquiryBasketItem[] {
  return EMPTY_ITEMS;
}

function writeBasket(next: EnquiryBasketItem[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    cachedParsed = next;
  }
  notifyListeners();
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribeBasket, getClientSnapshot, getServerSnapshot);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [plannerPrefill, setPlannerPrefill] = useState<PlannerPrefill | null>(null);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((product: IrrigationProduct) => {
    const prev = getClientSnapshot();
    const existing = prev.find((i) => i.id === product.id);
    if (existing) {
      writeBasket(prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      writeBasket([
        ...prev,
        {
          id: product.id,
          name: product.name,
          sku: product.sku,
          category: product.category,
          qty: 1,
        },
      ]);
    }
  }, []);

  const addMultipleProducts = useCallback((products: IrrigationProduct[]) => {
    const next = [...getClientSnapshot()];
    for (const product of products) {
      const idx = next.findIndex((i) => i.id === product.id);
      if (idx === -1) {
        next.push({
          id: product.id,
          name: product.name,
          sku: product.sku,
          category: product.category,
          qty: 1,
        });
      }
    }
    writeBasket(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    writeBasket(getClientSnapshot().filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    writeBasket(
      getClientSnapshot()
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const clearBasket = useCallback(() => {
    writeBasket([]);
  }, []);

  const isInBasket = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <EnquiryContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        addMultipleProducts,
        removeItem,
        updateQty,
        clearBasket,
        isInBasket,
        totalCount,
        plannerPrefill,
        setPlannerPrefill,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used inside EnquiryProvider');
  }
  return ctx;
}
