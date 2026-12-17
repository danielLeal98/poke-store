export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}

export function formatName(name = '') {
  return name
    .replace(/-/g, ' ')
    .toLowerCase()
    .replace(/(?:^|\s)(?!da|de|do)\S/g, (letter) => letter.toUpperCase());
}

export function formatPokedexNumber(id) {
  const raw = String(id ?? '');
  return `#${raw.length < 4 ? raw.padStart(4, '0') : raw}`;
}

export function formatHeight(height) {
  const centimeters = (height || 0) * 10;
  if (centimeters >= 100) {
    return `${(centimeters * 0.01).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} m`;
  }
  return `${centimeters} cm`;
}

export function formatWeight(weight) {
  return `${((weight || 0) * 0.1).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} kg`;
}
