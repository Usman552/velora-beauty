"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { getProductById, variantPrice } from "@/lib/products";

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

interface State {
  lines: CartLine[];
  wishlist: string[];
  hydrated: boolean;
}

type Action =
  | { type: "hydrate"; lines: CartLine[]; wishlist: string[] }
  | { type: "add"; line: CartLine }
  | { type: "setQty"; productId: string; variantId: string; quantity: number }
  | { type: "remove"; productId: string; variantId: string }
  | { type: "clear" }
  | { type: "toggleWish"; productId: string };

const STORAGE_KEY = "velora-shop-v1";
const MAX_QTY = 10;

const same = (a: CartLine, productId: string, variantId: string) =>
  a.productId === productId && a.variantId === variantId;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { lines: action.lines, wishlist: action.wishlist, hydrated: true };
    case "add": {
      const existing = state.lines.find((l) =>
        same(l, action.line.productId, action.line.variantId),
      );
      const lines = existing
        ? state.lines.map((l) =>
            l === existing
              ? {
                  ...l,
                  quantity: Math.min(MAX_QTY, l.quantity + action.line.quantity),
                }
              : l,
          )
        : [
            ...state.lines,
            { ...action.line, quantity: Math.min(MAX_QTY, action.line.quantity) },
          ];
      return { ...state, lines };
    }
    case "setQty":
      return {
        ...state,
        lines:
          action.quantity <= 0
            ? state.lines.filter(
                (l) => !same(l, action.productId, action.variantId),
              )
            : state.lines.map((l) =>
                same(l, action.productId, action.variantId)
                  ? { ...l, quantity: Math.min(MAX_QTY, action.quantity) }
                  : l,
              ),
      };
    case "remove":
      return {
        ...state,
        lines: state.lines.filter(
          (l) => !same(l, action.productId, action.variantId),
        ),
      };
    case "clear":
      return { ...state, lines: [] };
    case "toggleWish":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
  }
}

interface ShopContextValue {
  lines: CartLine[];
  wishlist: string[];
  hydrated: boolean;
  itemCount: number;
  subtotal: number;
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (productId: string, variantId: string, quantity?: number) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function readStorage(): { lines: CartLine[]; wishlist: string[] } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lines: [], wishlist: [] };
    const data = JSON.parse(raw) as Partial<{
      lines: CartLine[];
      wishlist: string[];
    }>;
    // Drop anything that no longer exists in the catalogue.
    const lines = (data.lines ?? []).filter(
      (l) =>
        typeof l.quantity === "number" &&
        l.quantity > 0 &&
        getProductById(l.productId)?.variants.some((v) => v.id === l.variantId),
    );
    const wishlist = (data.wishlist ?? []).filter((id) => getProductById(id));
    return { lines, wishlist };
  } catch {
    return { lines: [], wishlist: [] };
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    lines: [],
    wishlist: [],
    hydrated: false,
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const { lines, wishlist } = readStorage();
    dispatch({ type: "hydrate", lines, wishlist });

    // Keep tabs in sync.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next = readStorage();
      dispatch({ type: "hydrate", ...next });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lines: state.lines, wishlist: state.wishlist }),
      );
    } catch {
      /* storage unavailable (private mode); cart still works in-memory */
    }
  }, [state.lines, state.wishlist, state.hydrated]);

  const addToCart = useCallback(
    (productId: string, variantId: string, quantity = 1) => {
      dispatch({ type: "add", line: { productId, variantId, quantity } });
      setCartOpen(true);
    },
    [],
  );

  const value = useMemo<ShopContextValue>(() => {
    const itemCount = state.lines.reduce((n, l) => n + l.quantity, 0);
    const subtotal = state.lines.reduce((sum, l) => {
      const p = getProductById(l.productId);
      return p ? sum + variantPrice(p, l.variantId) * l.quantity : sum;
    }, 0);
    return {
      lines: state.lines,
      wishlist: state.wishlist,
      hydrated: state.hydrated,
      itemCount,
      subtotal,
      cartOpen,
      searchOpen,
      setCartOpen,
      setSearchOpen,
      addToCart,
      setQuantity: (productId, variantId, quantity) =>
        dispatch({ type: "setQty", productId, variantId, quantity }),
      removeFromCart: (productId, variantId) =>
        dispatch({ type: "remove", productId, variantId }),
      clearCart: () => dispatch({ type: "clear" }),
      toggleWishlist: (productId) => dispatch({ type: "toggleWish", productId }),
      isWished: (productId) => state.wishlist.includes(productId),
    };
  }, [state, cartOpen, searchOpen, addToCart]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}

export { MAX_QTY };
