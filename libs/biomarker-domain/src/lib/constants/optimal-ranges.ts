/**
 * DECISION: Ranges based on longevity literature (not just standard clinical reference)
 * 
 * Sources:
 * - HbA1c < 5.4%: Associated with lower cardiovascular risk (Khaw et al., 2004)
 * - CRP < 1.0 mg/L: Low systemic inflammation (Ridker, 2003)
 * - Vitamin D 40-60 ng/mL: Optimal functional range (Holick, 2007)
 */

import { LongevityOptimalRanges } from "@biostack/shared-types";

export const LONGEVITY_OPTIMAL_RANGES: LongevityOptimalRanges = {
  hba1c: { min: 4.0, max: 5.4, unit: 'percent' },
  crp: { min: 0, max: 1.0, unit: 'mg/L' },
  vitaminD: { min: 40, max: 60, unit: 'ng/mL' },
} as const;