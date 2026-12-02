import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "hybreedx-cart";
const LIBRARY_KEY = "hybreedx-library";

function loadList(key) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable, everything still works for this visit
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadList(CART_KEY));
  const [library, setLibrary] = useState(() => loadList(LIBRARY_KEY));

  useEffect(() => saveList(CART_KEY, items), [items]);
  useEffect(() => saveList(LIBRARY_KEY, library), [library]);

  const hasPack = (id) => library.includes(id);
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

  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        library,
        addItem,
        removeItem,
        clearCart,
        claimFree,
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
