'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Results() {
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('resumeResult');
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      setNotFound(true);
    }
  }, []);

  if (notFound) {
    return (
      <main className="p-8 max-w-2xl mx-auto">
        <p className="mb-4">No results found. Go back and try again.</p>
        <Link href="/" className="text-blue-600 underline">
          Back to upload
        </Link>
      </main>
    );
  }

  if (!result) return <main className="p-8">Loading...</main>;

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Your Results</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border rounded p-4 text-center">
          <p className="text-sm text-gray-500">Match %</p>
          <p className="text-3xl font-bold">{result.matchPercent}%</p>
        </div>
        <div className="border rounded p-4 text-center">
          <p className="text-sm text-gray-500">ATS Score</p>
          <p className="text-3xl font-bold">{result.atsScore}/100</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Improved Bullet Points</h2>
        <ul className="list-disc pl-5 space-y-2">
          {result.improvedBullets?.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">Missing Skills</h2>
        <ul className="list-disc pl-5 space-y-1">
          {result.missingSkills?.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <Link href="/" className="inline-block text-blue-600 underline">
        ← Analyze another resume
      </Link>
    </main>
  );
}
