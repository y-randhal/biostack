import { useState } from 'react';
import type { BloodTest, BloodTestAnalysis } from '@biostack/shared-types';
import { analyzeBloodTest } from '@biostack/biomarker-domain';
import { BiomarkerCard } from '../components/BiomarkerCard';

export function App() {
  const [analysis, setAnalysis] = useState<BloodTestAnalysis | null>(null);

  const handleAnalyze = () => {
    const sampleTest: BloodTest = {
      id: crypto.randomUUID(),
      patientId: 'demo-user',
      collectedAt: new Date(),
      hba1c: 5.2,
      crp: 0.8,
      vitaminD: 35, // Subótimo para demonstração
    };

    setAnalysis(analyzeBloodTest(sampleTest));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900">BioStack</h1>
        <p className="text-gray-600">Biological data curation for longevity</p>
      </header>

      <main className="max-w-4xl mx-auto">
        <button
          onClick={handleAnalyze}
          className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Analyze Blood Test
        </button>

        {analysis && (
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg shadow">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Score Geral</span>
                <span className="text-4xl font-bold text-blue-600">
                  {analysis.overallScore}/100
                </span>
              </div>
              <p className="mt-2 text-gray-700">{analysis.summary}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {analysis.results.map((result) => (
                <BiomarkerCard key={result.name} result={result} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;