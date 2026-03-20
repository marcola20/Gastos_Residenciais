interface Props {
  value: number;
  colored?: boolean;
}

export function CurrencyCell({ value, colored = false }: Props) {
  const formatted = value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  if (!colored) return <span>{formatted}</span>;

  const color = value >= 0 ? 'text-green-600' : 'text-red-600';
  return <span className={`font-semibold ${color}`}>{formatted}</span>;
}
