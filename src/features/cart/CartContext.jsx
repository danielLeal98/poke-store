import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_KEY = 'pokestore.cart';
const LEGACY_CART_KEY = 'shoppingCart';
const CartContext = createContext(null);

function readStoredCart() {
  try {
    const current = localStorage.getItem(CART_KEY);
    const legacy = localStorage.getItem(LEGACY_CART_KEY);
    const parsed = JSON.parse(current || legacy || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function withQuantity(items, name, delta) {
  return items
    .map((item) =>
      item.name === name ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    localStorage.removeItem(LEGACY_CART_KEY);
    localStorage.removeItem('totalShoppingCart');
  }, [items]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      total,
      count,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addPokemon(pokemon) {
        setItems((current) => {
          const existing = current.find((item) => item.name === pokemon.name);
          if (!existing) {
            return [...current, { ...pokemon, quantity: 1 }];
          }
          return withQuantity(current, pokemon.name, 1);
        });
      },
      increase(name) {
        setItems((current) => withQuantity(current, name, 1));
      },
      decrease(name) {
        setItems((current) => withQuantity(current, name, -1));
      },
      clearCart() {
        setItems([]);
      },
    }),
    [items, total, count, isOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart precisa estar dentro de CartProvider');
  }
  return context;
}
