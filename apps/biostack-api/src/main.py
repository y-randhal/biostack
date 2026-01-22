"""
BioStack API - Biomarker Analysis Service

DECISION: FastAPI chosen for:
- Native typing with Pydantic (aligned with TypeScript strict)
- Async performance
- Automatic OpenAPI for front-end integration
"""

from datetime import datetime
from enum import Enum
from typing import Optional

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(
    title="BioStack API",
    description="API for biological data curation and self-experimentation",
    version="0.1.0",
)


class BiomarkerStatus(str, Enum):
    OPTIMAL = "optimal"
    SUBOPTIMAL = "suboptimal"
    CRITICAL = "critical"


class BiomarkerRange(BaseModel):
    min: float
    max: float
    unit: str


class BiomarkerResult(BaseModel):
    name: str
    value: float
    unit: str
    status: BiomarkerStatus
    optimal_range: BiomarkerRange
    recommendation: Optional[str] = None


class BloodTestInput(BaseModel):
    """Input for blood test analysis"""
    patient_id: str
    hba1c: float = Field(..., ge=0, le=20, description="Glycated hemoglobin (%)")
    crp: float = Field(..., ge=0, description="C-Reactive Protein (mg/L)")
    vitamin_d: float = Field(..., ge=0, le=200, description="Vitamin D (ng/mL)")


class BloodTestAnalysis(BaseModel):
    test_id: str
    analyzed_at: datetime
    results: list[BiomarkerResult]
    overall_score: int
    summary: str


# Optimal ranges for longevity
LONGEVITY_RANGES = {
    "hba1c": BiomarkerRange(min=4.0, max=5.4, unit="percent"),
    "crp": BiomarkerRange(min=0, max=1.0, unit="mg/L"),
    "vitamin_d": BiomarkerRange(min=40, max=60, unit="ng/mL"),
}


def evaluate_status(value: float, range_: BiomarkerRange) -> BiomarkerStatus:
    if range_.min <= value <= range_.max:
        return BiomarkerStatus.OPTIMAL
    
    deviation = (
        (range_.min - value) / range_.min if value < range_.min
        else (value - range_.max) / range_.max
    )
    return BiomarkerStatus.CRITICAL if deviation > 0.3 else BiomarkerStatus.SUBOPTIMAL


@app.post("/api/v1/analyze", response_model=BloodTestAnalysis)
async def analyze_blood_test(test: BloodTestInput) -> BloodTestAnalysis:
    """Analyzes blood test against optimal longevity levels"""
    
    results = [
        BiomarkerResult(
            name="HbA1c",
            value=test.hba1c,
            unit="percent",
            status=evaluate_status(test.hba1c, LONGEVITY_RANGES["hba1c"]),
            optimal_range=LONGEVITY_RANGES["hba1c"],
        ),
        BiomarkerResult(
            name="CRP (Inflammation)",
            value=test.crp,
            unit="mg/L",
            status=evaluate_status(test.crp, LONGEVITY_RANGES["crp"]),
            optimal_range=LONGEVITY_RANGES["crp"],
        ),
        BiomarkerResult(
            name="Vitamin D",
            value=test.vitamin_d,
            unit="ng/mL",
            status=evaluate_status(test.vitamin_d, LONGEVITY_RANGES["vitamin_d"]),
            optimal_range=LONGEVITY_RANGES["vitamin_d"],
        ),
    ]
    
    score_map = {BiomarkerStatus.OPTIMAL: 100, BiomarkerStatus.SUBOPTIMAL: 60, BiomarkerStatus.CRITICAL: 20}
    overall_score = sum(score_map[r.status] for r in results) // len(results)
    
    return BloodTestAnalysis(
        test_id=f"test-{datetime.now().timestamp()}",
        analyzed_at=datetime.now(),
        results=results,
        overall_score=overall_score,
        summary="Analysis completed. Check individual results.",
    )


@app.get("/health")
async def health_check():
    return {"status": "healthy"}