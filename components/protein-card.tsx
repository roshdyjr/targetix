import Link from 'next/link'
import { getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'
import { SafetyBadge } from '@/components/safety-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Protein, RankedProtein } from '@/types/models'

interface ProteinCardProps {
  protein: Protein | RankedProtein
  href?: string
  actionLabel?: string
  showReason?: boolean
  highlighted?: boolean
}

export function ProteinCard({
  protein,
  href = `/proteins/${protein.id}`,
  actionLabel = 'عرض التفاصيل',
  showReason = false,
  highlighted = false,
}: ProteinCardProps) {
  const rankedProtein = 'rankingScore' in protein ? protein : getProteinRankingDetails(protein)
  const isGolden = highlighted

  return (
    <Card className={isGolden ? `${goldenTargetTheme.card} overflow-hidden` : 'border-border/50 bg-card/60'}>
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-xl">{rankedProtein.name}</CardTitle>
              {isGolden && <SafetyBadge status="golden" />}
              <SafetyBadge status={rankedProtein.status} />
            </div>
            <p className="text-sm text-muted-foreground">{rankedProtein.nameEn}</p>
          </div>

          <div className={`rounded-2xl border px-4 py-2 text-center ${isGolden ? goldenTargetTheme.panelStrong : 'border-primary/20 bg-primary/10'}`}>
            <p className="text-xs text-muted-foreground">درجة الهدف</p>
            <p className={`text-2xl font-bold ${isGolden ? goldenTargetTheme.value : 'text-primary'}`}>{rankedProtein.rankingScore}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className={`rounded-full border px-3 py-1 ${isGolden ? goldenTargetTheme.chip : 'border-border/60 bg-background/50'}`}>{rankedProtein.proteinType}</span>
          <span className={`rounded-full border px-3 py-1 ${isGolden ? goldenTargetTheme.chip : 'border-border/60 bg-background/50'}`}>{rankedProtein.insectName}</span>
          <span className={`rounded-full border px-3 py-1 ${isGolden ? goldenTargetTheme.chip : 'border-border/60 bg-background/50'}`}>{rankedProtein.source}</span>
          <span className={`rounded-full border px-3 py-1 ${isGolden ? goldenTargetTheme.chip : 'border-border/60 bg-background/50'}`}>{rankedProtein.id}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{rankedProtein.function}</p>

        {showReason && (
          <div className={`rounded-2xl border p-4 text-sm leading-relaxed text-muted-foreground ${isGolden ? goldenTargetTheme.panel : 'border-primary/20 bg-background/45'}`}>
            {rankedProtein.recommendationReason}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: 'التشابه البشري', value: rankedProtein.humanSimilarity, tone: 'from-primary to-chart-3' },
            { label: 'الأمان', value: rankedProtein.safetyScore, tone: 'from-success to-secondary' },
            { label: 'الانتقائية', value: rankedProtein.selectivityScore, tone: 'from-chart-2 to-secondary' },
            { label: 'الفعالية', value: rankedProtein.effectivenessScore, tone: 'from-chart-4 to-primary' },
          ].map((metric) => (
            <div key={metric.label}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{metric.label}</span>
                <span className="font-semibold">{metric.value}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted/70">
                <div
                  className={`h-full rounded-full bg-linear-to-l ${isGolden && metric.label === 'الانتقائية' ? goldenTargetTheme.progress : metric.tone}`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 border-t border-border/60 pt-4 text-sm text-muted-foreground md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="flex items-center gap-6">
            <div>
              <span className="block">الوزن الجزيئي</span>
              <span className="font-semibold text-foreground">{rankedProtein.molecularWeight} kDa</span>
            </div>
            <div>
              <span className="block">الطول</span>
              <span className="font-semibold text-foreground">{rankedProtein.length} AA</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild size="sm">
              <Link href={href}>{actionLabel}</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href={`/insects/${rankedProtein.insectId}`}>صفحة الحشرة</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}