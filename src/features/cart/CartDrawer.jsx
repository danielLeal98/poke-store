import { toast } from 'react-toastify';
import { useCart } from './CartContext';
import { confirmPurchase } from '../checkout/confirmPurchase';
import {
  formatCurrency,
  formatName,
  formatPokedexNumber,
} from '../../shared/utils/format';
import {
  fallbackPokemonSrc,
  pokeballSrc,
} from '../../shared/constants/pokemonTypes';

export function CartDrawer({ accent = '#2c7ec9' }) {
  const {
    items,
    total,
    count,
    isOpen,
    openCart,
    closeCart,
    increase,
    decrease,
    clearCart,
  } = useCart();

  function changeQuantity(name, delta) {
    if (delta > 0) {
      increase(name);
      toast.success('Pokémon adicionado!');
      return;
    }
    decrease(name);
    toast.info('Pokémon removido!');
  }

  function finishPurchase() {
    closeCart();
    confirmPurchase({
      total,
      onSuccess() {
        clearCart();
      },
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openCart}
        style={{ backgroundColor: accent }}
        className="fixed right-5 bottom-16 sm:bottom-6 z-20 w-14 h-14 rounded-full shadow-lg hover:brightness-110 active:scale-95 transition flex items-center justify-center cursor-pointer ring-2 ring-white"
        aria-label="Abrir carrinho"
      >
        <img
          src={pokeballSrc}
          alt=""
          className="w-9 h-9 object-contain"
        />
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#fde047] border border-slate-800 text-slate-900 text-[11px] font-extrabold flex items-center justify-center tabular-nums">
          {count}
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Fechar carrinho"
            onClick={closeCart}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[1px] cursor-pointer"
          />

          <aside className="relative z-10 w-full max-w-sm h-full bg-white shadow-2xl flex flex-col">
            <div
              style={{ backgroundColor: accent }}
              className="px-5 py-4 text-white flex items-center justify-between"
            >
              <div>
                <h2 className="text-base font-bold">Seu Carrinho</h2>
                <p className="text-xs text-white/85">
                  {count} {count === 1 ? 'item selecionado' : 'itens selecionados'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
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

            <ul className="flex-1 overflow-y-auto divide-y divide-slate-100 p-3">
              {items.length === 0 && (
                <li className="py-16 text-center text-sm text-slate-500">
                  Seu carrinho ainda está vazio.
                </li>
              )}

              {items.map((pokemon) => (
                <li
                  key={pokemon.id || pokemon.name}
                  className="py-3 px-2 flex items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 p-1">
                    <img
                      src={pokemon.image}
                      alt={pokemon.name}
                      className="w-12 h-12 object-contain"
                      onError={(event) => {
                        event.currentTarget.src =
                          pokemon.sprite || fallbackPokemonSrc;
                      }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {formatName(pokemon.name)}
                    </p>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {formatPokedexNumber(pokemon.id)}
                    </p>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">
                      {formatCurrency(pokemon.price * pokemon.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => changeQuantity(pokemon.name, -1)}
                      className="w-7 h-7 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center justify-center cursor-pointer"
                      aria-label={`Remover ${pokemon.name}`}
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-slate-800 tabular-nums">
                      {pokemon.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(pokemon.name, 1)}
                      className="w-7 h-7 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center justify-center cursor-pointer"
                      aria-label={`Adicionar ${pokemon.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">Valor Total</span>
                <span className="text-lg font-extrabold text-slate-900">
                  {formatCurrency(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={finishPurchase}
                style={{ backgroundColor: accent }}
                className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-sm hover:brightness-110 transition cursor-pointer"
              >
                Finalizar Compra
              </button>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
