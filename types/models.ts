export type ProteinSource = 'NCBI' | 'UniProt'

export type ProteinStatus = 'safe' | 'danger' | 'warning'

export type SafetyStatus = ProteinStatus | 'recommended' | 'golden'

export type ProteinType = 'عصبي' | 'هيكلي' | 'إنزيمي' | 'هرموني'

export type ToxicityLevel = 'منخفض جداً' | 'منخفض' | 'متوسط' | 'مرتفع'

export interface Protein {
  id: string
  insectId: string
  insectName: string
  insectNameEn: string
  name: string
  nameEn: string
  proteinType: ProteinType
  source: ProteinSource
  organism: string
  function: string
  sequence: string
  humanSimilarity: number
  safetyScore: number
  selectivityScore: number
  effectivenessScore: number
  status: ProteinStatus
  structure: string
  molecularWeight: number
  length: number
  pdbReference?: string
}

export interface Insect {
  id: string
  name: string
  nameEn: string
  habitat: string
  priority: 'critical' | 'high' | 'medium'
  description: string
  proteins: Protein[]
}

export interface Compound {
  id: string
  name: string
  nameEn: string
  effectiveness: number
  bindingScore: number
  toxicity: ToxicityLevel
  structure: string
  description: string
  estimatedCost: 'منخفض' | 'متوسط' | 'مرتفع'
  targetProteinIds: string[]
  targetInsectIds: string[]
}

export interface ProteinScoreBreakdown {
  lowHumanSimilarity: number
  selectivity: number
  effectiveness: number
}

export interface RankedProtein extends Protein {
  rankingScore: number
  scoreBreakdown: ProteinScoreBreakdown
  recommendationReason: string
}