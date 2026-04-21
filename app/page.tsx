import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

const heroMetrics = [
  { value: '12K+', label: 'بروتين تم تقييمه في سيناريوهات محاكاة' },
  { value: '89%', label: 'دقة أولية في فرز الأهداف الانتقائية' },
  { value: '4x', label: 'تسريع متوقع لدورة الاكتشاف المبكر' },
]

const workflowSteps = [
  {
    step: '01',
    title: 'إدخال البيانات',
    description: 'أدخل معرّف البروتين أو التسلسل مباشرة من قواعد بيانات NCBI أو UniProt مع تتبع المصدر.',
  },
  {
    step: '02',
    title: 'تحليل البروتينات',
    description: 'يقارن محرك الذكاء الاصطناعي بين البروتينات الحشرية والبشرية ويقيس الفجوة الانتقائية.',
  },
  {
    step: '03',
    title: 'اختيار الأهداف',
    description: 'يتم ترتيب الأهداف الأعلى أماناً وفق التشابه البشري، الوظيفة الحيوية، وقابلية التثبيط.',
  },
  {
    step: '04',
    title: 'اقتراح المركبات',
    description: 'تحصل على قائمة مركبات مرشحة مع فعالية متوقعة ودرجات ارتباط أولية قابلة للمراجعة.',
  },
]

const impactMetrics = [
  { value: '72%', title: 'خفض وقت الفرز', description: 'تقليل الوقت اللازم للانتقال من البيانات الخام إلى قائمة أهداف قابلة للاختبار.' },
  { value: '31%', title: 'تقليل المخاطر', description: 'إبراز الأهداف الأقل تشابهاً مع البشر لتقليل احتمالات السمية غير المقصودة.' },
  { value: '18', title: 'نقطة تقييم', description: 'مزيج من مؤشرات الانتقائية والبنية والارتباط لتكوين قرار أكثر صلابة.' },
  { value: '24/7', title: 'جاهزية العرض', description: 'واجهة جاهزة للعروض الأكاديمية والنماذج الأولية دون الحاجة إلى تكامل خلفي.' },
]

const researchFlow = [
  {
    title: 'التقاط البيانات',
    description: 'ربط سريع مع المعرفات المرجعية والتسلسلات الحيوية مع الحفاظ على مصدر كل مدخلة.',
  },
  {
    title: 'مقارنة السلامة',
    description: 'موازنة فورية بين التشابه البشري ودرجة الأمان لتحديد الإشارات عالية الأولوية.',
  },
  {
    title: 'الانتقال للمركبات',
    description: 'توجيه النتائج مباشرة نحو المركبات المقترحة والتقرير النهائي لسهولة العرض والمراجعة.',
  },
]

const platformModules = [
  {
    code: 'ANL-01',
    title: 'محلل البروتين',
    description: 'واجهة إدخال وتحليل سريعة تترجم التسلسلات إلى مؤشرات واضحة للسلامة والانتقائية.',
    highlight: 'تحليل تفصيلي للوظيفة والبنية',
    routeHint: '/dashboard',
  },
  {
    code: 'TGT-02',
    title: 'مصفوفة الأهداف',
    description: 'فرز بصري للأهداف اعتماداً على التشابه البشري ودرجات الأمان والتوصية.',
    highlight: 'ترتيب مباشر للأهداف الموصى بها',
    routeHint: '/dashboard/targets',
  },
  {
    code: 'CMP-03',
    title: 'اقتراح المركبات',
    description: 'بطاقات مركبات جاهزة للمراجعة مع مؤشرات الفعالية والارتباط والتكلفة.',
    highlight: 'محاكاة التحام واجهية للاختبار السريع',
    routeHint: '/dashboard/compounds',
  },
  {
    code: 'REP-04',
    title: 'تقارير القرار',
    description: 'تلخيص النتائج في تقرير علمي نظيف يصلح للمناقشة الأكاديمية أو عرض المستثمرين.',
    highlight: 'تصدير تجريبي إلى PDF و JSON',
    routeHint: '/dashboard/reports',
  },
]

