import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  ShoppingCart,
  Users,
  Percent,
  Settings,
} from 'lucide-react'

import { ROUTES } from './routes'

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Produtos', path: ROUTES.PRODUCTS, icon: Package },
  { label: 'Categorias', path: ROUTES.CATEGORIES, icon: Layers },
  { label: 'Marcas', path: ROUTES.BRANDS, icon: Tag },
  { label: 'Pedidos', path: ROUTES.ORDERS, icon: ShoppingCart },
  { label: 'Clientes', path: ROUTES.CUSTOMERS, icon: Users },
  { label: 'Promoções', path: ROUTES.PROMOTIONS, icon: Percent },
  { label: 'Configurações', path: ROUTES.SETTINGS, icon: Settings },
]
