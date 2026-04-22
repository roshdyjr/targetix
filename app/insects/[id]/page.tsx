import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GoldenTargetCard } from '@/components/golden-target-card'
import { Navbar } from '@/components/navbar'
import { ProteinCard } from '@/components/protein-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getCompoundsForInsect, getCompoundsForProtein, getInsectById } from '@/data'
import { rankProteins } from '@/lib/scoring'

interface InsectDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function InsectDetailPage({ params }: InsectDetailPageProps) {
  const { id } = await params
  const insect = getInsectById(id)

  if (!insect) {
    notFound()
  }

  const rankedProteins = rankProteins(insect.proteins)
  const goldenTarget = rankedProteins[0]
  const relatedCompounds = getCompoundsForInsect(insect.id)
  const leadCompound = getCompoundsForProtein(goldenTarget.id)[0]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pb-20 pt-28">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-secondary">Insect Detail</p>
            <h1 className="text-4xl font-bold md:text-5xl">{insect.name}</h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">{insect.description}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline">
              <Link href="/insects">العودة إلى قائمة الحشرات</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/targets">افتح لوحة الترتيب</Link>
            </Button>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          {[
            { label: 'إجمالي البروتينات', value: insect.proteins.length.toString() },
            { label: 'أهداف آمنة', value: insect.proteins.filter((protein) => protein.status === 'safe').length.toString() },
            { label: 'مركبات مرتبطة', value: relatedCompounds.length.toString() },
            { label: 'الموطن الأساسي', value: insect.habitat },
          ].map((metric) => (
            <Card key={metric.label} className="border-border/50 bg-card/55">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="mt-3 text-2xl font-bold">{metric.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-10">
          <GoldenTargetCard
            protein={goldenTarget}
            compoundCount={getCompoundsForProtein(goldenTarget.id).length}
            compoundHref={leadCompound ? `/compounds/${leadCompound.id}` : '/dashboard/compounds'}
            showInsectLink={false}
          />
        </div>

        <section className="mb-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">المركبات المرتبطة بهذه الحشرة</h2>
              <p className="mt-2 text-muted-foreground">يمكنك الآن متابعة الدورة كاملة حتى صفحة المركب والتقرير.</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/dashboard/reports">افتح التقرير النهائي</Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {relatedCompounds.map((compound) => (
              <Card key={compound.id} className="border-border/50 bg-card/55">
                <CardContent className="space-y-4 p-5">
                  <div>
                    <p className="text-lg font-semibold">{compound.name}</p>
                    <p className="text-sm text-muted-foreground">{compound.nameEn}</p>
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">{compound.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">الفعالية</span>
                    <span className="font-semibold">{compound.effectiveness}%</span>
                  </div>
                  <Button asChild className="w-full" size="sm">
                    <Link href={`/compounds/${compound.id}`}>افتح صفحة المركب</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">جميع بروتينات {insect.name}</h2>
              <p className="mt-2 text-muted-foreground">الترتيب أدناه يستخدم المعادلة نفسها المعتمدة لتحديد الهدف الذهبي.</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {rankedProteins.map((protein, index) => (
              <ProteinCard
                key={protein.id}
                protein={protein}
                showReason={index === 0}
                highlighted={protein.id === goldenTarget.id}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}