'use client'
import { PriceComparison } from '@/lib/types'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingDown } from 'lucide-react'

export default function PriceChart({ data }: { data: PriceComparison }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-white mt-2">
      <div className="flex items-center gap-2 mb-3">
        <TrendingDown size={16} className="text-green-500" />
        <span className="font-medium text-sm">《{data.product_name}》价格对比</span>
      </div>

      {/* 平台比价表 */}
      <div className="space-y-2 mb-4">
        {data.platforms.map((p, i) => (
          <div key={p.platform} className={`flex items-center justify-between p-2 rounded-lg ${i === 0 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-2">
              {i === 0 && <span className="text-xs bg-green-500 text-white px-1.5 py-0.5 rounded">最低</span>}
              <span className="text-sm font-medium">{p.platform}</span>
              <span className="text-xs text-gray-500">{p.delivery}</span>
            </div>
            <div className="text-right">
              <span className="text-red-500 font-bold">¥{(p.price - p.coupon).toLocaleString()}</span>
              {p.coupon > 0 && <span className="text-xs text-gray-400 ml-1">(-{p.coupon}券)</span>}
            </div>
          </div>
        ))}
      </div>

      {/* 历史价格图 */}
      <p className="text-xs text-gray-500 mb-2">近30天价格趋势</p>
      <ResponsiveContainer width="100%" height={100}>
        <LineChart data={data.history}>
          <XAxis dataKey="date" tick={{ fontSize: 10 }} interval={6} />
          <YAxis tick={{ fontSize: 10 }} domain={['auto', 'auto']} />
          <Tooltip formatter={(v) => [`¥${v}`, '价格']} />
          <Line type="monotone" dataKey="price" stroke="#f97316" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-400 mt-2">{data.note}</p>
    </div>
  )
}
