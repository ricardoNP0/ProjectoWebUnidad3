export function formatCurrency(value) {
  return `Bs ${Number(value || 0).toFixed(2)}`;
}

export function formatStatus(status) {
  const labels = {
    Pendiente: 'Pendiente',
    Confirmado: 'Confirmado',
    EnPreparacion: 'En preparación',
    Enviado: 'Enviado',
    Entregado: 'Entregado',
    Cancelado: 'Cancelado',
  };

  return labels[status] || status || 'Pendiente';
}

export function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : 'Sin fecha';
}
