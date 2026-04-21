import { Badge } from '@/components/ui/badge'

interface SafetyBadgeProps {
  status: 'safe' | 'danger' | 'warning' | 'recommended'
  className?: string
}

export function SafetyBadge({ status, className }: SafetyBadgeProps) {
  const variants = {
    safe: {
      text: 'آمن',
      className: 'bg-success/20 text-success border-success/30',
    },
    danger: {
      text: 'خطر',
      className: 'bg-destructive/20 text-destructive border-destructive/30',
    },
    warning: {
      text: 'تحذير',
      className: 'bg-warning/20 text-warning border-warning/30',
    },
    recommended: {
      text: 'موصى به',
      className: 'bg-primary/20 text-primary border-primary/30',
    },
  }

  const variant = variants[status]

  return (
    <Badge className={`${variant.className} ${className || ''}`}>
      {variant.text}
    </Badge>
  )
}
