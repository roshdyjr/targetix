'use client'

import { DashboardNav } from '@/components/dashboard-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SafetyBadge } from '@/components/safety-badge'
import { mockProteins } from '@/lib/mock-data'
import { useState } from 'react'
import Link from 'next/link'

export default function TargetsPage() {
  const [safetyFilter, setSafetyFilter] = useState<'all' | 'safe' | 'danger'>('all')
  const [sortBy, setSortBy] = useState<'safety' | 'similarity'>('safety')

  const filteredProteins = mockProteins
    .filter((p) => {
      if (safetyFilter === 'all') return true
      return p.status === safetyFilter
    })
    .sort((a, b) => {
      if (sortBy === 'safety') {
        return b.safetyScore - a.safetyScore
      }
      return a.humanSimilarity - b.humanSimilarity
    })

  const recommendedTargets = filteredProteins.filter((p) => p.safetyScore >= 90)

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">اختيار الأهداف البروتينية</h1>
          <p className="text-muted-foreground">اختر الأهداف الأكثر أماناً وفعالية لتطوير المبيدات</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">إجمالي البروتينات</p>
              <p className="text-3xl font-bold">{mockProteins.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">أهداف آمنة</p>
              <p className="text-3xl font-bold text-success">{mockProteins.filter((p) => p.status === 'safe').length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">أهداف موصى بها</p>
              <p className="text-3xl font-bold text-primary">{recommendedTargets.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">متوسط الأمان</p>
              <p className="text-3xl font-bold">
                {Math.round(mockProteins.reduce((acc, p) => acc + p.safetyScore, 0) / mockProteins.length)}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>خيارات التصفية والترتيب</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium mb-2">التصفية حسب مستوى الأمان</p>
                <div className="flex gap-2">
                  <Button
                    variant={safetyFilter === 'all' ? 'default' : 'outline'}
                    onClick={() => setSafetyFilter('all')}
                    size="sm"
                  >
                    الكل
                  </Button>
                  <Button
                    variant={safetyFilter === 'safe' ? 'default' : 'outline'}
                    onClick={() => setSafetyFilter('safe')}
                    size="sm"
                  >
                    آمن فقط
                  </Button>
                  <Button
                    variant={safetyFilter === 'danger' ? 'default' : 'outline'}
                    onClick={() => setSafetyFilter('danger')}
                    size="sm"
                  >
                    خطر
                  </Button>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-sm font-medium mb-2">الترتيب حسب</p>
                <div className="flex gap-2">
                  <Button
                    variant={sortBy === 'safety' ? 'default' : 'outline'}
                    onClick={() => setSortBy('safety')}
                    size="sm"
                  >
                    درجة الأمان
                  </Button>
                  <Button
                    variant={sortBy === 'similarity' ? 'default' : 'outline'}
                    onClick={() => setSortBy('similarity')}
                    size="sm"
                  >
                    التشابه البشري
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Targets Section */}
        {recommendedTargets.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>الأهداف الموصى بها</span>
              <SafetyBadge status="recommended" />
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {recommendedTargets.map((protein) => (
                <Card key={protein.id} className="border-primary/50 bg-primary/5">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{protein.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{protein.nameEn}</p>
                      </div>
                      <SafetyBadge status={protein.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">المعرّف</p>
                        <p className="font-mono text-sm">{protein.id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">المصدر</p>
                        <p className="text-sm font-semibold">{protein.source}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">الوظيفة</p>
                      <p className="text-sm leading-relaxed">{protein.function}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">التشابه البشري</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary"
                              style={{ width: `${protein.humanSimilarity}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold">{protein.humanSimilarity}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">درجة الأمان</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-success"
                              style={{ width: `${protein.safetyScore}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-success">{protein.safetyScore}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        عرض التفاصيل
                      </Button>
                      <Link href="/dashboard/compounds" className="flex-1">
                        <Button size="sm" className="w-full">
                          اقتراح المركبات
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Targets Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            جميع الأهداف ({filteredProteins.length})
          </h2>
          <div className="space-y-4">
            {filteredProteins.map((protein) => (
              <Card key={protein.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Left: Info */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold mb-1">{protein.name}</h3>
                          <p className="text-sm text-muted-foreground">{protein.nameEn}</p>
                        </div>
                        <SafetyBadge status={protein.status} />
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">المعرّف</p>
                          <p className="font-mono text-sm">{protein.id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">المصدر</p>
                          <p className="text-sm font-semibold">{protein.source}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">الوزن الجزيئي</p>
                          <p className="text-sm font-semibold">{protein.molecularWeight} kDa</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">الطول</p>
                          <p className="text-sm font-semibold">{protein.length} AA</p>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed">{protein.function}</p>
                    </div>

                    {/* Right: Scores */}
                    <div className="md:w-64 space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground">التشابه البشري</span>
                          <span className="text-sm font-bold">{protein.humanSimilarity}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-l from-primary to-secondary"
                            style={{ width: `${protein.humanSimilarity}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground">درجة الأمان</span>
                          <span className="text-sm font-bold text-success">{protein.safetyScore}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-l from-success to-secondary"
                            style={{ width: `${protein.safetyScore}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          التفاصيل
                        </Button>
                        <Link href="/dashboard/compounds" className="flex-1">
                          <Button size="sm" className="w-full">
                            المركبات
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
