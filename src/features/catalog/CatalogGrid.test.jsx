import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast } from 'react-toastify';
import { CatalogGrid } from './CatalogGrid';
import { renderWithProviders } from '../../test/renderWithProviders';
import { pikachu, charmander } from '../../test/fixtures';
import { WISHLIST_KEY, toWishlistItem } from '../wishlist/wishlistStorage';
import { findPokemonType } from '../../shared/constants/pokemonTypes';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

const activeType = findPokemonType('water');

function renderGrid(onSelectPokemon = vi.fn()) {
  renderWithProviders(
    <CatalogGrid
      pokemons={[pikachu, charmander]}
      isLoading={false}
      error=""
      activeType={activeType}
      onSelectPokemon={onSelectPokemon}
    />
  );
  return onSelectPokemon;
}

describe('CatalogGrid favoritos', () => {
  it('C1: favorita sem abrir o modal e mostra toast', async () => {
    const user = userEvent.setup();
    const onSelect = renderGrid();
    const heart = screen.getByRole('button', { name: 'Favoritar Pikachu' });
    expect(heart).toHaveAttribute('aria-pressed', 'false');

    await user.click(heart);

    expect(heart).toHaveAttribute('aria-pressed', 'true');
    expect(onSelect).not.toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith('Pikachu adicionado à Wishlist!');
  });

  it('C2: desfavorita um favorito existente', async () => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([toWishlistItem(pikachu)]));
    const user = userEvent.setup();
    renderGrid();
    const heart = screen.getByRole('button', { name: 'Favoritar Pikachu' });
    expect(heart).toHaveAttribute('aria-pressed', 'true');

    await user.click(heart);

    expect(heart).toHaveAttribute('aria-pressed', 'false');
    expect(toast.info).toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Favoritar Charmander' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('C13: alterna por teclado sem abrir o modal', async () => {
    const user = userEvent.setup();
    const onSelect = renderGrid();
    const heart = screen.getByRole('button', { name: /Pikachu/ });
    await user.tab();
    expect(screen.getByRole('button', { name: /Favoritar Pikachu/ })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(heart).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard(' ');
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    expect(onSelect).not.toHaveBeenCalled();
  });
});
