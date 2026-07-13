import {
  DollarSign,
  FolderPlus,
  Package,
  PackagePlus,
  ShoppingCart,
  ShoppingCartIcon as ShoppingCartPlus,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import StatsCard from '@/components/dashboard/StatsCard'
import ProductCard from '@/components/products/ProductCard'
import ProductTable from '@/components/products/ProductTable'
import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import EmptyState from '@/components/ui/EmptyState'
import Table from '@/components/ui/Table'
import { APP_NAME, APP_VERSION } from '@/constants/app'
import { ORDER_STATUS } from '@/constants/orderStatus'
import { ROUTES } from '@/constants/routes'
import useAuth from '@/hooks/useAuth'
import { DASHBOARD_METRICS } from '@/mocks/dashboardMetrics.mock'
import { ORDERS_MOCK } from '@/mocks/orders.mock'
import productsMock from '@/mocks/products.mock'
import { REVENUE_CHART } from '@/mocks/revenue.mock'

const METRIC_ICONS = { Package, ShoppingCart, Users, DollarSign }

const LOW_STOCK_THRESHOLD = 10

const QUICK_ACTIONS = [
  { label: 'Novo Produto', to: ROUTES.NEW_PRODUCT, icon: PackagePlus },
  { label: 'Novo Pedido', to: ROUTES.ORDERS, icon: ShoppingCartPlus },
  { label: 'Nova Categoria', to: ROUTES.CATEGORIES, icon: FolderPlus },
]

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function DashboardHeader() {
  const { user } = useAuth()
  const today = new Date()

  const formattedDate = today.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const formattedTime = today.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Bem-vindo{user?.name ? `, ${user.name.split(' ')[0]}` : ''}
        </h1>
        <p className="mt-1 text-sm capitalize text-gray-500">{formattedDate}</p>
      </div>
      <p className="text-xs text-gray-400">Última atualização às {formattedTime}</p>
    </div>
  )
}

function RevenueChart() {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Receita</h2>
          <p className="text-sm text-gray-500">Últimos 6 meses</p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_CHART} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#9ca3af' }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{ borderRadius: 8, borderColor: '#e5e7eb', fontSize: 12 }}
            />
            <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} fill="url(#revenueFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

function QuickActions() {
  return (
    <Card>
      <h2 className="mb-4 text-base font-semibold text-gray-900">Ações rápidas</h2>
      <div className="flex flex-col gap-2">
        {QUICK_ACTIONS.map(({ label, to, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="flex h-10 w-full items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </Card>
  )
}

function SystemStatus() {
  return (
    <Card>
      <h2 className="mb-4 text-base font-semibold text-gray-900">Status do sistema</h2>
      <ul className="flex flex-col gap-3 text-sm">
        <li className="flex items-center justify-between">
          <span className="text-gray-600">Sistema</span>
          <Badge variant="success">Online</Badge>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-gray-600">API</span>
          <Badge variant="default">Em breve</Badge>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-gray-600">Banco de dados</span>
          <Badge variant="default">Em breve</Badge>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-gray-600">Versão</span>
          <span className="font-medium text-gray-900">
            {APP_NAME} {APP_VERSION}
          </span>
        </li>
      </ul>
    </Card>
  )
}

function RecentOrders() {
  return (
    <Card padding={false}>
      <div className="flex items-center justify-between p-6 pb-0">
        <h2 className="text-base font-semibold text-gray-900">Pedidos recentes</h2>
      </div>

      <div className="p-6">
        {ORDERS_MOCK.length === 0 ? (
          <EmptyState message="Nenhum pedido recente." />
        ) : (
          <Table>
            <thead className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  Pedido
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Cliente
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Data
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Total
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ORDERS_MOCK.map((order) => {
                const statusMeta = ORDER_STATUS[order.status]

                return (
                  <tr key={order.id}>
                    <td className="px-4 py-3 font-medium text-gray-900">{order.id}</td>
                    <td className="px-4 py-3 text-gray-600">{order.customer}</td>
                    <td className="px-4 py-3 text-gray-500">{formatDate(order.createdAt)}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{formatCurrency(order.total)}</td>
                    <td className="px-4 py-3">
                      {statusMeta && <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        )}
      </div>
    </Card>
  )
}

function Dashboard() {
  const lowStockProducts = productsMock
    .filter((product) => product.stock <= LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock)

  const recentProducts = [...productsMock]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)

  return (
    <div className="flex flex-col gap-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {DASHBOARD_METRICS.map((metric) => (
          <StatsCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            change={metric.change}
            trend={metric.trend}
            icon={METRIC_ICONS[metric.icon]}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div className="flex flex-col gap-6">
          <QuickActions />
          <SystemStatus />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <h2 className="mb-4 text-base font-semibold text-gray-900">Produtos com pouco estoque</h2>
          <ProductTable products={lowStockProducts} />
        </Card>

        <Card className="xl:col-span-2" padding={false}>
          <div className="p-6 pb-0">
            <h2 className="text-base font-semibold text-gray-900">Últimos produtos adicionados</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Card>
      </div>

      <RecentOrders />
    </div>
  )
}

export default Dashboard
