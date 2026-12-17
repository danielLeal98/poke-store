import { toast } from 'react-toastify';
import { useWishlist } from './WishlistContext';
import { formatName } from '../../shared/utils/format';

const SIZES = {
  sm: 'w-8 h-8',
  md: 'w-9 h-9',
};

export function FavoriteButton({ pokemon, size = 'sm', className = '' }) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const favorite = isFavorite(pokemon.id);
  const displayName = formatName(pokemon.name);

  function handleClick(event) {
    event.stopPropagation();
    toggleFavorite(pokemon);
    if (favorite) {
      toast.info(`${displayName} removido da Wishlist.`);
    } else {
      toast.success(`${displayName} adicionado à Wishlist!`);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Favoritar ${displayName}`}
      aria-pressed={favorite}
      title={favorite ? 'Remover da Wishlist' : 'Adicionar à Wishlist'}
      className={`${SIZES[size] || SIZES.sm} rounded-full bg-white/90 hover:bg-white shadow-xs flex items-center justify-center transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${className}`}
    >
      <svg
        aria-hidden="true"
        className={`w-5 h-5 ${
          favorite ? 'text-rose-500 fill-current' : 'text-slate-500'
        }`}
        fill={favorite ? 'currentColor' : 'none'}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  );
}
