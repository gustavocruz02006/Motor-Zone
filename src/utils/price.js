// "1.299,90" -> 1299.9
export const parsePreco = (valor) =>
  parseFloat(String(valor).replace(/\./g, "").replace(",", ".")) || 0;

// 1299.9 -> "1.299,90"
export const formatBRL = (numero) =>
  numero.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
