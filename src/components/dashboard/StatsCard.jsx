import { TrendingDown, TrendingUp } from 'lucide-react'

import Card from '@/components/ui/Card'

function StatsCard({ label, value, change, trend = 'up', icon: Icon }) {
  const isUp = trend === 'up'

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Icon size={18} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold tracking-tight text-gray-900">{value}</span>

        {typeof change === 'number' && (
          <span
            className={`flex items-center gap-1 text-sm font-medium ${
              isUp ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {isUp ? <TrendingUp size={14} aria-hidden="true" /> : <TrendingDown size={14} aria-hidden="true" />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
    </Card>
  )
}

export default StatsCard
