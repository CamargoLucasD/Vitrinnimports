import Badge from '@/components/ui/Badge'
import EmptyState from '@/components/ui/EmptyState'
import Table from '@/components/ui/Table'
import { PRODUCT_STATUS_META } from '@/constants/status'

function ProductTable({ products = [] }) {
  if (products.length === 0) {
    return <EmptyState message="Nenhum produto encontrado." />
  }

  return (
    <Table>
      <thead className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
        <tr>
          <th scope="col" className="px-4 py-3 font-medium">
            Produto
          </th>
          <th scope="col" className="px-4 py-3 font-medium">
            Estoque
          </th>
          <th scope="col" className="px-4 py-3 font-medium">
            Status
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {products.map((product) => {
          const statusMeta = PRODUCT_STATUS_META[product.status]

          return (
            <tr key={product.id}>
              <td className="px-4 py-3">
                <p className="font-medium text-gray-900">{product.name}</p>
                <p className="text-xs text-gray-500">{product.brand}</p>
              </td>
              <td className="px-4 py-3 font-medium text-red-600">{product.stock}</td>
              <td className="px-4 py-3">
                {statusMeta && <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>}
              </td>
            </tr>
          )
        })}
      </tbody>
    </Table>
  )
}

export default ProductTable
