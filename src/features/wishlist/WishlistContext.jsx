import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { toast } from 'react-toastify';
import {
  WISHLIST_KEY,
  parseWishlist,
  readWishlistRaw,
  toWishlistItem,
  writeWishlist,
} from './wishlistStorage';

const WishlistContext = createContext(null);

const STORAGE_WARNING =
  'Não foi possível salvar sua Wishlist neste navegador. Ela ficará disponível apenas nesta sessão.';

export function WishlistProvider({ children }) {
  // Último valor serializado conhecido (lido ou gravado); evita regravar e eco entre abas.
  const lastSerializedRef = useRef('[]');
  const warnedRef = useRef(false);

  const [items, setItems] = useState(() => {
    const raw = readWishlistRaw();
    lastSerializedRef.current = raw ?? '[]';
    return parseWishlist(raw);
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const serialized = JSON.stringify(items);
    if (serialized === lastSerializedRef.current) return;
    lastSerializedRef.current = serialized;
    if (!writeWishlist(items) && !warnedRef.current) {
      warnedRef.current = true;
      toast.warning(STORAGE_WARNING);
    }
  }, [items]);

  useEffect(() => {
    function applyExternal(next) {
      lastSerializedRef.current = JSON.stringify(next);
      setItems(next);
    }

    function onStorage(event) {
      if (event.storageArea && event.storageArea !== window.localStorage) return;
      if (event.key === null) {
        applyExternal([]);
      } else if (event.key === WISHLIST_KEY) {
        applyExternal(parseWishlist(event.newValue));
      }
    }

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const favoriteIds = useMemo(
    () => new Set(items.map((item) => item.id)),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      isOpen,
      openWishlist: () => setIsOpen(true),
      closeWishlist: () => setIsOpen(false),
      isFavorite: (id) => favoriteIds.has(String(id)),
      addFavorite(pokemon) {
        const item = toWishlistItem(pokemon);
        if (!item) return;
        setItems((current) =>
          current.some((entry) => entry.id === item.id)
            ? current
            : [...current, item]
        );
      },
      removeFavorite(id) {
        const key = String(id);
        setItems((current) => current.filter((entry) => entry.id !== key));
      },
      toggleFavorite(pokemon) {
        const item = toWishlistItem(pokemon);
        if (!item) return;
        setItems((current) =>
          current.some((entry) => entry.id === item.id)
            ? current.filter((entry) => entry.id !== item.id)
            : [...current, item]
        );
      },
    }),
    [items, isOpen, favoriteIds]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist precisa estar dentro de WishlistProvider');
  }
  return context;
}
