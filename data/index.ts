import { compounds } from '@/data/compounds'
import { insectCatalog } from '@/data/insects'
import type { Compound, Insect, Protein } from '@/types/models'

export const allInsects = insectCatalog
export const allProteins = insectCatalog.flatMap((insect) => insect.proteins)

export function getAllInsects(): Insect[] {
  return allInsects
}

export function getAllProteins(): Protein[] {
  return allProteins
}

export function getInsectById(id: string): Insect | undefined {
  return insectCatalog.find((insect) => insect.id === id)
}

export function getProteinById(id: string): Protein | undefined {
  return allProteins.find((protein) => protein.id === id)
}

export function getProteinsByInsectId(insectId: string): Protein[] {
  return getInsectById(insectId)?.proteins ?? []
}

export function getAllCompounds(): Compound[] {
  return compounds
}

export function getCompoundById(id: string): Compound | undefined {
  return compounds.find((compound) => compound.id === id)
}

export function getCompoundsForProtein(proteinId: string): Compound[] {
  return compounds.filter((compound) => compound.targetProteinIds.includes(proteinId))
}

export function getCompoundsForInsect(insectId: string): Compound[] {
  return compounds.filter((compound) => compound.targetInsectIds.includes(insectId))
}

export function getProteinsForCompound(compoundId: string): Protein[] {
  const compound = getCompoundById(compoundId)

  if (!compound) {
    return []
  }

  return compound.targetProteinIds
    .map((proteinId) => getProteinById(proteinId))
    .filter((protein): protein is Protein => Boolean(protein))
}

export function getInsectsForCompound(compoundId: string): Insect[] {
  const compound = getCompoundById(compoundId)

  if (!compound) {
    return []
  }

  return compound.targetInsectIds
    .map((insectId) => getInsectById(insectId))
    .filter((insect): insect is Insect => Boolean(insect))
}

export { compounds, insectCatalog }