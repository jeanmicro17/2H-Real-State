/**
 * Formats a number into Colombian Pesos (COP) representation.
 * Example: 450000 -> "$ 450.000 COP"
 */
export const formatPrice = (price: number): string => {
  return `$ ${Math.round(price).toLocaleString('es-CO')} COP`;
};

/**
 * Formats a number with currency symbol but without full name suffix, for tight UI containers.
 * Example: 450000 -> "$ 450.000"
 */
export const formatPriceShort = (price: number): string => {
  return `$ ${Math.round(price).toLocaleString('es-CO')}`;
};
