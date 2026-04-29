import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  subtitle: string
  icon?: LucideIcon
  className?: string
}

export function StatCard({ title, subtitle, icon: Icon, className = '' }: StatCardProps) {
  return (
    <div className={`bg-white rounded-lg p-4 shadow-sm border border-gray-100 ${className}`}>
      <div className="flex items-start gap-3">
        {Icon && (
          <div className="flex-shrink-0 mt-1">
            <Icon className="w-5 h-5 text-red-500" />
          </div>
        )}
        <div>
          <div className="text-2xl font-bold text-gray-900">{title}</div>
          <div className="text-sm text-gray-600">{subtitle}</div>
        </div>
      </div>
    </div>
  )
}
