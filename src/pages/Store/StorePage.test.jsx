import { describe, it, expect, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { StorePage } from './StorePage';
import { renderWithProviders } from '../../test/renderWithProviders';
import { pikachu, charmander } from '../../test/fixtures';
import { getCatalogByType, getPokemonDetails } from '../../services/pokeapi';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));
vi.mock('../../services/pokeapi', () => ({
  getCatalogByType: vi.fn(),
  getPokemonDetails: vi.fn(),
}));

function renderStore() {
  getCatalogByType.mockResolvedValue([pikachu, charmander]);
  getPokemonDetails.mockResolvedValue({
    types: ['water'],
    description: 'desc',
    height: 6,
    weight: 85,
    category: 'Lizard',
    stats: { hp: 1, attack: 1, defense: 1 },
  });
  renderWithProviders(
    <Routes>
      <Route path="/:type" element={<StorePage />} />
    </Routes>,
    { route: '/water' }
  );
}

describe('StorePage integração Wishlist', () => {
  it('C3: favorita no modal e o card e o header refletem', async () => {
    const user = userEvent.setup();
    renderStore();
    await screen.findByText('Charmander');
    await user.click(screen.getAllByRole('button', { name: /Ver Detalhes/ })[0]);
    const modal = await screen.findByRole('dialog');
    await user.click(within(modal).getByRole('button', { name: 'Favoritar Charmander' }));
    await user.click(within(modal).getByRole('button', { name: 'Fechar detalhes' }));

    expect(screen.getByRole('button', { name: 'Favoritar Charmander' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: 'Abrir Wishlist (1 item)' })).toBeInTheDocument();
  });

  it('C6: remover pelo drawer desmarca o coração do card', async () => {
    const user = userEvent.setup();
    renderStore();
    await screen.findByText('Pikachu');
    const heart = screen.getByRole('button', { name: 'Favoritar Pikachu' });
    await user.click(heart);
    expect(heart).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: /Abrir Wishlist/ }));
    await user.click(screen.getByRole('button', { name: 'Remover Pikachu da Wishlist' }));
    await user.click(screen.getByRole('button', { name: 'Fechar Wishlist' }));

    expect(screen.getByRole('button', { name: 'Favoritar Pikachu' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.getByRole('button', { name: 'Abrir Wishlist (vazia)' })).toBeInTheDocument();
  });
});
