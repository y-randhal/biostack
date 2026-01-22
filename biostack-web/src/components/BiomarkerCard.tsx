import type { BiomarkerResult } from '@biostack/shared-types';

interface BiomarkerCardProps {
  result: BiomarkerResult;
}

const statusStyles: Record<string, string> = {
  optimal: 'bg-green-100 border-green-500 text-green-800',
  suboptimal: 'bg-yellow-100 border-yellow-500 text-yellow-800',
  critical: 'bg-red-100 border-red-500 text-red-800',
};

export function BiomarkerCard({ result }: BiomarkerCardProps) {
  return (
    <div className={`p-4 rounded-lg border-l-4 ${statusStyles[result.status]}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-lg">{result.name}</h3>
        <span className="text-2xl font-bold">
          {result.value} {result.unit === 'percent' ? '%' : result.unit}
        </span>
      </div>
      
      <p className="text-sm opacity-75">
        Range ótimo: {result.optimalRange.min} - {result.optimalRange.max}
      </p>
      
      {result.recommendation && (
        <p className="mt-2 text-sm italic">{result.recommendation}</p>
      )}
    </div>
  );
}