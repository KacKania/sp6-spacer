import React from 'react';

export default function TourScreen({
  rooms,
  currentRoomIndex,
  onSelectRoom,
  foundIds,
  totalHotspots,
  onOpenHotspot,
  onOpenParentZone,
  onFinish,
}) {
  const room = rooms[currentRoomIndex];
  const allFound = foundIds.length >= totalHotspots;
  const isLastRoom = currentRoomIndex === rooms.length - 1;

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto p-4 gap-4">
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-[var(--sp6-card)] rounded-xl p-3 shadow-sm border border-slate-200">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span>Zdobyte odznaki</span>
            <span>
              {foundIds.length} / {totalHotspots}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--sp6-primary)] transition-all duration-300"
              style={{ width: `${(foundIds.length / totalHotspots) * 100}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenParentZone}
          className="px-3 py-3 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-bold text-[var(--sp6-primary)] whitespace-nowrap cursor-pointer"
        >
          Strefa Rodzica
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {rooms.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onSelectRoom(index)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border cursor-pointer ${
              index === currentRoomIndex
                ? 'bg-[var(--sp6-primary)] text-white border-[var(--sp6-primary)]'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentRoomIndex === 0}
          onClick={() => onSelectRoom(currentRoomIndex - 1)}
          aria-label="Poprzednia sala"
          title="Poprzednia sala"
          className="shrink-0 w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 shadow-sm flex items-center justify-center text-lg font-bold disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition active:scale-95"
        >
          ‹
        </button>

        <div className="relative flex-1 aspect-full rounded-2xl overflow-hidden border-2 border-dashed border-slate-400 bg-slate-200 flex items-center justify-center">
          {room.image ? (
            <img
              src={room.image}
              alt={room.title}
              className="w-full h-full object-cover select-none"
            />
          ) : (
            <div className="p-6 text-center text-sm font-semibold text-slate-600">
              {room.imagePlaceholder}
            </div>
          )}

          {room.hotspots.map((spot) => {
            const isFound = foundIds.includes(spot.id);
            return (
              <button
                key={spot.id}
                onClick={() => onOpenHotspot(spot)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                aria-label={spot.title}
                className={`-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 rounded-full font-bold text-sm shadow-md border-2 border-white flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
                  isFound
                    ? 'bg-[var(--sp6-secondary)] text-[var(--sp6-secondary-ink)]'
                    : 'bg-[var(--sp6-primary)] text-white animate-pulse'
                }`}
              >
                {isFound ? '✓' : '?'}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => (isLastRoom ? onFinish() : onSelectRoom(currentRoomIndex + 1))}
          aria-label={
            isLastRoom ? (allFound ? 'Zobacz podsumowanie' : 'Zakończ spacer') : 'Następna sala'
          }
          title={
            isLastRoom ? (allFound ? 'Zobacz podsumowanie' : 'Zakończ spacer') : 'Następna sala'
          }
          className={`shrink-0 h-10 rounded-full shadow-sm flex items-center justify-center font-bold cursor-pointer transition active:scale-95 ${
            isLastRoom
              ? 'px-3 text-xs bg-[var(--sp6-secondary)] text-[var(--sp6-secondary-ink)] border border-amber-500/40'
              : 'w-10 text-lg bg-[var(--sp6-primary)] text-white border border-[var(--sp6-primary)]'
          }`}
        >
          {isLastRoom ? (allFound ? 'Podsumowanie ›' : 'Koniec ›') : '›'}
        </button>
      </div>

     
    </div>
  );
}