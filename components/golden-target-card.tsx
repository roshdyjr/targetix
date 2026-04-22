import Link from 'next/link'
import { getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'
import { SafetyBadge } from '@/components/safety-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Protein, RankedProtein } from '@/types/models'

interface GoldenTargetCardProps {
  protein: Protein | RankedProtein
  compoundCount?: number
  href?: string
  compoundHref?: string
  showActions?: boolean
  showInsectLink?: boolean
}

export function GoldenTargetCard({
  protein,
  compoundCount = 0,
  href = `/proteins/${protein.id}`,
  compoundHref = '/dashboard/compounds',
  showActions = true,
  showInsectLink = true,
}: GoldenTargetCardProps) {
  const rankedProtein = 'rankingScore' in protein ? protein : getProteinRankingDetails(protein)

  return (
    <Card className={`relative overflow-hidden ${goldenTargetTheme.card}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(252,211,77,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(52,211,153,0.15),transparent_32%)]" />
      <CardHeader className="space-y-4">
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className={`mb-3 text-sm font-medium uppercase tracking-[0.22em] ${goldenTargetTheme.text}`}>Golden Target</p>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-3xl">{rankedProtein.name}</CardTitle>
              <SafetyBadge status="golden" />
              <SafetyBadge status={rankedProtein.status} />
            </div>
            <p className="mt-2 text-base text-muted-foreground">{rankedProtein.nameEn}</p>
          </div>

          <div className={`rounded-3xl border px-6 py-4 text-center backdrop-blur-sm ${goldenTargetTheme.panelStrong}`}>
            <p className="text-xs text-muted-foreground">درجة الاختيار</p>
            <p className={`text-4xl font-bold ${goldenTargetTheme.value}`}>{rankedProtein.rankingScore}</p>
          </div>
        </div>

        <p className="relative max-w-3xl text-base leading-relaxed text-muted-foreground">{rankedProtein.recommendationReason}</p>
      </CardHeader>

      <CardContent className="relative space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: 'التشابه البشري', value: rankedProtein.humanSimilarity, tone: 'from-primary to-chart-3' },
            { label: 'الانتقائية', value: rankedProtein.selectivityScore, tone: goldenTargetTheme.progress },
            { label: 'الفعالية', value: rankedProtein.effectivenessScore, tone: 'from-emerald-300 to-cyan-300' },
            { label: 'الأمان', value: rankedProtein.safetyScore, tone: 'from-success to-secondary' },
          ].map((metric) => (
            <div key={metric.label} className={`rounded-2xl border bg-background/50 p-4 backdrop-blur-sm ${metric.label === 'الانتقائية' ? goldenTargetTheme.panel : 'border-border/60'}`}>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{metric.label}</span>
                <span className="font-semibold">{metric.value}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted/70">
                <div
                  className={`h-full rounded-full bg-linear-to-l ${metric.tone}`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 border-t border-border/60 pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className={`rounded-2xl border bg-background/45 p-4 ${goldenTargetTheme.panel}`}>
              <p className="text-xs text-muted-foreground">الحشرة الأم</p>
              <p className="mt-2 font-semibold">{rankedProtein.insectName}</p>
            </div>
            <div className={`rounded-2xl border bg-background/45 p-4 ${goldenTargetTheme.panel}`}>
              <p className="text-xs text-muted-foreground">نوع البروتين</p>
              <p className="mt-2 font-semibold">{rankedProtein.proteinType}</p>
            </div>
            <div className={`rounded-2xl border bg-background/45 p-4 ${goldenTargetTheme.panel}`}>
              <p className="text-xs text-muted-foreground">مركبات مرتبطة</p>
              <p className="mt-2 font-semibold">{compoundCount}</p>
            </div>
          </div>

          {showActions && (
            <div className="flex flex-col gap-3 sm:flex-row">
              {showInsectLink && (
                <Button asChild size="lg" variant="outline">
                  <Link href={`/insects/${rankedProtein.insectId}`}>صفحة الحشرة</Link>
                </Button>
              )}
              <Button asChild size="lg">
                <Link href={href}>افتح صفحة البروتين</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={compoundHref}>راجع المركبات</Link>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}