const benefits = [
  {
    title: 'تسريع القرار العلمي',
    description: 'بدلاً من التنقل بين جداول مشتتة، تحصل على لوحة موحدة تجمع التحليل والترتيب والتقرير.',
  },
  {
    title: 'موثوقية أعلى في السلامة',
    description: 'يتم إبراز أهداف أقل تشابهاً مع البشر قبل الوصول إلى مرحلة اقتراح المركبات.',
  },
  {
    title: 'قابلية توسع واضحة',
    description: 'هيكل التطبيق منظم لإضافة واجهات API، قواعد بيانات، ونماذج ذكاء اصطناعي لاحقاً.',
  },
]

const audienceGroups = [
  {
    title: 'الباحثون الأكاديميون',
    description: 'لعرض فرضيات الاستهداف بسرعة وبطريقة بصرية مقنعة داخل المشاريع البحثية.',
  },
  {
    title: 'فرق التطوير الحيوي',
    description: 'للمفاضلة بين أهداف متعددة قبل استثمار الوقت في الاختبارات المخبرية المكلفة.',
  },
  {
    title: 'طلاب الدراسات العليا',
    description: 'كنموذج عملي يشرح العلاقة بين البروتينات الانتقائية وسلامة المبيدات الحديثة.',
  },
  {
    title: 'حاضنات الابتكار',
    description: 'لعرض قيمة المنتج العلمي بسرعة أمام لجان التقييم والمستثمرين والشركاء.',
  },
]

