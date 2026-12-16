export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);
}

export function formatName(name = '') {
  return name
    .toLowerCase()
    .replace(/(?:^|\s)(?!da|de|do)\S/g, (letter) => letter.toUpperCase());
}

export function formatHeight(height) {
  const centimeters = height * 10;
  if (centimeters >= 100) {
    return `${(centimeters * 0.01).toLocaleString('en-US', {
      minimumFractionDigits: 2,
    })}m`;
  }
  return `${centimeters}cm`;
}

export function formatWeight(weight) {
  return `${(weight * 0.1).toLocaleString('en-US', {
    minimumFractionDigits: 2,
  })} Kg`;
}
