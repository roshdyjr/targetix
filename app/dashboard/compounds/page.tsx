'use client'

import { DashboardNav } from '@/components/dashboard-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getAllCompounds, getProteinById } from '@/data'
import { useState } from 'react'
import Link from 'next/link'

const compounds = getAllCompounds()

const toxicityOrder = {
  'منخفض جداً': 0,
  منخفض: 1,
  متوسط: 2,
  مرتفع: 3,
} as const

export default function CompoundsPage() {
  const [sortBy, setSortBy] = useState<'effectiveness' | 'binding' | 'toxicity'>('effectiveness')
  const [selectedCompounds, setSelectedCompounds] = useState<string[]>([])

  const sortedCompounds = [...compounds].sort((a, b) => {
    if (sortBy === 'effectiveness') return b.effectiveness - a.effectiveness
    if (sortBy === 'binding') return b.bindingScore - a.bindingScore
    return toxicityOrder[a.toxicity] - toxicityOrder[b.toxicity]
  })

  const toggleSelect = (id: string) => {
    setSelectedCompounds((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    )
  }

  const getToxicityColor = (toxicity: string) => {
    if (toxicity === 'منخفض جداً') return 'bg-success/20 text-success border-success/30'
    if (toxicity === 'منخفض') return 'bg-primary/20 text-primary border-primary/30'
    return 'bg-warning/20 text-warning border-warning/30'
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">المركبات المقترحة</h1>
          <p className="text-muted-foreground">مركبات مثبطة محتملة مع درجات الفعالية والأمان</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">إجمالي المركبات</p>
              <p className="text-3xl font-bold">{compounds.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">مركبات مختارة</p>
              <p className="text-3xl font-bold text-primary">{selectedCompounds.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">متوسط الفعالية</p>
              <p className="text-3xl font-bold">
                {Math.round(compounds.reduce((acc, c) => acc + c.effectiveness, 0) / compounds.length)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">متوسط الارتباط</p>
              <p className="text-3xl font-bold">
                {(compounds.reduce((acc, c) => acc + c.bindingScore, 0) / compounds.length).toFixed(1)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">منخفض السمية</p>
              <p className="text-3xl font-bold text-success">
                {compounds.filter((c) => c.toxicity.includes('منخفض')).length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>خيارات الترتيب والعرض</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-2">ترتيب حسب</p>
                <div className="flex gap-2">
                  <Button
                    variant={sortBy === 'effectiveness' ? 'default' : 'outline'}
                    onClick={() => setSortBy('effectiveness')}
                    size="sm"
                  >
                    الفعالية
                  </Button>
                  <Button
                    variant={sortBy === 'binding' ? 'default' : 'outline'}
                    onClick={() => setSortBy('binding')}
                    size="sm"
                  >
                    درجة الارتباط
                  </Button>
                  <Button
                    variant={sortBy === 'toxicity' ? 'default' : 'outline'}
                    onClick={() => setSortBy('toxicity')}
                    size="sm"
                  >
                    السمية
                  </Button>
                </div>
              </div>

              {selectedCompounds.length > 0 && (
                <Link href="/dashboard/reports">
                  <Button size="sm" className="gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    إنشاء تقرير ({selectedCompounds.length})
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Compounds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCompounds.map((compound) => {
            const isSelected = selectedCompounds.includes(compound.id)
            const targetNames = compound.targetProteinIds
              .map((proteinId) => getProteinById(proteinId)?.name)
              .filter(Boolean)
              .slice(0, 2)
              .join('، ')

            return (
              <Card
                key={compound.id}
                className={`transition-all hover:scale-[1.02] ${
                  isSelected ? 'border-primary/70 bg-primary/5' : 'border-border/50'
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{compound.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">{compound.nameEn}</p>
                    </div>
                    <button
                      onClick={() => toggleSelect(compound.id)}
                      className={`h-6 w-6 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-primary border-primary text-primary-foreground'
                          : 'border-muted-foreground/30'
                      }`}
                    >
                      {isSelected && (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Effectiveness Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">درجة الفعالية</span>
                      <span className="text-lg font-bold text-primary">{compound.effectiveness}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-linear-to-l from-primary to-secondary"
                        style={{ width: `${compound.effectiveness}%` }}
                      />
                    </div>
                  </div>

                  {/* Binding Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">درجة الارتباط</span>
                      <span className="text-lg font-bold">{compound.bindingScore}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-linear-to-l from-chart-2 to-chart-3"
                        style={{ width: `${(compound.bindingScore / 10) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 pt-2 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">مستوى السمية</span>
                      <Badge className={getToxicityColor(compound.toxicity)}>{compound.toxicity}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">التكلفة المقدرة</span>
                      <span className="text-sm font-semibold">{compound.estimatedCost}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-muted-foreground">أبرز الأهداف</span>
                      <span className="text-sm font-semibold text-right">{targetNames || 'استهداف متعدد'}</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">التركيب الكيميائي</p>
                      <p className="text-sm font-mono" dir="ltr">
                        {compound.structure}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="pt-2 border-t">
                    <p className="text-xs leading-relaxed text-muted-foreground">{compound.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/compounds/${compound.id}#docking`}>محاكاة الالتحام</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant={isSelected ? 'default' : 'secondary'}
                      onClick={() => toggleSelect(compound.id)}
                      className="flex-1"
                    >
                      {isSelected ? 'تم الاختيار' : 'اختيار'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Top Performers Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">المركبات الأكثر فعالية</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {sortedCompounds
              .filter((c) => c.effectiveness >= 90)
              .map((compound, index) => (
                <Card key={compound.id} className="bg-linear-to-br from-primary/10 to-secondary/10 border-primary/30">
                  <CardContent className="p-6 text-center">
                    <div className="text-5xl font-bold text-primary mb-2">#{index + 1}</div>
                    <h3 className="text-xl font-bold mb-1">{compound.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{compound.nameEn}</p>
                    <div className="flex items-center justify-center gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">الفعالية</p>
                        <p className="text-2xl font-bold text-primary">{compound.effectiveness}%</p>
                      </div>
                      <div className="h-12 w-px bg-border" />
                      <div>
                        <p className="text-xs text-muted-foreground">الارتباط</p>
                        <p className="text-2xl font-bold">{compound.bindingScore}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">
                      {compound.targetProteinIds
                        .map((proteinId) => getProteinById(proteinId)?.name)
                        .filter(Boolean)
                        .join('، ')}
                    </p>
                    <Button asChild size="sm" variant="outline" className="mt-4 w-full">
                      <Link href={`/compounds/${compound.id}`}>صفحة المركب</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </main>
    </div>
  )
}
