import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "hybreedx-cart";
const LIBRARY_KEY = "hybreedx-library";
const PURCHASES_KEY = "hybreedx-purchases";

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable, everything still works for this visit
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load(CART_KEY, []));
  const [library, setLibrary] = useState(() => load(LIBRARY_KEY, []));
  const [purchases, setPurchases] = useState(() => load(PURCHASES_KEY, {}));

  useEffect(() => save(CART_KEY, items), [items]);
  useEffect(() => save(LIBRARY_KEY, library), [library]);
  useEffect(() => save(PURCHASES_KEY, purchases), [purchases]);

  const hasPack = (id) => library.includes(id) || id in purchases;
  const isInCart = (id) => items.some((i) => i.id === id);

  const addItem = (product) => {
    if (hasPack(product.id)) return;
    setItems((current) =>
      current.some((i) => i.id === product.id)
        ? current
        : [
            ...current,
            {
              id: product.id,
              name: product.name,
              type: product.type,
              price: product.price,
            },
          ],
    );
  };

  const removeItem = (id) => {
    setItems((current) => current.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const claimFree = () => {
    const freeIds = items.filter((i) => i.price === 0).map((i) => i.id);
    setLibrary((current) => [...new Set([...current, ...freeIds])]);
    setItems((current) => current.filter((i) => i.price > 0));
  };

  const savePurchases = (map, reference) => {
    setPurchases((current) => {
      const next = { ...current };
      Object.keys(map).forEach((id) => {
        next[id] = { ...map[id], reference };
      });
      return next;
    });
    setItems((current) => current.filter((i) => !(i.id in map)));
  };

  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        library,
        purchases,
        addItem,
        removeItem,
        clearCart,
        claimFree,
        savePurchases,
        hasPack,
        isInCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}
