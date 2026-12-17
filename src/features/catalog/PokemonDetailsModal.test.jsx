import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PokemonDetailsModal } from './PokemonDetailsModal';
import { renderWithProviders } from '../../test/renderWithProviders';
import { charmander } from '../../test/fixtures';
import { WISHLIST_KEY, toWishlistItem } from '../wishlist/wishlistStorage';
import { getPokemonDetails } from '../../services/pokeapi';
import { findPokemonType } from '../../shared/constants/pokemonTypes';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));
vi.mock('../../services/pokeapi', () => ({ getPokemonDetails: vi.fn() }));

const activeType = findPokemonType('water');
const details = {
  types: ['fire'],
  description: 'desc',
  height: 6,
  weight: 85,
  category: 'Lizard',
  stats: { hp: 39, attack: 52, defense: 43 },
};

function renderModal() {
  renderWithProviders(
    <PokemonDetailsModal pokemon={charmander} activeType={activeType} onClose={vi.fn()} />
  );
}

describe('PokemonDetailsModal favoritos', () => {
  it('C3: favorita pelo modal', async () => {
    getPokemonDetails.mockResolvedValue(details);
    const user = userEvent.setup();
    renderModal();
    const heart = screen.getByRole('button', { name: 'Favoritar Charmander' });
    expect(heart).toHaveAttribute('aria-pressed', 'false');
    await user.click(heart);
    expect(heart).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(localStorage.getItem(WISHLIST_KEY))).toHaveLength(1);
    await screen.findByText('desc');
  });

  it('C4: reflete estado prévio', async () => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([toWishlistItem(charmander)]));
    getPokemonDetails.mockResolvedValue(details);
    renderModal();
    expect(screen.getByRole('button', { name: 'Favoritar Charmander' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await screen.findByText('desc');
  });

  it('funciona quando getPokemonDetails rejeita', async () => {
    getPokemonDetails.mockRejectedValue(new Error('falhou'));
    const user = userEvent.setup();
    renderModal();
    await screen.findByText('falhou');
    const heart = screen.getByRole('button', { name: 'Favoritar Charmander' });
    await user.click(heart);
    expect(heart).toHaveAttribute('aria-pressed', 'true');
  });
});
