'use client'

import Link from 'next/link'
import { DashboardNav } from '@/components/dashboard-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SafetyBadge } from '@/components/safety-badge'
import { getAllProteins, getCompoundsForProtein, getProteinsByInsectId } from '@/data'
import { getGoldenTarget, getProteinRankingDetails } from '@/lib/scoring'
import { goldenTargetTheme } from '@/lib/golden-target-theme'
import { useState } from 'react'

const proteins = getAllProteins()

export default function DashboardPage() {
  const [proteinId, setProteinId] = useState('')
  const [source, setSource] = useState<'ncbi' | 'uniprot'>('ncbi')
  const [analyzed, setAnalyzed] = useState(false)
  const [currentProtein, setCurrentProtein] = useState(proteins[0])

  const currentAnalysis = getProteinRankingDetails(currentProtein)
  const insectGoldenTarget = getGoldenTarget(getProteinsByInsectId(currentProtein.insectId))
  const isGoldenTarget = insectGoldenTarget.id === currentProtein.id
  const leadCompound = getCompoundsForProtein(currentProtein.id)[0]

  const handleAnalyze = () => {
    const preferredSource = source === 'ncbi' ? 'NCBI' : 'UniProt'
    const sourceProteins = proteins.filter((protein) => protein.source === preferredSource)
    const normalizedQuery = proteinId.trim().toLowerCase()
    const matchedProtein = normalizedQuery
      ? proteins.find((protein) =>
          [protein.id, protein.name, protein.nameEn, protein.sequence].some((value) =>
            value.toLowerCase().includes(normalizedQuery)
          )
        )
      : undefined
    const randomProtein = sourceProteins[Math.floor(Math.random() * sourceProteins.length)] ?? proteins[0]
    const protein = matchedProtein ?? randomProtein

    setCurrentProtein(protein)
    setAnalyzed(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">تحليل البروتين</h1>
          <p className="text-muted-foreground">قم بإدخال معرّف البروتين أو التسلسل للحصول على تحليل شامل</p>
        </div>

        {/* Input Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>إدخال بيانات البروتين</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="protein-id">معرّف البروتين أو التسلسل</Label>
                <Input
                  id="protein-id"
                  placeholder="مثال: P12345 أو MKVLWAALLVTFLAGCQAK..."
                  value={proteinId}
                  onChange={(e) => setProteinId(e.target.value)}
                  className="text-left"
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label>اختر قاعدة البيانات</Label>
                <div className="flex gap-3">
                  <Button
                    variant={source === 'ncbi' ? 'default' : 'outline'}
                    onClick={() => setSource('ncbi')}
                    className="flex-1"
                  >
                    NCBI
                  </Button>
                  <Button
                    variant={source === 'uniprot' ? 'default' : 'outline'}
                    onClick={() => setSource('uniprot')}
                    className="flex-1"
                  >
                    UniProt
                  </Button>
                </div>
              </div>
            </div>

            <Button onClick={handleAnalyze} size="lg" className="w-full md:w-auto">
              تحليل البروتين
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {analyzed && (
          <div className="space-y-6">
            {/* Protein Details */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{currentProtein.name}</CardTitle>
                    <p className="text-muted-foreground">{currentProtein.nameEn}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {isGoldenTarget && <SafetyBadge status="golden" />}
                    <SafetyBadge status={currentProtein.status} />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">المعرّف</p>
                    <p className="font-mono text-lg">{currentProtein.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الحشرة الأم</p>
                    <p className="font-semibold">{currentProtein.insectName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">المصدر</p>
                    <p className="font-semibold">{currentProtein.source}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">نوع البروتين</p>
                    <p className="font-semibold">{currentProtein.proteinType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">البنية</p>
                    <p className="font-semibold">{currentProtein.structure}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الوزن الجزيئي</p>
                    <p className="font-semibold">{currentProtein.molecularWeight} kDa</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">الطول</p>
                    <p className="font-semibold">{currentProtein.length} حمض أميني</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">الوظيفة</p>
                  <p className="leading-relaxed">{currentProtein.function}</p>
                </div>

                <div className={`rounded-2xl border p-4 ${isGoldenTarget ? goldenTargetTheme.panel : 'border-primary/20 bg-primary/5'}`}>
                  <p className="text-sm text-muted-foreground mb-2">ملخص القرار</p>
                  <p className="leading-relaxed text-sm">{currentAnalysis.recommendationReason}</p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <Button asChild size="sm">
                      <Link href={`/proteins/${currentProtein.id}`}>صفحة البروتين</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/insects/${currentProtein.insectId}`}>صفحة الحشرة</Link>
                    </Button>
                    {leadCompound && (
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/compounds/${leadCompound.id}`}>أفضل مركب مرتبط</Link>
                      </Button>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">التسلسل</p>
                  <div className="bg-muted/30 rounded-lg p-4 font-mono text-sm break-all" dir="ltr">
                    {currentProtein.sequence}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Similarity Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>التشابه مع البروتينات البشرية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">نسبة التشابه</span>
                        <span className="text-2xl font-bold">{currentProtein.humanSimilarity}%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-linear-to-l from-primary to-secondary transition-all duration-500"
                          style={{ width: `${currentProtein.humanSimilarity}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-sm leading-relaxed">
                        {currentProtein.humanSimilarity < 50
                          ? 'تشابه منخفض مع البروتينات البشرية، ما يجعله مناسباً ضمن المسار الحشري الجديد.'
                          : 'تشابه مرتفع نسبياً مع البروتينات البشرية، لذا يحتاج إلى حذر إضافي قبل اقتراحه كهدف ذهبي.'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>مؤشر الأمان</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">درجة الأمان</span>
                        <span className="text-2xl font-bold text-success">{currentProtein.safetyScore}%</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-linear-to-l from-success to-secondary transition-all duration-500"
                          style={{ width: `${currentProtein.safetyScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-sm leading-relaxed">
                        {currentProtein.safetyScore >= 80
                          ? 'المؤشر يشير إلى صلاحية جيدة لهذا البروتين كمرشح آمن في رحلة الفرز الأولية.'
                          : 'المؤشر لا يزال يحتاج إلى دراسة إضافية قبل اعتماده ضمن الأهداف الموصى بها.'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Visual Chart */}
            <Card>
              <CardHeader>
                <CardTitle>التحليل المقارن</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'التشابه', value: currentProtein.humanSimilarity, color: 'bg-chart-1' },
                    { label: 'الأمان', value: currentProtein.safetyScore, color: 'bg-chart-2' },
                    { label: 'الانتقائية', value: currentProtein.selectivityScore, color: 'bg-chart-3' },
                    { label: 'درجة الهدف', value: currentAnalysis.rankingScore, color: 'bg-chart-4' },
                  ].map((item, index) => (
                    <div key={index} className="text-center p-4 rounded-lg bg-card border border-border/50">
                      <div className="relative w-24 h-24 mx-auto mb-3">
                        <svg className="w-24 h-24 transform -rotate-90">
                          <circle
                            cx="48"
                            cy="48"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            className="text-muted"
                          />
                          <circle
                            cx="48"
                            cy="48"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${(item.value / 100) * 251.2} 251.2`}
                            className={item.color.replace('bg-', 'text-')}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xl font-bold">{item.value}%</span>
                        </div>
                      </div>
                      <p className="text-sm font-medium">{item.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
