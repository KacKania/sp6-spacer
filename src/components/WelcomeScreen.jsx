import React from 'react';

export default function WelcomeScreen({ school, onStart, onOpenParentZone }) {
  return (
    <div className="min-h-screen flex flex-col justify-between p-6 max-w-md mx-auto">
      <header className="pt-4 text-center">
        <div className="w-24 h-24 mx-auto mb-4 rounded-2xl border-2 border-dashed border-slate-400 bg-white flex items-center justify-center p-2 text-center text-xs font-semibold text-slate-600">
          {school.logo ? (
            <img src={school.logo} alt="Logo szkoły" className="w-full h-full object-contain" />
          ) : (
            school.logoPlaceholder
          )}
        </div>
        <p className="text-xs uppercase tracking-wider font-semibold text-[var(--sp6-primary)]">
          <span className="bg-[var(--sp6-secondary)] text-[var(--sp6-secondary-ink)] px-2 py-0.5 rounded">
            {school.slogan}
          </span>
        </p>
       <div className="flex justify-center">
  <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap text-center">
    {school.name}
  </h1>
</div>
      </header>

      <main className="my-8 bg-[var(--sp6-card)] rounded-2xl p-6 shadow-sm border border-slate-200 text-center">
        <h2 className="text-lg font-semibold mb-2">
          Interaktywny spacer po szkole
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Klikaj oznaczone punkty w kolejnych salach, odkrywaj ciekawostki o szkole i zbierz komplet odznak.
        </p>
        <button
          onClick={onStart}
          className="mt-6 w-full py-3.5 px-5 rounded-xl font-semibold text-white bg-[var(--sp6-primary)] active:scale-[0.99] transition cursor-pointer"
        >
          Rozpocznij spacer
        </button>
        <button
          type="button"
          onClick={onOpenParentZone}
          className="mt-2.5 w-full py-2.5 px-5 rounded-xl font-semibold text-sm text-[var(--sp6-primary)] bg-[var(--sp6-primary-soft)] border border-[var(--sp6-border)] cursor-pointer"
        >
          Strefa Rodzica
        </button>
      </main>

      <footer className="text-center text-xs text-slate-500 pb-2">
        {school.address} • tel. {school.phone}
      </footer>
    </div>
  );
}