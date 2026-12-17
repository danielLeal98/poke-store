import { describe, it, expect } from 'vitest';

describe('infra de testes', () => {
  it('executa em jsdom com localStorage', () => {
    localStorage.setItem('k', 'v');
    expect(localStorage.getItem('k')).toBe('v');
  });
});
