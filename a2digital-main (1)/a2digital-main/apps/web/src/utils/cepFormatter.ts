export function cepFormatter(cep: string | null) {
  const cleanedCep = cep?.replace(/\D/g, '');

  return cleanedCep?.replace(/^(\d{5})(\d{3})$/, '$1-$2') || '-';
}
