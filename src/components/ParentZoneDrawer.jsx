import React, { useState } from 'react';

const TABS = [
  { id: 'hours', label: 'Świetlica i stołówka' },
  { id: 'clubs', label: 'Zajęcia dodatkowe' },
  { id: 'recruitment', label: 'Rekrutacja i kontakt' },
];

export default function ParentZoneDrawer({ isOpen, onClose, school, parentInfo }) {
  const [activeTab, setActiveTab] = useState('hours');

  if (!isOpen) return null;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${school.name}, ${school.address}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--sp6-card)] rounded-3xl p-5 shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">Strefa Rodzica</h2>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            Zamknij
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 border-b border-slate-200">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[var(--sp6-primary)] text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto text-sm text-slate-700 space-y-3 pr-1">
          {activeTab === 'hours' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">Świetlica szkolna</p>
              <p>{parentInfo.daycareHours}</p>
              <p className="font-semibold text-slate-900 pt-2">Stołówka / obiady</p>
              <p>{parentInfo.canteenInfo}</p>
            </div>
          )}

          {activeTab === 'clubs' && (
            <ul className="list-disc pl-5 space-y-1.5">
              {parentInfo.clubs.map((club, idx) => (
                <li key={idx}>{club}</li>
              ))}
            </ul>
          )}

          {activeTab === 'recruitment' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">Rekrutacja i Dni Otwarte</p>
              <p>{parentInfo.recruitmentInfo}</p>
              <p className="text-xs text-slate-500 pt-1">
                {school.name}, {school.address}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-4 mt-4 border-t border-slate-200">
          <a
            href={`tel:${school.phone.replace(/\s+/g, '')}`}
            className="py-2.5 px-3 rounded-xl bg-[var(--sp6-secondary)] text-[var(--sp6-secondary-ink)] text-center text-xs font-semibold"
          >
            Zadzwoń do sekretariatu
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-3 rounded-xl bg-[var(--sp6-primary)] text-white text-center text-xs font-semibold"
          >
            Pokaż dojazd na mapie
          </a>
        </div>
      </div>
    </div>
  );
}