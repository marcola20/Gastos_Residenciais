interface Props {
  type: 'error' | 'success';
  message: string;
}

export function AlertMessage({ type, message }: Props) {
  const base = 'rounded-md px-4 py-3 text-sm mb-4';
  const styles = {
    error: `${base} bg-red-50 text-red-700 border border-red-200`,
    success: `${base} bg-green-50 text-green-700 border border-green-200`,
  };

  return <div className={styles[type]}>{message}</div>;
}
