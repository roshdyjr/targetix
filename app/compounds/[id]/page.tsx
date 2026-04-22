import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { SafetyBadge } from '@/components/safety-badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getCompoundById, getInsectsForCompound, getProteinsForCompound } from '@/data'
import { getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'

interface CompoundDetailPageProps {
  params: Promise<{
    id: string
  }>
}

function getToxicityBadge(toxicity: string) {
  if (toxicity === 'منخفض جداً') {
    return 'bg-success/20 text-success border-success/30'
  }

  if (toxicity === 'منخفض') {
    return 'bg-primary/20 text-primary border-primary/30'
  }

  return 'bg-warning/20 text-warning border-warning/30'
}

export default async function CompoundDetailPage({ params }: CompoundDetailPageProps) {
  const { id } = await params
  const compound = getCompoundById(id)

  if (!compound) {
    notFound()
  }

  const proteins = getProteinsForCompound(compound.id)
    .map(getProteinRankingDetails)
    .sort((left, right) => right.rankingScore - left.rankingScore)
  const insects = getInsectsForCompound(compound.id)
  const topProtein = proteins[0]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pb-20 pt-28">
        <section className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-secondary">Compound Profile</p>
            <h1 className="text-4xl font-bold md:text-5xl">{compound.name}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{compound.nameEn}</p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{compound.description}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <SafetyBadge status="golden" />
              <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${getToxicityBadge(compound.toxicity)}`}>
                سمية {compound.toxicity}
              </span>
            </div>
          </div>

          <Card className={`${goldenTargetTheme.card} overflow-hidden`}>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">درجة الارتباط</p>
                  <p className={`text-4xl font-bold ${goldenTargetTheme.value}`}>{compound.bindingScore}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">الفعالية</p>
                  <p className={`text-4xl font-bold ${goldenTargetTheme.value}`}>{compound.effectiveness}%</p>
                </div>
              </div>

              <div className={`rounded-3xl border p-4 ${goldenTargetTheme.panel}`}>
                <p className="text-sm text-muted-foreground">أفضل بروتين مرتبط</p>
                <p className="mt-2 text-lg font-semibold text-foreground">{topProtein?.name ?? 'استهداف متعدد'}</p>
                <p className="text-sm text-muted-foreground">{topProtein?.insectName ?? 'عدة حشرات'}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                {topProtein && (
                  <Button asChild className="flex-1">
                    <Link href={`/proteins/${topProtein.id}`}>فتح البروتين الأعلى صلة</Link>
                  </Button>
                )}
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/dashboard/reports">الانتقال إلى التقرير</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-8 grid gap-4 md:grid-cols-4">
          {[
            { label: 'المعرّف', value: compound.id },
            { label: 'التكلفة المقدرة', value: compound.estimatedCost },
            { label: 'عدد البروتينات المستهدفة', value: `${proteins.length}` },
            { label: 'عدد الحشرات المرتبطة', value: `${insects.length}` },
          ].map((item) => (
            <Card key={item.label} className="border-border/50 bg-card/60">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-3 text-xl font-semibold">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="space-y-6">
            <Card id="docking" className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>ملف الارتباط الكيميائي</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-3xl border border-border/60 bg-background/55 p-5">
                  <p className="mb-2 text-sm text-muted-foreground">التركيب الكيميائي</p>
                  <p className="font-mono text-lg" dir="ltr">{compound.structure}</p>
                </div>

                <div className="rounded-[28px] border border-border/60 bg-linear-to-br from-primary/10 via-background to-secondary/10 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-bold">محاكاة الالتحام</h3>
                    <SafetyBadge status="golden" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-border/60 bg-background/55 p-4">
                      <p className="text-sm text-muted-foreground">سيناريو الاختبار</p>
                      <p className="mt-2 font-semibold">Docking Mock جاهز للعرض</p>
                    </div>
                    <div className="rounded-3xl border border-border/60 bg-background/55 p-4">
                      <p className="text-sm text-muted-foreground">أفضل درجة ارتباط</p>
                      <p className="mt-2 font-semibold">{compound.bindingScore} / 10</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>البروتينات المرتبطة بالمركب</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                {proteins.map((protein) => (
                  <div key={protein.id} className={`rounded-3xl border p-5 ${protein.rankingScore >= 85 ? goldenTargetTheme.panel : 'border-border/60 bg-background/45'}`}>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{protein.name}</h3>
                        <p className="text-sm text-muted-foreground">{protein.insectName}</p>
                      </div>
                      {protein.rankingScore >= 85 && <SafetyBadge status="golden" />}
                    </div>
                    <p className="mb-4 text-sm leading-7 text-muted-foreground">{protein.recommendationReason}</p>
                    <div className="flex gap-3">
                      <Button asChild size="sm" className="flex-1">
                        <Link href={`/proteins/${protein.id}`}>صفحة البروتين</Link>
                      </Button>
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <Link href={`/insects/${protein.insectId}`}>صفحة الحشرة</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>الحشرات التي يغطيها المركب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {insects.map((insect) => (
                  <div key={insect.id} className="rounded-3xl border border-border/60 bg-background/45 p-4">
                    <p className="font-semibold">{insect.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{insect.habitat}</p>
                    <Button asChild size="sm" variant="outline" className="mt-4 w-full">
                      <Link href={`/insects/${insect.id}`}>استعرض تفاصيل الحشرة</Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/60">
              <CardHeader>
                <CardTitle>أكمل الدورة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full">
                  <Link href="/dashboard/compounds">العودة إلى مكتبة المركبات</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/dashboard/reports">راجع التقرير النهائي</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/insects">ابدأ من حشرة أخرى</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}