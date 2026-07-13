// icon: nome do componente lucide-react mapeado na camada de UI (Dashboard.jsx).
// Mantido como string para não acoplar o mock a componentes React —
// facilita a troca futura por dados vindos de uma API real.
export const DASHBOARD_METRICS = [
  { id: 'products', label: 'Produtos', value: '128', change: 4.2, trend: 'up', icon: 'Package' },
  { id: 'orders', label: 'Pedidos', value: '342', change: 12.5, trend: 'up', icon: 'ShoppingCart' },
  { id: 'customers', label: 'Clientes', value: '89', change: -2.1, trend: 'down', icon: 'Users' },
  { id: 'revenue', label: 'Receita', value: 'R$ 48.320,00', change: 8.7, trend: 'up', icon: 'DollarSign' },
]
