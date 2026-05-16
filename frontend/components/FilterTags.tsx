'use client'
import { Filter } from '@/lib/types'
import { X } from 'lucide-react'

interface Props {
  filters: Filter[]
  onRemove: (key: string) => void
}

export default function FilterTags({ filters, onRemove }: Props) {
  if (filters.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 px-4 py-2">
      <span className="text-xs text-gray-500">筛选条件：</span>
      {filters.map(f => (
        <span key={f.key} className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
          {f.label}: {f.value}
          <button onClick={() => onRemove(f.key)} className="hover:text-blue-900">
            <X size={10} />
          </button>
        </span>
      ))}
    </div>
  )
}
