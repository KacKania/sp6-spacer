import React, { useEffect, useState } from 'react';

export default function DiscoverySheet({ hotspot, isAlreadyEarned, onCompleteHotspot, onClose }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [wrongAttempt, setWrongAttempt] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setWrongAttempt(false);
  }, [hotspot]);

  if (!hotspot) return null;

  const hasQuiz = Boolean(hotspot.quiz);
  const isCorrect = !hasQuiz || isAlreadyEarned || selectedOption === hotspot.quiz.correctIndex;

  const handleAnswer = (index) => {
    setSelectedOption(index);
    if (index === hotspot.quiz.correctIndex) {
      setWrongAttempt(false);
      onCompleteHotspot(hotspot.id);
    } else {
      setWrongAttempt(true);
    }
  };

  const handleActionClick = () => {
    if (!hasQuiz) {
      onCompleteHotspot(hotspot.id);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center">
      <div className="w-full max-w-md bg-[var(--sp6-card)] rounded-t-3xl p-6 shadow-xl max-h-[88vh] overflow-y-auto">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />

        <h3 className="text-lg font-bold mb-2">{hotspot.title}</h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-4">
          {hotspot.fact}
        </p>

        {hasQuiz && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--sp6-secondary)] mb-1">
              Mini-quiz na odznakę
            </p>
            <p className="text-sm font-semibold text-slate-900 mb-3">
              {hotspot.quiz.question}
            </p>

            <div className="space-y-2">
              {hotspot.quiz.options.map((option, idx) => {
                const isThisSelected = selectedOption === idx;
                const isThisRight = idx === hotspot.quiz.correctIndex;

                let btnStyle = 'bg-white border-slate-300 text-slate-800';
                if (isAlreadyEarned && isThisRight) {
                  btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold';
                } else if (isThisSelected && isThisRight) {
                  btnStyle = 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold';
                } else if (isThisSelected && !isThisRight) {
                  btnStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${btnStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {wrongAttempt && (
              <p className="text-xs text-rose-600 font-medium mt-2">
                To jeszcze nie ta odpowiedź – spróbuj ponownie!
              </p>
            )}

            {isCorrect && (
              <p className="text-xs text-emerald-700 font-semibold mt-2">
                Odznaka za ten punkt zdobyta!
              </p>
            )}
          </div>
        )}

        <button
          onClick={handleActionClick}
          className="w-full py-3 rounded-xl bg-[var(--sp6-primary)] text-white font-semibold text-sm cursor-pointer"
        >
          {hasQuiz && !isCorrect ? 'Wróć do zwiedzania (bez odznaki)' : 'Szukam dalej'}
        </button>
      </div>
    </div>
  );
}