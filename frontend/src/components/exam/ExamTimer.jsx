import { LOW_TIME_THRESHOLD_SECONDS } from '../../data/mockExamData';

function formatClock(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

export default function ExamTimer({ secondsRemaining }) {
  const isLow = secondsRemaining <= LOW_TIME_THRESHOLD_SECONDS;

  return (
    <section
      aria-label="Temps restant"
      className={`bg-[#FFFFFF] border ${
        isLow ? 'border-[#D93025]' : 'border-[#C8C8C8]'
      }`}
    >
      <div
        className={`border-b px-3 py-2 ${
          isLow
            ? 'bg-[#D93025] border-[#D93025] text-[#FFFFFF]'
            : 'bg-[#F1F1F1] border-[#C8C8C8] text-[#222222]'
        }`}
      >
        <h2 className="text-[13px] font-bold">Temps restant</h2>
      </div>

      <div className="px-3 py-4 text-center">
        <p
          aria-live="off"
          className={`font-mono text-[28px] leading-none font-bold tracking-[0.06em] tabular-nums ${
            isLow ? 'text-[#D93025]' : 'text-[#222222]'
          }`}
        >
          {formatClock(secondsRemaining)}
        </p>

        {isLow && (
          <p className="mt-2 text-[12px] font-bold text-[#D93025]">
            Attention : temps presque écoulé
          </p>
        )}
      </div>
    </section>
  );
}
