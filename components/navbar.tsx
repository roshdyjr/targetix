import Link from 'next/link'
import { Button } from '@/components/ui/button'

const navLinks = [
  { href: '/insects', label: 'مكتبة الحشرات' },
  { href: '/#how-it-works', label: 'كيف يعمل' },
  { href: '/#platform-modules', label: 'وحدات المنصة' },
  { href: '/dashboard/reports', label: 'التقارير' },
]

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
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

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-5 md:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/insects">ابدأ الآن</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
