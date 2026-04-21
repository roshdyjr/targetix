'use client'

import { DashboardNav } from '@/components/dashboard-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SafetyBadge } from '@/components/safety-badge'
import { Badge } from '@/components/ui/badge'
import { mockProteins, mockCompounds } from '@/lib/mock-data'

export default function ReportsPage() {
  const selectedProtein = mockProteins[0]
  const selectedCompounds = mockCompounds.slice(0, 3)

  const handleExportPDF = () => {
    alert('سيتم تصدير التقرير إلى PDF - هذه واجهة تجريبية')
  }

  const handleExportJSON = () => {
    alert('سيتم تصدير البيانات بصيغة JSON - هذه واجهة تجريبية')
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">النتائج والتقارير</h1>
            <p className="text-muted-foreground">ملخص شامل للتحليلات والمركبات المقترحة</p>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleExportJSON} variant="outline" size="sm" className="gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              تصدير JSON
            </Button>
            <Button onClick={handleExportPDF} size="sm" className="gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              تصدير PDF
            </Button>
          </div>
        </div>

        {/* Report Summary */}
        <Card className="mb-8 bg-gradient-to-l from-primary/10 to-secondary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl">ملخص التقرير</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">تاريخ التحليل</p>
                <p className="text-lg font-bold">{new Date().toLocaleDateString('ar-EG')}</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">البروتينات المحللة</p>
                <p className="text-lg font-bold">{mockProteins.length}</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">المركبات المقترحة</p>
                <p className="text-lg font-bold">{mockCompounds.length}</p>
              </div>
              <div className="bg-card/50 rounded-lg p-4 border border-border/50">
                <p className="text-sm text-muted-foreground mb-1">معدل النجاح</p>
                <p className="text-lg font-bold text-success">95%</p>
              </div>
            </div>

            <div className="bg-card/50 rounded-lg p-4 border border-border/50">
              <p className="text-sm text-muted-foreground mb-2">الحالة العامة</p>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-success animate-pulse" />
                <span className="font-semibold">التحليل مكتمل - جميع النتائج متاحة</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selected Target Protein */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">الهدف البروتيني المختار</h2>
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-1">{selectedProtein.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{selectedProtein.nameEn}</p>
                </div>
                <SafetyBadge status={selectedProtein.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">المعرّف</p>
                  <p className="font-mono">{selectedProtein.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">المصدر</p>
                  <p className="font-semibold">{selectedProtein.source}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">الوزن الجزيئي</p>
                  <p className="font-semibold">{selectedProtein.molecularWeight} kDa</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">الطول</p>
                  <p className="font-semibold">{selectedProtein.length} AA</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">الوظيفة البيولوجية</p>
                <p className="leading-relaxed">{selectedProtein.function}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">التشابه مع البروتينات البشرية</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-primary to-secondary"
                        style={{ width: `${selectedProtein.humanSimilarity}%` }}
                      />
                    </div>
                    <span className="text-xl font-bold">{selectedProtein.humanSimilarity}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">درجة الأمان</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-success to-secondary"
                        style={{ width: `${selectedProtein.safetyScore}%` }}
                      />
                    </div>
                    <span className="text-xl font-bold text-success">{selectedProtein.safetyScore}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommended Compounds */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">المركبات المثبطة الموصى بها</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {selectedCompounds.map((compound, index) => (
              <Card key={compound.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                          {index + 1}
                        </div>
                        <CardTitle className="text-lg">{compound.name}</CardTitle>
                      </div>
                      <p className="text-xs text-muted-foreground">{compound.nameEn}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">درجة الفعالية</span>
                      <span className="text-lg font-bold text-primary">{compound.effectiveness}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-primary to-secondary"
                        style={{ width: `${compound.effectiveness}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">درجة الارتباط</span>
                      <span className="text-lg font-bold">{compound.bindingScore}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-l from-chart-2 to-chart-3"
                        style={{ width: `${(compound.bindingScore / 10) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">مستوى السمية</span>
                      <Badge className="bg-success/20 text-success border-success/30">{compound.toxicity}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">التكلفة المقدرة</span>
                      <span className="text-sm font-semibold">{compound.estimatedCost}</span>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">التركيب الكيميائي</p>
                      <p className="text-sm font-mono bg-muted/30 px-2 py-1 rounded" dir="ltr">
                        {compound.structure}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Analysis Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">التوصيات والنتائج النهائية</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                النتائج الإيجابية
              </h3>
              <ul className="space-y-2 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span className="leading-relaxed">
                    تم تحديد بروتين هدف آمن للغاية مع تشابه منخفض ({selectedProtein.humanSimilarity}%) مع البروتينات
                    البشرية
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span className="leading-relaxed">
                    تم اقتراح {selectedCompounds.length} مركبات مثبطة ذات فعالية عالية (أكثر من 85%)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span className="leading-relaxed">جميع المركبات المقترحة ذات مستوى سمية منخفض أو منخفض جداً</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span className="leading-relaxed">
                    درجة أمان الهدف البروتيني عالية جداً ({selectedProtein.safetyScore}%)
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                التوصيات
              </h3>
              <ul className="space-y-2 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span className="leading-relaxed">
                    يُوصى بإجراء اختبارات معملية لتأكيد فعالية المركب {selectedCompounds[0].name}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span className="leading-relaxed">
                    إجراء دراسات إضافية للتأكد من الانتقائية في البيئة الحيوية الفعلية
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span className="leading-relaxed">
                    تقييم التأثيرات البيئية طويلة المدى للمركبات المقترحة قبل الإنتاج التجاري
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t bg-muted/20 rounded-lg p-4">
              <h3 className="font-bold mb-2">الخلاصة</h3>
              <p className="leading-relaxed">
                بناءً على التحليل الشامل، يُعتبر البروتين <strong>{selectedProtein.name}</strong> هدفاً ممتازاً
                لتطوير مبيدات حشرية آمنة. المركبات المقترحة تُظهر فعالية عالية مع مستوى أمان جيد، مما يجعلها
                مرشحة قوية للمراحل التالية من البحث والتطوير. يُنصح بمتابعة الدراسات التجريبية للتحقق من النتائج
                التنبؤية.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <Card className="mt-8 bg-muted/30">
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground">
              هذا التقرير تم إنشاؤه بواسطة Targetix AI • جميع البيانات المعروضة هي نتائج تنبؤية تتطلب التحقق
              التجريبي
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
