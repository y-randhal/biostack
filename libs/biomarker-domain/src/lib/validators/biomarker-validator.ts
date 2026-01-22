import type {
  BloodTest,
  BloodTestAnalysis,
  BiomarkerResult,
  BiomarkerStatus,
  BiomarkerRange,
} from '@biostack/shared-types';
import { LONGEVITY_OPTIMAL_RANGES } from '../constants/optimal-ranges';

/**
 * ARCHITECTURAL DECISION: Pure functions without side effects
 * - Facilitates unit testing
 * - Enables functional composition
 * - Guarantees predictability
 */

/** Determines status based on value and optimal range */
function evaluateStatus(value: number, range: BiomarkerRange): BiomarkerStatus {
  if (value >= range.min && value <= range.max) {
    return 'optimal';
  }
  
  const deviation = value < range.min 
    ? (range.min - value) / range.min 
    : (value - range.max) / range.max;
  
  return deviation > 0.3 ? 'critical' : 'suboptimal';
}

/** Generates recommendation based on biomarker and status */
function generateRecommendation(
  biomarker: string,
  status: BiomarkerStatus,
  value: number,
  range: BiomarkerRange
): string | undefined {
  if (status === 'optimal') return undefined;

  const recommendations: Record<string, Record<'high' | 'low', string>> = {
    hba1c: {
      high: 'Consider reducing refined carbohydrates and increasing physical activity.',
      low: 'Very low values may indicate hypoglycemia. Consult a doctor.',
    },
    crp: {
      high: 'Elevated inflammation. Evaluate anti-inflammatory diet and sleep quality.',
      low: 'Low values are desirable for CRP.',
    },
    vitaminD: {
      high: 'Very high levels can be toxic. Reduce supplementation.',
      low: 'Consider D3 supplementation (2000-5000 IU/day) and sun exposure.',
    },
  };

  const direction = value < range.min ? 'low' : 'high';
  return recommendations[biomarker]?.[direction];
}

/** Validates an individual biomarker */
function validateBiomarker(
  name: string,
  value: number,
  range: BiomarkerRange
): BiomarkerResult {
  const status = evaluateStatus(value, range);
  
  return {
    name,
    value,
    unit: range.unit,
    status,
    optimalRange: range,
    recommendation: generateRecommendation(name, status, value, range),
  };
}

/** Calculates overall score (0-100) based on results */
function calculateOverallScore(results: readonly BiomarkerResult[]): number {
  const weights: Record<BiomarkerStatus, number> = {
    optimal: 100,
    suboptimal: 60,
    critical: 20,
  };

  const totalScore = results.reduce((sum, r) => sum + weights[r.status], 0);
  return Math.round(totalScore / results.length);
}

/** Generates textual summary of analysis */
function generateSummary(score: number, results: readonly BiomarkerResult[]): string {
  const criticalCount = results.filter(r => r.status === 'critical').length;
  const optimalCount = results.filter(r => r.status === 'optimal').length;

  if (score >= 90) {
    return 'Excellent! Your biomarkers are within optimal ranges for longevity.';
  }
  if (criticalCount > 0) {
    return `Attention: ${criticalCount} biomarker(s) at critical level require immediate action.`;
  }
  if (optimalCount === results.length) {
    return 'All biomarkers are at optimal levels.';
  }
  return 'Some biomarkers can be optimized. See recommendations.';
}

/**
 * Main function: Analyzes a blood test against optimal longevity levels
 * 
 * @param bloodTest - Object containing test values
 * @returns Complete analysis with status, score and recommendations
 * 
 * @example
 * const analysis = analyzeBloodTest({
 *   id: '123',
 *   patientId: 'patient-456',
 *   collectedAt: new Date(),
 *   hba1c: 5.2,
 *   crp: 0.8,
 *   vitaminD: 45,
 * });
 */
export function analyzeBloodTest(bloodTest: BloodTest): BloodTestAnalysis {
  const results: BiomarkerResult[] = [
    validateBiomarker('HbA1c', bloodTest.hba1c, LONGEVITY_OPTIMAL_RANGES.hba1c),
    validateBiomarker('CRP (Inflammation)', bloodTest.crp, LONGEVITY_OPTIMAL_RANGES.crp),
    validateBiomarker('Vitamin D', bloodTest.vitaminD, LONGEVITY_OPTIMAL_RANGES.vitaminD),
  ];

  const overallScore = calculateOverallScore(results);

  return {
    testId: bloodTest.id,
    analyzedAt: new Date(),
    results,
    overallScore,
    summary: generateSummary(overallScore, results),
  };
}