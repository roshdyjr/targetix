import Link from 'next/link'
import { GoldenTargetCard } from '@/components/golden-target-card'
import { Navbar } from '@/components/navbar'
import { InsectCard } from '@/components/insect-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getAllInsects, getAllProteins, getCompoundsForProtein } from '@/data'
import { getGoldenTarget, getProteinRankingDetails, getRecommendedProteins } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'

export default function InsectsPage() {
  const insects = getAllInsects()
  const proteins = getAllProteins()
  const recommendedTargets = getRecommendedProteins(proteins)
  const safeTargets = proteins.filter((protein) => protein.status === 'safe').length
  const globalGoldenTarget = getProteinRankingDetails(getGoldenTarget(proteins))
  const globalGoldenTargetCompounds = getCompoundsForProtein(globalGoldenTarget.id)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="px-4 pb-20 pt-28">
        <section className="container mx-auto">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-center">
            <div>
              <p className={`mb-4 text-sm font-medium uppercase tracking-[0.28em] ${goldenTargetTheme.text}`}>Insect-First Flow</p>
              <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
                ابدأ من الحشرة
                <span className="mt-3 block bg-linear-to-l from-primary via-chart-2 to-secondary bg-clip-text text-transparent">
                  ثم انزل مباشرة إلى الهدف الذهبي
                </span>
              </h1>
              <p className="max-w-3xl text-xl leading-relaxed text-muted-foreground">
                هذه الواجهة تعكس المسار البحثي الجديد: اختر الآفة أولاً، راجع الهدف البروتيني الأعلى انتقائية، ثم
                انتقل إلى تفاصيل البروتين والمركبات المرتبطة به دون مغادرة السياق العلمي.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8 text-lg">
                  <Link href="#insect-grid">استكشف الحشرات</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 text-lg">
                  <Link href="/dashboard">افتح لوحة التحليل</Link>
                </Button>
              </div>
            </div>

            <Card className="border-primary/20 bg-card/70 shadow-2xl shadow-primary/10">
              <CardContent className="grid gap-4 p-6 md:grid-cols-2 md:p-8">
                {[
                  { label: 'الحشرات النشطة', value: insects.length.toString() },
                  { label: 'الأهداف الآمنة', value: safeTargets.toString() },
                  { label: 'الأهداف الموصى بها', value: recommendedTargets.length.toString() },
                  { label: 'البروتينات المفهرسة', value: proteins.length.toString() },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-border/60 bg-background/45 p-4">
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="mt-3 text-3xl font-bold text-foreground">{metric.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="container mx-auto mt-12">
          <GoldenTargetCard
            protein={globalGoldenTarget}
            compoundCount={globalGoldenTargetCompounds.length}
            compoundHref={globalGoldenTargetCompounds[0] ? `/compounds/${globalGoldenTargetCompounds[0].id}` : '/dashboard/compounds'}
          />
        </section>

        <section className="container mx-auto mt-16" id="insect-grid">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">خريطة الحشرات المستهدفة</h2>
              <p className="mt-2 text-muted-foreground">كل بطاقة تقود إلى هدف ذهبي واحد مع قائمة كاملة للبروتينات القابلة للمفاضلة.</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/dashboard/targets">قارن الترتيب داخل لوحة التحكم</Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {insects.map((insect) => (
              <InsectCard key={insect.id} insect={insect} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}