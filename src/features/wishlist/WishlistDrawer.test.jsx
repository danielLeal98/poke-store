import { describe, it, expect, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WishlistDrawer } from './WishlistDrawer';
import { useWishlist } from './WishlistContext';
import { WISHLIST_KEY, toWishlistItem } from './wishlistStorage';
import { useCart } from '../cart/CartContext';
import { renderWithProviders } from '../../test/renderWithProviders';
import { pikachu, charmander } from '../../test/fixtures';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

function Probe() {
  const { count, openWishlist } = useWishlist();
  const cart = useCart();
  return (
    <>
      <p data-testid="wcount">{count}</p>
      <p data-testid="ccount">{cart.count}</p>
      <button onClick={openWishlist}>abrir-teste</button>
    </>
  );
}

async function renderOpen(items = []) {
  if (items.length) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items.map(toWishlistItem)));
  }
  const user = userEvent.setup();
  renderWithProviders(
    <>
      <Probe />
      <WishlistDrawer />
    </>
  );
  await user.click(screen.getByText('abrir-teste'));
  return user;
}

describe('WishlistDrawer', () => {
  it('não renderiza o painel fechado', () => {
    renderWithProviders(<WishlistDrawer />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('C5: lista exatamente os favoritos com imagem, nome, número e preço', async () => {
    await renderOpen([pikachu, charmander]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getAllByRole('listitem')).toHaveLength(2);
    expect(within(dialog).getByAltText('Pikachu')).toBeInTheDocument();
    expect(within(dialog).getByText('Charmander')).toBeInTheDocument();
    expect(within(dialog).getByText('#0025')).toBeInTheDocument();
    expect(within(dialog).getByText(/R\$\s*45,00/)).toBeInTheDocument();
    expect(within(dialog).getByText('2 favoritos')).toBeInTheDocument();
  });

  it('C6: remover deixa 1 item', async () => {
    const user = await renderOpen([pikachu, charmander]);
    await user.click(screen.getByRole('button', { name: 'Remover Pikachu da Wishlist' }));
    expect(within(screen.getByRole('dialog')).getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByTestId('wcount')).toHaveTextContent('1');
    expect(screen.queryByText('Pikachu')).toBeNull();
  });

  it('C7: adiciona ao carrinho e mantém na Wishlist com drawer aberto', async () => {
    const user = await renderOpen([pikachu]);
    await user.click(screen.getByRole('button', { name: 'Adicionar Pikachu ao carrinho' }));
    expect(screen.getByTestId('ccount')).toHaveTextContent('1');
    const cart = JSON.parse(localStorage.getItem('pokestore.cart'));
    expect(cart[0]).toMatchObject({ name: 'pikachu', quantity: 1 });
    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('C8: estado vazio', async () => {
    await renderOpen();
    expect(screen.getByText('Sua Wishlist está vazia')).toBeInTheDocument();
    expect(
      screen.getByText(/coração dos Pokémon no catálogo/)
    ).toBeInTheDocument();
  });

  it('fecha com Esc e pelo overlay', async () => {
    const user = await renderOpen();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('abrir-teste'));
    await user.click(screen.getByRole('button', { name: 'Fechar Wishlist' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
