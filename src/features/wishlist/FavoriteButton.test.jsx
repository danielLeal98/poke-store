import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { toast } from 'react-toastify';
import { FavoriteButton } from './FavoriteButton';
import { renderWithProviders } from '../../test/renderWithProviders';
import { pikachu } from '../../test/fixtures';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

describe('FavoriteButton', () => {
  it('tem label constante e aria-pressed alternando', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FavoriteButton pokemon={pikachu} />);
    const button = screen.getByRole('button', { name: 'Favoritar Pikachu' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAttribute('title', 'Adicionar à Wishlist');

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAttribute('aria-label', 'Favoritar Pikachu');
    expect(button).toHaveAttribute('title', 'Remover da Wishlist');
    expect(toast.success).toHaveBeenCalledWith('Pikachu adicionado à Wishlist!');

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(toast.info).toHaveBeenCalledWith('Pikachu removido da Wishlist.');
  });

  it('interrompe a propagação do clique', async () => {
    const user = userEvent.setup();
    const parentClick = vi.fn();
    renderWithProviders(
      <div onClick={parentClick}>
        <FavoriteButton pokemon={pikachu} />
      </div>
    );
    await user.click(screen.getByRole('button', { name: /Favoritar Pikachu/ }));
    expect(parentClick).not.toHaveBeenCalled();
  });

  it('alterna por teclado com Enter e Espaço', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FavoriteButton pokemon={pikachu} />);
    const button = screen.getByRole('button', { name: /Pikachu/ });
    await user.tab();
    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard(' ');
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });
});
