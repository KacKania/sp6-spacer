import React, { useState } from 'react';
import { downloadExplorerDiploma } from '../utils/diplomaCanvas';

export default function FinishScreen({ school, foundCount, totalCount, onRestart }) {
  const [childName, setChildName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      await downloadExplorerDiploma({
        childName,
        school,
        foundCount,
        totalCount,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-6 max-w-md mx-auto">
      <div className="bg-[var(--sp6-card)] rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--sp6-primary)]">
            Spacer zakończony
          </p>
          <h2 className="text-2xl font-bold mt-1 mb-2">
            Zdobyto {foundCount} z {totalCount} odznak
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            Wpisz imię przyszłego ucznia i pobierz imienny dyplom na pamiątkę lub do komentarza na Facebooku.
          </p>
        </div>

        <div className="mb-4">
          <label htmlFor="child-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Wpisz imię przyszłego ucznia
          </label>
          <input
            id="child-name"
            type="text"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder="np. Zosia"
            maxLength={40}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[var(--sp6-primary)]"
          />
        </div>

        <button
          onClick={handleDownload}
          disabled={isGenerating}
          className="w-full py-3 rounded-xl bg-[var(--sp6-secondary)] text-[var(--sp6-secondary-ink)] font-semibold text-sm mb-3 cursor-pointer disabled:opacity-50"
        >
          {isGenerating ? 'Generowanie dyplomu...' : 'Pobierz dyplom (PNG)'}
        </button>

        <div className="text-left text-xs bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-1 mb-4">
          <p className="font-bold text-slate-800">{school.name}</p>
          <p>{school.address}</p>
          <p>Tel.: {school.phone}</p>
          <p>E-mail: {school.email}</p>
          <p>WWW: {school.website}</p>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm cursor-pointer"
        >
          Zwiedzaj jeszcze raz
        </button>
      </div>
    </div>
  );
}