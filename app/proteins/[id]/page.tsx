import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GoldenTargetCard } from '@/components/golden-target-card'
import { Navbar } from '@/components/navbar'
import { SafetyBadge } from '@/components/safety-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCompoundsForProtein, getInsectById, getProteinById } from '@/data'
import { getGoldenTarget, getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'

interface ProteinDetailPageProps {
  params: Promise<{
    id: string
  }>
}

function formatSequence(sequence: string): string {
  return sequence.match(/.{1,10}/g)?.join(' ') ?? sequence
}

export default async function ProteinDetailPage({ params }: ProteinDetailPageProps) {
  const { id } = await params
  const protein = getProteinById(id)

  if (!protein) {
    notFound()
  }

  const rankedProtein = getProteinRankingDetails(protein)
  const parentInsect = getInsectById(protein.insectId)
  const relatedCompounds = getCompoundsForProtein(protein.id).sort((left, right) => right.effectiveness - left.effectiveness)
  const insectGoldenTarget = parentInsect ? getProteinRankingDetails(getGoldenTarget(parentInsect.proteins)) : undefined
  const isCurrentGoldenTarget = insectGoldenTarget?.id === protein.id
  const primaryCompound = relatedCompounds[0]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pb-20 pt-28">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-secondary">Protein Profile</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-bold md:text-5xl">{protein.name}</h1>
              {isCurrentGoldenTarget && <SafetyBadge status="golden" />}
              <SafetyBadge status={protein.status} />
            </div>
            <p className="mt-3 text-lg text-muted-foreground">{protein.nameEn}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {parentInsect && (
              <Button asChild variant="outline">
                <Link href={`/insects/${parentInsect.id}`}>العودة إلى {parentInsect.name}</Link>
              </Button>
            )}
            <Button asChild>
              <Link href="/dashboard/compounds">المركبات المقترحة</Link>
            </Button>
          </div>
        </div>

        {isCurrentGoldenTarget ? (
          <div className="mb-10">
            <GoldenTargetCard
              protein={rankedProtein}
              compoundCount={relatedCompounds.length}
              compoundHref={primaryCompound ? `/compounds/${primaryCompound.id}` : '/dashboard/compounds'}
              showInsectLink={false}
            />
          </div>
        ) : insectGoldenTarget ? (
          <div className="mb-10 space-y-4">
            <Card className={`border ${goldenTargetTheme.panelStrong}`}>
              <CardContent className="p-5 text-sm leading-7 text-muted-foreground">
                هذا البروتين جزء من نفس المسار البحثي، لكنه ليس الهدف الذهبي الأول لهذه الحشرة. البطاقة التالية تعرض
                البروتين الأعلى ترتيباً ضمن {parentInsect?.name} حتى تظل التوصية الرئيسية واضحة طوال الرحلة.
              </CardContent>
            </Card>
            <GoldenTargetCard
              protein={insectGoldenTarget}
              compoundCount={getCompoundsForProtein(insectGoldenTarget.id).length}
              href={`/proteins/${insectGoldenTarget.id}`}
              compoundHref={getCompoundsForProtein(insectGoldenTarget.id)[0] ? `/compounds/${getCompoundsForProtein(insectGoldenTarget.id)[0].id}` : '/dashboard/compounds'}
              showInsectLink={false}
            />
          </div>
        ) : null}

        <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'المعرّف', value: protein.id },
            { label: 'المصدر', value: protein.source },
            { label: 'نوع البروتين', value: protein.proteinType },
            { label: 'الحشرة الأم', value: protein.insectName },
          ].map((item) => (
            <Card key={item.label} className="border-border/50 bg-card/55">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-3 text-xl font-semibold">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="space-y-6">
            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>الوظيفة البيولوجية</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">{protein.function}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>التسلسل بصيغة FASTA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl border border-border/60 bg-background/60 p-4 font-mono text-sm leading-8 text-primary" dir="ltr">
                  {`>${protein.id} | ${protein.nameEn}`}
                  <br />
                  {formatSequence(protein.sequence)}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>تصور بنية PDB</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-[28px] border border-primary/20 bg-linear-to-br from-primary/10 via-background to-secondary/10 p-6">
                  <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_220px] md:items-center">
                    <div>
                      <p className="text-lg font-semibold">{protein.structure}</p>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        عنصر واجهي تجريبي يوضح مكان إدراج عارض PDB أو نموذج ثلاثي الأبعاد لاحقاً. المرجع الحالي:
                        {' '}
                        {protein.pdbReference ?? 'غير متاح'}.
                      </p>
                    </div>

                    <div className="relative mx-auto h-48 w-48 rounded-full border border-primary/20 bg-background/60">
                      <div className="absolute inset-6 rounded-full border border-secondary/30" />
                      <div className="absolute left-1/2 top-4 h-6 w-6 -translate-x-1/2 rounded-full bg-primary/80 blur-[1px]" />
                      <div className="absolute bottom-10 right-8 h-8 w-8 rounded-full bg-chart-2/80 blur-[1px]" />
                      <div className="absolute bottom-14 left-6 h-5 w-5 rounded-full bg-secondary/80 blur-[1px]" />
                      <div className="absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-primary/40 to-transparent" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>مؤشرات الأداء والانتقائية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {[
                  { label: 'التشابه البشري', value: protein.humanSimilarity, tone: 'from-primary to-chart-3' },
                  { label: 'درجة الأمان', value: protein.safetyScore, tone: 'from-success to-secondary' },
                  { label: 'درجة الانتقائية', value: protein.selectivityScore, tone: 'from-chart-2 to-secondary' },
                  { label: 'درجة الفعالية', value: protein.effectivenessScore, tone: 'from-chart-4 to-primary' },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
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

                <div className="rounded-2xl border border-border/60 bg-background/45 p-4 text-sm leading-relaxed text-muted-foreground">
                  {rankedProtein.recommendationReason}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>تفاصيل إضافية</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">الوزن الجزيئي</span>
                  <span className="font-semibold">{protein.molecularWeight} kDa</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">الطول</span>
                  <span className="font-semibold">{protein.length} AA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">المركبات المرتبطة</span>
                  <span className="font-semibold">{relatedCompounds.length}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>المركبات المقترحة لهذا البروتين</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {relatedCompounds.length > 0 ? (
                  relatedCompounds.map((compound) => (
                    <div key={compound.id} className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{compound.name}</p>
                          <p className="text-sm text-muted-foreground">{compound.nameEn}</p>
                        </div>
                        <p className="text-lg font-bold text-primary">{compound.bindingScore}</p>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{compound.description}</p>
                      <div className="mt-4 flex gap-3">
                        <Button asChild size="sm" className="flex-1">
                          <Link href={`/compounds/${compound.id}`}>صفحة المركب</Link>
                        </Button>
                        {parentInsect && (
                          <Button asChild size="sm" variant="outline" className="flex-1">
                            <Link href={`/insects/${parentInsect.id}`}>صفحة الحشرة</Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-border/70 bg-background/45 p-4 text-sm text-muted-foreground">
                    لا توجد مركبات مرتبطة مباشرة بهذا البروتين في بيانات الـ MVP الحالية.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}