const faqs = [
  {
    question: 'هل المنصة مرتبطة بقاعدة بيانات حقيقية حالياً؟',
    answer: 'الإصدار الحالي عبارة عن MVP ببيانات تجريبية، لكنه منظم لربط واجهات NCBI و UniProt لاحقاً دون إعادة بناء الواجهة.',
  },
  {
    question: 'كيف يتم تقدير السلامة في هذا النموذج؟',
    answer: 'المؤشرات الحالية تعتمد على بيانات محاكاة توضح كيف يمكن مقارنة التشابه البشري ودرجة الانتقائية وعرضها بصرياً.',
  },
  {
    question: 'هل يمكن استخدامه في عرض مشروع تخرج؟',
    answer: 'نعم، الواجهة مهيأة لعرض رحلة العمل كاملة من التحليل حتى التقرير مع لغة عربية واتجاه RTL مناسبين للعروض الرسمية.',
  },
  {
    question: 'ما الخطوة التالية لتطوير المنتج؟',
    answer: 'إضافة تكامل API، مصادقة حقيقية عند الحاجة، ووحدة تشغيل لنماذج تصنيف أو محاكاة ارتباط أكثر تقدماً.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden px-4 pb-20 pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(81,126,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(55,197,163,0.14),transparent_35%)]" />
        <div className="absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">منصة بحثية عربية لتحديد الأهداف البيولوجية الانتقائية</span>
              </div>

              <h1 className="mb-6 text-5xl font-bold leading-tight text-balance md:text-6xl lg:text-7xl">
                منصة Targetix AI
                <span className="mt-3 block bg-linear-to-l from-primary via-chart-2 to-secondary bg-clip-text text-transparent">
                  لاكتشاف أهداف بروتينية أكثر أماناً
                </span>
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-muted-foreground text-pretty md:text-2xl">
                واجهة SaaS متقدمة تساعد الباحثين على مقارنة البروتينات الحشرية بالبشرية، ترتيب الأهداف الانتقائية،
                واقتراح مركبات مثبطة قابلة للعرض والتقييم في دقائق.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="h-12 px-8 text-lg">
                  <Link href="/dashboard">ابدأ التحليل</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 text-lg">
                  <Link href="/dashboard/targets">استكشف الأهداف</Link>
                </Button>
              </div>

              <Link
                href="#research-flow"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
              >
                <span>اطلع على رحلة العمل العلمية</span>
                <span aria-hidden="true">←</span>
              </Link>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-border/50 bg-card/60 p-4 backdrop-blur-sm"
                  >
                    <p className="mb-2 text-3xl font-bold text-foreground">{metric.value}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <Card className="relative overflow-hidden border-primary/20 bg-card/75 shadow-2xl shadow-primary/10 backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent" />
              <CardContent className="space-y-6 p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm text-secondary">لوحة القرار العلمي</p>
                    <h2 className="text-2xl font-bold">مؤشرات جاهزة للعروض السريعة</h2>
                  </div>
                  <div className="rounded-full border border-success/20 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                    جاهز للمراجعة
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: 'درجة الأمان', value: '94%', tone: 'text-success' },
                    { label: 'التشابه البشري', value: '18%', tone: 'text-primary' },
                    { label: 'أفضل هدف', value: 'AChE-2', tone: 'text-foreground' },
                    { label: 'أفضل مركب', value: 'TX-447', tone: 'text-chart-2' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-border/50 bg-background/50 p-4">
                      <p className="mb-2 text-sm text-muted-foreground">{item.label}</p>
                      <p className={`text-2xl font-bold ${item.tone}`}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-border/50 bg-background/40 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-semibold">تسلسل التقييم</h3>
                    <span className="text-xs text-muted-foreground">من البيانات إلى التقرير</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: 'فهرسة التسلسلات', width: '92%' },
                      { label: 'حساب الانتقائية', width: '84%' },
                      { label: 'ترشيح المركبات', width: '76%' },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span>{item.label}</span>
                          <span className="text-muted-foreground">{item.width}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted/70">
                          <div
                            className="h-full rounded-full bg-linear-to-l from-primary via-chart-2 to-secondary"
                            style={{ width: item.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {['NCBI', 'UniProt', 'Docking Mock'].map((tag) => (
                    <div
                      key={tag}
                      className="rounded-xl border border-border/40 bg-background/40 px-4 py-3 text-center text-sm font-medium text-muted-foreground"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="container mx-auto">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {impactMetrics.map((item) => (
              <Card key={item.title} className="border-border/50 bg-card/55">
                <CardContent className="p-6">
                  <p className="mb-3 text-sm text-muted-foreground">{item.title}</p>
                  <div className="mb-3 flex items-end gap-2">
                    <span className="text-4xl font-bold text-foreground">{item.value}</span>
                    <span className="pb-1 text-xs uppercase tracking-[0.22em] text-primary">Targetix</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-card/30 px-4 py-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">كيف يعمل النظام</h2>
            <p className="text-xl text-muted-foreground">سير عمل منظم يحول البيانات البيولوجية إلى قرار بحثي قابل للتنفيذ</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {workflowSteps.map((item) => (
              <Card key={item.step} className="relative border-border/50 bg-card/50 transition-colors hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
                        {item.step}
                      </div>
                      <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Pipeline</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="research-flow" className="px-4 py-20">
        <div className="container mx-auto">
          <div className="mb-16 max-w-3xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-secondary">Scientific Flow</p>
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">عناصر إضافية تدعم رحلة الباحث من البداية للنهاية</h2>
            <p className="text-xl leading-relaxed text-muted-foreground">
              لم نكتف بواجهة هبوط تسويقية، بل أضفنا طبقات توضح سير البيانات، من أين تأتي، وكيف تتحول إلى قرار علمي
              مفهوم وقابل للعرض.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
            <Card className="border-border/50 bg-card/55">
              <CardContent className="p-6 md:p-8">
                <div className="space-y-6">
                  {researchFlow.map((item, index) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-bold text-primary">
                          0{index + 1}
                        </div>
                        {index < researchFlow.length - 1 && <div className="mt-3 h-full w-px bg-border/70" />}
                      </div>
                      <div className="pb-6">
                        <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                        <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card className="border-border/50 bg-card/55">
                <CardContent className="p-6">
                  <p className="mb-4 text-sm font-medium text-secondary">مصادر البيانات</p>
                  <div className="space-y-3">
                    {[
                      'التسلسلات البروتينية المرجعية من UniProt',
                      'المعرّفات والبيانات الوظيفية من NCBI',
                      'نتائج مقارنة ومحاكاة تعرض في لوحة موحدة',
                    ].map((item) => (
                      <div key={item} className="rounded-xl border border-border/50 bg-background/45 p-4 text-sm text-muted-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-linear-to-l from-primary/10 to-secondary/10">
                <CardContent className="p-6">
                  <p className="mb-3 text-sm font-medium text-primary">منهجية تقليل المخاطر</p>
                  <h3 className="mb-3 text-2xl font-bold">انتقائية أولاً</h3>
                  <p className="mb-5 leading-relaxed text-muted-foreground">
                    يتم إبراز البروتينات التي تملك فجوة أوضح بين الحشرة والإنسان قبل الانتقال لاقتراح المركبات،
                    ما يجعل العرض أكثر منطقية أمام لجان التقييم العلمية.
                  </p>
                  <div className="flex items-center justify-between rounded-xl border border-border/50 bg-background/45 px-4 py-3">
                    <span className="text-sm text-muted-foreground">درجة ثقة العرض</span>
                    <span className="text-xl font-bold text-success">مرتفعة</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="platform-modules" className="bg-card/30 px-4 py-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">وحدات المنصة</h2>
            <p className="text-xl text-muted-foreground">المكونات الأساسية التي تشكل تجربة المنتج من التحليل حتى التقرير</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {platformModules.map((module) => (
              <Card key={module.code} className="border-border/50 bg-card/60">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {module.code}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">{module.routeHint}</span>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold">{module.title}</h3>
                  <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">{module.description}</p>
                  <div className="rounded-2xl border border-border/50 bg-background/45 px-4 py-3 text-sm font-medium text-secondary">
                    {module.highlight}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="px-4 py-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">الفوائد الرئيسية</h2>
            <p className="text-xl text-muted-foreground">لماذا تبدو Targetix AI مناسبة كنموذج MVP علمي موثوق؟</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {benefits.map((item) => (
              <Card key={item.title} className="border-border/50 bg-card/55 transition-transform hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-secondary/20 text-lg font-bold text-primary">
                    {item.title.slice(0, 2)}
                  </div>
                  <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="audience" className="bg-card/30 px-4 py-20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">الفئات المستهدفة</h2>
            <p className="text-xl text-muted-foreground">من يمكنه الاستفادة من Targetix AI؟</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {audienceGroups.map((item) => (
              <Card key={item.title} className="border-border/50 bg-card/50">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-4xl font-bold md:text-5xl">الأسئلة الشائعة</h2>
            <p className="text-xl text-muted-foreground">إجابات مختصرة على أكثر ما قد تحتاجه قبل عرض المنصة أو تطويرها</p>
          </div>

          <Card className="border-border/50 bg-card/60">
            <CardContent className="p-6 md:p-8">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((item) => (
                  <AccordionItem key={item.question} value={item.question}>
                    <AccordionTrigger className="text-right text-base">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container mx-auto">
          <Card className="border-primary/30 bg-linear-to-l from-primary/20 via-background to-secondary/20">
            <CardContent className="p-12 text-center">
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-secondary">Next Step</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">ابدأ من المركبات أو ارجع للتحليل عند الحاجة</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                كل جزء من الرحلة صار له وجهة مختلفة وواضحة. ابدأ من النقطة التي تريد عرضها أو من المرحلة التي تريد
                تطويرها لاحقاً.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="h-12 px-8 text-lg">
                  <Link href="/dashboard/compounds">راجع المركبات المقترحة</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border/40 py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Targetix AI. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  )
}
