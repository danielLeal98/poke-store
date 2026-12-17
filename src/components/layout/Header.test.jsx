import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Header } from './Header';
import { useWishlist } from '../../features/wishlist/WishlistContext';
import { renderWithProviders } from '../../test/renderWithProviders';
import { pikachu, charmander } from '../../test/fixtures';
import { WISHLIST_KEY, toWishlistItem } from '../../features/wishlist/wishlistStorage';
import { findPokemonType } from '../../shared/constants/pokemonTypes';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

const activeType = findPokemonType('water');

function OpenState() {
  const { isOpen } = useWishlist();
  return <p data-testid="open">{String(isOpen)}</p>;
}

function renderHeader() {
  renderWithProviders(
    <>
      <Header activeType={activeType} query="" onSearch={() => {}} />
      <OpenState />
    </>
  );
}

describe('Header Wishlist', () => {
  it('C8: vazia, sem badge', () => {
    renderHeader();
    const button = screen.getByRole('button', { name: 'Abrir Wishlist (vazia)' });
    expect(button).toBeInTheDocument();
    expect(button.querySelector('[data-testid="wishlist-badge"]')).toBeNull();
  });

  it('C5: 2 itens mostram label e badge; clique abre', async () => {
    localStorage.setItem(
      WISHLIST_KEY,
      JSON.stringify([toWishlistItem(pikachu), toWishlistItem(charmander)])
    );
    const user = userEvent.setup();
    renderHeader();
    const button = screen.getByRole('button', { name: 'Abrir Wishlist (2 itens)' });
    expect(screen.getByTestId('wishlist-badge')).toHaveTextContent('2');
    await user.click(button);
    expect(screen.getByTestId('open')).toHaveTextContent('true');
  });

  it('usa singular para 1 item', () => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([toWishlistItem(pikachu)]));
    renderHeader();
    expect(screen.getByRole('button', { name: 'Abrir Wishlist (1 item)' })).toBeInTheDocument();
  });
});
