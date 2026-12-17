import { describe, it, expect, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { toast } from 'react-toastify';
import { WishlistProvider, useWishlist } from './WishlistContext';
import { WISHLIST_KEY, toWishlistItem } from './wishlistStorage';
import { pikachu, eevee, snorlax } from '../../test/fixtures';

vi.mock('react-toastify', () => ({
  toast: { warning: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

const wrapper = ({ children }) => <WishlistProvider>{children}</WishlistProvider>;
const setup = () => renderHook(() => useWishlist(), { wrapper });
const stored = () => JSON.parse(localStorage.getItem(WISHLIST_KEY));

function fireStorage(init) {
  act(() => {
    window.dispatchEvent(new StorageEvent('storage', init));
  });
}

describe('WishlistProvider', () => {
  it('toggleFavorite adiciona e remove (C1/C2)', () => {
    const { result } = setup();
    act(() => result.current.toggleFavorite(pikachu));
    expect(result.current.count).toBe(1);
    expect(result.current.isFavorite('25')).toBe(true);
    expect(result.current.isFavorite(25)).toBe(true);
    act(() => result.current.toggleFavorite(pikachu));
    expect(result.current.count).toBe(0);
    expect(result.current.isFavorite(25)).toBe(false);
  });

  it('addFavorite é idempotente (C10)', () => {
    const { result } = setup();
    act(() => {
      result.current.addFavorite(pikachu);
      result.current.addFavorite({ ...pikachu, id: 25 });
    });
    expect(result.current.items).toHaveLength(1);
  });

  it('removeFavorite remove por id', () => {
    const { result } = setup();
    act(() => result.current.addFavorite(pikachu));
    act(() => result.current.removeFavorite('25'));
    expect(result.current.count).toBe(0);
  });

  it('abre e fecha o drawer', () => {
    const { result } = setup();
    act(() => result.current.openWishlist());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.closeWishlist());
    expect(result.current.isOpen).toBe(false);
  });

  it('useWishlist fora do provider lança erro', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useWishlist())).toThrow(
      'useWishlist precisa estar dentro de WishlistProvider'
    );
  });

  it('persiste e reidrata na mesma ordem (C9)', () => {
    const first = setup();
    act(() => first.result.current.addFavorite(eevee));
    act(() => first.result.current.addFavorite(snorlax));
    expect(stored().map((i) => i.id)).toEqual(['133', '143']);
    first.unmount();

    const second = setup();
    expect(second.result.current.items.map((i) => i.name)).toEqual([
      'eevee',
      'snorlax',
    ]);
  });

  it('storage corrompido: abre vazio e regrava [] (C11)', () => {
    localStorage.setItem(WISHLIST_KEY, '{oops');
    const { result } = setup();
    expect(result.current.items).toEqual([]);
    expect(localStorage.getItem(WISHLIST_KEY)).toBe('[]');
  });

  it('storage indisponível: mantém em memória e avisa uma vez (C12)', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const { result } = setup();
    act(() => result.current.addFavorite(pikachu));
    act(() => result.current.addFavorite(eevee));
    expect(result.current.count).toBe(2);
    expect(toast.warning).toHaveBeenCalledTimes(1);
  });

  it('evento storage de outra aba atualiza itens sem eco (C10)', () => {
    const { result } = setup();
    const payload = JSON.stringify([toWishlistItem(pikachu)]);
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    fireStorage({ key: WISHLIST_KEY, newValue: payload });
    expect(result.current.items).toHaveLength(1);
    fireStorage({ key: WISHLIST_KEY, newValue: payload });
    expect(result.current.items).toHaveLength(1);
    expect(spy).not.toHaveBeenCalled();
  });

  it('evento storage com null, key null ou lixo limpa', () => {
    const { result } = setup();
    act(() => result.current.addFavorite(pikachu));
    fireStorage({ key: WISHLIST_KEY, newValue: null });
    expect(result.current.count).toBe(0);

    act(() => result.current.addFavorite(pikachu));
    fireStorage({ key: null, newValue: null });
    expect(result.current.count).toBe(0);

    act(() => result.current.addFavorite(pikachu));
    fireStorage({ key: WISHLIST_KEY, newValue: '{oops' });
    expect(result.current.count).toBe(0);
  });

  it('ignora eventos de outras chaves', () => {
    const { result } = setup();
    act(() => result.current.addFavorite(pikachu));
    fireStorage({ key: 'pokestore.cart', newValue: '[]' });
    expect(result.current.count).toBe(1);
  });
});
