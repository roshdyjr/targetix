import Link from 'next/link'
import { getGoldenTarget, getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'
import { SafetyBadge } from '@/components/safety-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Insect } from '@/types/models'

interface InsectCardProps {
  insect: Insect
}

const priorityLabels = {
  critical: 'أولوية حرجة',
  high: 'أولوية عالية',
  medium: 'أولوية متوسطة',
} as const

export function InsectCard({ insect }: InsectCardProps) {
  const safeTargets = insect.proteins.filter((protein) => protein.status === 'safe').length
  const goldenTarget = getProteinRankingDetails(getGoldenTarget(insect.proteins))

  return (
    <Card className="group h-full border-border/50 bg-card/60 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-2xl">{insect.name}</CardTitle>
            <p className="mt-2 text-sm text-muted-foreground">{insect.nameEn}</p>
          </div>
          <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {priorityLabels[insect.priority]}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{insect.description}</p>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
            <p className="text-xs text-muted-foreground">عدد البروتينات</p>
            <p className="mt-2 text-2xl font-bold">{insect.proteins.length}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
            <p className="text-xs text-muted-foreground">أهداف آمنة</p>
            <p className="mt-2 text-2xl font-bold text-success">{safeTargets}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
            <p className="text-xs text-muted-foreground">الهدف الذهبي</p>
            <p className="mt-2 text-sm font-semibold text-foreground">{goldenTarget.name}</p>
            <p className={`mt-1 text-xs font-medium ${goldenTargetTheme.text}`}>درجة {goldenTarget.rankingScore}</p>
          </div>
        </div>

        <div className={`rounded-2xl border p-4 ${goldenTargetTheme.card}`}>
          <div className="flex items-center justify-between gap-3">
            <p className={`text-xs font-medium ${goldenTargetTheme.text}`}>أفضل مسار استهداف</p>
            <SafetyBadge status="golden" />
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-foreground">{goldenTarget.name}</p>
              <p className="text-sm text-muted-foreground">{goldenTarget.recommendationReason}</p>
            </div>
            <p className={`text-3xl font-bold ${goldenTargetTheme.value}`}>{goldenTarget.rankingScore}</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-muted-foreground">
          <span className="block">{insect.habitat}</span>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button asChild size="sm" className="flex-1">
              <Link href={`/insects/${insect.id}`}>استكشف الأهداف</Link>
            </Button>
            <Button asChild size="sm" variant="outline" className="flex-1">
              <Link href={`/proteins/${goldenTarget.id}`}>افتح الهدف الذهبي</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}