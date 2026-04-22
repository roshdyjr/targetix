import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function DashboardNav() {
  const navItems = [
    { href: '/insects', label: 'المسار الحشري' },
    { href: '/dashboard', label: 'تحليل البروتين' },
    { href: '/dashboard/targets', label: 'اختيار الأهداف' },
    { href: '/dashboard/compounds', label: 'المركبات المقترحة' },
    { href: '/dashboard/reports', label: 'التقارير' },
  ]

  return (
    <nav className="border-b border-border/40 bg-card/30 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-primary-foreground"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2L2 7L12 12L22 7L12 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 17L12 22L22 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 12L12 17L22 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-xl font-bold">Targetix AI</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant="ghost" size="sm">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary-foreground">
            <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
            <span>مسار حشري + لوحة تجريبية</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
