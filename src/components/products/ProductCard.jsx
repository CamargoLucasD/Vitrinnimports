import Badge from '@/components/ui/Badge'
import Card from '@/components/ui/Card'
import { PRODUCT_STATUS_META } from '@/constants/status'

function ProductCard({ product }) {
  const statusMeta = PRODUCT_STATUS_META[product.status]

  return (
    <Card padding={false} className="overflow-hidden">
      <div className="flex h-32 items-center justify-center bg-gray-50">
        <img src={product.image} alt="" className="h-16 w-16 object-contain" />
      </div>

      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-2 text-sm font-medium text-gray-900">{product.name}</p>
          {statusMeta && <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>}
        </div>

        <p className="text-xs text-gray-500">{product.brand}</p>

        <p className="text-sm font-semibold text-gray-900">
          {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
      </div>
    </Card>
  )
}

export default ProductCard
