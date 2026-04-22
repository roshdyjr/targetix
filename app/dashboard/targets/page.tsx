'use client'

import { DashboardNav } from '@/components/dashboard-nav'
import { GoldenTargetCard } from '@/components/golden-target-card'
import { ProteinCard } from '@/components/protein-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAllInsects, getAllProteins, getCompoundsForProtein } from '@/data'
import { rankProteins } from '@/lib/scoring'
import type { ProteinStatus, ProteinType } from '@/types/models'
import { useState } from 'react'

const rankedProteins = rankProteins(getAllProteins())
const insectCount = getAllInsects().length
const proteinTypes = Array.from(new Set(rankedProteins.map((protein) => protein.proteinType)))

export default function TargetsPage() {
  const [safetyFilter, setSafetyFilter] = useState<'all' | ProteinStatus>('all')
  const [proteinType, setProteinType] = useState<'all' | ProteinType>('all')
  const [sortBy, setSortBy] = useState<'ranking' | 'safety' | 'similarity'>('ranking')

  const filteredProteins = rankedProteins
    .filter((p) => {
      if (safetyFilter === 'all') return true
      return p.status === safetyFilter
    })
    .filter((p) => {
      if (proteinType === 'all') return true
      return p.proteinType === proteinType
    })
    .sort((a, b) => {
      if (sortBy === 'ranking') {
        return b.rankingScore - a.rankingScore
      }
      if (sortBy === 'safety') {
        return b.safetyScore - a.safetyScore
      }
      return a.humanSimilarity - b.humanSimilarity
    })

  const recommendedTargets = filteredProteins.filter((p) => p.status === 'safe' && p.rankingScore >= 80)
  const topTarget = filteredProteins[0]
  const averageTargetScore = filteredProteins.length
    ? Math.round(filteredProteins.reduce((acc, protein) => acc + protein.rankingScore, 0) / filteredProteins.length)
    : 0

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">اختيار الأهداف البروتينية</h1>
          <p className="text-muted-foreground">اختر الأهداف الأكثر أماناً وفعالية لتطوير المبيدات</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">إجمالي البروتينات</p>
              <p className="text-3xl font-bold">{rankedProteins.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">أهداف آمنة</p>
              <p className="text-3xl font-bold text-success">{rankedProteins.filter((p) => p.status === 'safe').length}</p>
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
              <p className="text-sm text-muted-foreground mb-1">متوسط درجة الهدف</p>
              <p className="text-3xl font-bold">{averageTargetScore}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">الحشرات المغطاة</p>
              <p className="text-3xl font-bold">{insectCount}</p>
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
                    variant={sortBy === 'ranking' ? 'default' : 'outline'}
                    onClick={() => setSortBy('ranking')}
                    size="sm"
                  >
                    الهدف الذهبي
                  </Button>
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

              <div className="flex-1">
                <p className="text-sm font-medium mb-2">نوع البروتين</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={proteinType === 'all' ? 'default' : 'outline'}
                    onClick={() => setProteinType('all')}
                    size="sm"
                  >
                    الكل
                  </Button>
                  {proteinTypes.map((type) => (
                    <Button
                      key={type}
                      variant={proteinType === type ? 'default' : 'outline'}
                      onClick={() => setProteinType(type)}
                      size="sm"
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {topTarget && (
          <div className="mb-8">
            <GoldenTargetCard
              protein={topTarget}
              compoundCount={getCompoundsForProtein(topTarget.id).length}
              compoundHref={getCompoundsForProtein(topTarget.id)[0] ? `/compounds/${getCompoundsForProtein(topTarget.id)[0].id}` : '/dashboard/compounds'}
            />
          </div>
        )}

        {recommendedTargets.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">الأهداف الموصى بها</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {recommendedTargets.slice(0, 4).map((protein) => (
                <ProteinCard key={protein.id} protein={protein} />
              ))}
            </div>
          </div>
        )}

        {/* All Targets Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            جميع الأهداف ({filteredProteins.length})
          </h2>
          {filteredProteins.length > 0 ? (
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredProteins.map((protein) => (
                <ProteinCard key={protein.id} protein={protein} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-muted-foreground">
                لا توجد بروتينات مطابقة للفلاتر الحالية. جرّب توسيع مستوى الأمان أو تغيير نوع البروتين.
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
