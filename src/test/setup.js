import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
  // Restaura spies (ex.: localStorage bloqueado) antes de limpar o storage.
  vi.restoreAllMocks();
  localStorage.clear();
});
