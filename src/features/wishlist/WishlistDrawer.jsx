import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useCart } from '../cart/CartContext';
import { useWishlist } from './WishlistContext';
import {
  formatCurrency,
  formatName,
  formatPokedexNumber,
} from '../../shared/utils/format';
import { fallbackPokemonSrc } from '../../shared/constants/pokemonTypes';

export function WishlistDrawer({ accent = '#2c7ec9' }) {
  const { items, count, isOpen, closeWishlist, removeFavorite } = useWishlist();
  const { addPokemon } = useCart();

  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') closeWishlist();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeWishlist]);

  if (!isOpen) return null;

  function addToCart(item) {
    addPokemon(item);
    toast.success(`${formatName(item.name)} adicionado ao carrinho!`);
  }

  function remove(item) {
    removeFavorite(item.id);
    toast.info(`${formatName(item.name)} removido da Wishlist.`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <button
        type="button"
        aria-label="Fechar Wishlist"
        onClick={closeWishlist}
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px] cursor-pointer"
      />

      <aside className="relative z-10 w-full max-w-sm h-full bg-white shadow-2xl flex flex-col">
        <div
          style={{ backgroundColor: accent }}
          className="px-5 py-4 text-white flex items-center justify-between"
        >
          <div>
            <h2 id="wishlist-drawer-title" className="text-base font-bold">
              Sua Wishlist
            </h2>
            <p className="text-xs text-white/85">
              {count} {count === 1 ? 'favorito' : 'favoritos'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            className="p-1.5 rounded-lg hover:bg-white/20 transition cursor-pointer"
            aria-label="Fechar"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 py-16 px-6 text-center">
            <p className="text-sm font-bold text-slate-700">
              Sua Wishlist está vazia
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Toque no coração dos Pokémon no catálogo para salvá-los aqui.
            </p>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto divide-y divide-slate-100 p-3">
            {items.map((item) => {
              const displayName = formatName(item.name);
              return (
                <li key={item.id} className="py-3 px-2 flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 p-1">
                    <img
                      src={item.image}
                      alt={displayName}
                      className="w-12 h-12 object-contain"
                      onError={(event) => {
                        event.currentTarget.src =
                          item.sprite || fallbackPokemonSrc;
                      }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {displayName}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {formatPokedexNumber(item.id)}
                    </p>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">
                      {formatCurrency(item.price)}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      aria-label={`Adicionar ${displayName} ao carrinho`}
                      style={{ backgroundColor: accent }}
                      className="px-2.5 py-1.5 rounded-lg text-white text-[11px] font-semibold hover:brightness-110 transition cursor-pointer"
                    >
                      Ao carrinho
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item)}
                      aria-label={`Remover ${displayName} da Wishlist`}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold transition cursor-pointer"
                    >
                      Remover
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </aside>
    </div>
  );
}
