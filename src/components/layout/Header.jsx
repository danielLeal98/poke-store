import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { useWishlist } from '../../features/wishlist/WishlistContext';
import { logoSrc, POKEMON_TYPES } from '../../shared/constants/pokemonTypes';

export function Header({ activeType, query, onSearch }) {
  const { count, openCart } = useCart();
  const { count: wishlistCount, openWishlist } = useWishlist();
  const wishlistLabel =
    wishlistCount === 0
      ? 'Abrir Wishlist (vazia)'
      : `Abrir Wishlist (${wishlistCount} ${wishlistCount === 1 ? 'item' : 'itens'})`;
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function selectCategory(slug) {
    setMenuOpen(false);
    navigate(`/${slug}`);
  }

  return (
    <header className="sticky top-0 z-30 bg-[#2b3746] text-white border-b border-slate-700/70 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-3">
        {/* Left: Brand + Categories */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer focus:outline-none shrink-0"
            aria-label="Ir para o início da PokéStore"
          >
            <img
              src={logoSrc}
              alt="PokéStore"
              className="h-8 sm:h-9 w-auto object-contain drop-shadow"
            />
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 bg-[#374658] hover:bg-[#425368] text-slate-100 text-xs sm:text-sm font-medium px-3 py-2 rounded-lg border border-slate-600/60 transition cursor-pointer"
              aria-expanded={menuOpen}
            >
              <svg
                className="w-4 h-4 text-slate-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
              <span>Categorias</span>
              <svg
                className={`w-3.5 h-3.5 text-slate-300 transition-transform ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-white text-slate-800 rounded-xl shadow-xl border border-slate-200 p-2 grid grid-cols-2 gap-1 z-40">
                {POKEMON_TYPES.map((type) => {
                  const isActive = activeType?.slug === type.slug;
                  return (
                    <button
                      key={type.slug}
                      type="button"
                      onClick={() => selectCategory(type.slug)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-left transition cursor-pointer ${
                        isActive
                          ? 'bg-slate-100 text-slate-900 font-semibold ring-1 ring-slate-300'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: type.color }}
                      >
                        <img
                          src={type.iconSrc}
                          alt=""
                          className="w-3 h-3 object-contain brightness-0 invert"
                        />
                      </span>
                      <span className="truncate">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Search */}
        <div className="order-3 md:order-2 w-full md:flex-1 md:max-w-xl relative">
          <svg
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Busque aqui seu Pokémon, #número ou tipo..."
            className="w-full bg-[#3a4859] hover:bg-[#415164] focus:bg-[#46576c] text-sm text-white placeholder-slate-400 rounded-lg pl-10 pr-4 py-2 border border-slate-600/60 focus:border-sky-400/80 focus:outline-none transition"
            aria-label="Buscar Pokémon"
          />
        </div>

        {/* Right: Cart & Profile */}
        <div className="order-2 md:order-3 flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 bg-[#374658] hover:bg-[#425368] text-slate-100 text-sm font-semibold px-3.5 py-2 rounded-lg border border-slate-600/60 transition cursor-pointer"
            aria-label="Abrir carrinho"
          >
            <div className="relative">
              <svg
                className="w-5 h-5 text-slate-100"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-2 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-[#374658]" />
              )}
            </div>
            <span className="tabular-nums">({count})</span>
          </button>

          <button
            type="button"
            onClick={openWishlist}
            className="relative w-9 h-9 rounded-lg bg-[#374658] hover:bg-[#425368] border border-slate-600/60 flex items-center justify-center text-slate-200 transition cursor-pointer"
            title="Wishlist"
            aria-label={wishlistLabel}
          >
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            {wishlistCount > 0 && (
              <span
                data-testid="wishlist-badge"
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate(`/${activeType?.slug || 'water'}`)}
            className="w-9 h-9 rounded-lg bg-[#374658] hover:bg-[#425368] border border-slate-600/60 flex items-center justify-center text-slate-200 transition cursor-pointer"
            title="Treinador PokéStore"
            aria-label="Perfil do treinador"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
