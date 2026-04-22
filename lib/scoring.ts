import type { Protein, ProteinScoreBreakdown, RankedProtein } from '@/types/models'

const SCORE_WEIGHTS = {
  lowHumanSimilarity: 0.4,
  selectivity: 0.35,
  effectiveness: 0.25,
} as const

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, value))
}

export function getProteinScoreBreakdown(protein: Protein): ProteinScoreBreakdown {
  return {
    lowHumanSimilarity: clampScore(100 - protein.humanSimilarity),
    selectivity: clampScore(protein.selectivityScore),
    effectiveness: clampScore(protein.effectivenessScore),
  }
}

export function getProteinRankingScore(protein: Protein): number {
  const breakdown = getProteinScoreBreakdown(protein)

  return Math.round(
    breakdown.lowHumanSimilarity * SCORE_WEIGHTS.lowHumanSimilarity +
      breakdown.selectivity * SCORE_WEIGHTS.selectivity +
      breakdown.effectiveness * SCORE_WEIGHTS.effectiveness
  )
}

export function getProteinRecommendationReason(protein: Protein): string {
  const breakdown = getProteinScoreBreakdown(protein)
  const strongestAxis = [
    { key: 'lowHumanSimilarity', label: 'تشابه بشري منخفض', value: breakdown.lowHumanSimilarity },
    { key: 'selectivity', label: 'انتقائية مرتفعة', value: breakdown.selectivity },
    { key: 'effectiveness', label: 'فعالية متوقعة قوية', value: breakdown.effectiveness },
  ].sort((a, b) => b.value - a.value)

  return `يتقدم هذا الهدف بسبب ${strongestAxis[0].label} (${strongestAxis[0].value}%) مع توازن جيد بين الانتقائية والفعالية.`
}

export function getProteinRankingDetails(protein: Protein): RankedProtein {
  return {
    ...protein,
    rankingScore: getProteinRankingScore(protein),
    scoreBreakdown: getProteinScoreBreakdown(protein),
    recommendationReason: getProteinRecommendationReason(protein),
  }
}

export function rankProteins(proteins: Protein[]): RankedProtein[] {
  return proteins
    .map(getProteinRankingDetails)
    .sort((left, right) => right.rankingScore - left.rankingScore || left.humanSimilarity - right.humanSimilarity)
}

export function getRecommendedProteins(proteins: Protein[]): RankedProtein[] {
  return rankProteins(proteins).filter((protein) => protein.status === 'safe' && protein.rankingScore >= 80)
}

export function getGoldenTarget(proteins: Protein[]): Protein {
  if (proteins.length === 0) {
    throw new Error('getGoldenTarget requires at least one protein')
  }

  return rankProteins(proteins)[0]
}