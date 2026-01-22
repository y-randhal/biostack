/**
 * @fileoverview Domain types for health biomarkers.
 * 
 * ARCHITECTURAL DECISION:
 * - Centralized types ensure consistency between front-end and back-end
 * - Enums for status avoid magic strings and facilitate refactoring
 * - Ranges defined as readonly for immutability
 */

/** Biomarker status in relation to optimal longevity levels */
export type BiomarkerStatus = 'optimal' | 'suboptimal' | 'critical';

/** Standardized measurement units */
export type BiomarkerUnit = 'percent' | 'mg/L' | 'ng/mL' | 'mg/dL';

/** Reference range for a biomarker */
export interface BiomarkerRange {
  readonly min: number;
  readonly max: number;
  readonly unit: BiomarkerUnit;
}

/** Individual biomarker result */
export interface BiomarkerResult {
  readonly name: string;
  readonly value: number;
  readonly unit: BiomarkerUnit;
  readonly status: BiomarkerStatus;
  readonly optimalRange: BiomarkerRange;
  readonly recommendation?: string;
}

/** Complete blood test */
export interface BloodTest {
  readonly id: string;
  readonly patientId: string;
  readonly collectedAt: Date;
  readonly hba1c: number;        // Glycated hemoglobin (%)
  readonly crp: number;          // C-Reactive Protein (mg/L)
  readonly vitaminD: number;     // 25-hydroxyvitamin D (ng/mL)
}

/** Complete analysis result */
export interface BloodTestAnalysis {
  readonly testId: string;
  readonly analyzedAt: Date;
  readonly results: readonly BiomarkerResult[];
  readonly overallScore: number; // 0-100
  readonly summary: string;
}

/** Configuration of optimal ranges for longevity */
export interface LongevityOptimalRanges {
  readonly hba1c: BiomarkerRange;
  readonly crp: BiomarkerRange;
  readonly vitaminD: BiomarkerRange;
}