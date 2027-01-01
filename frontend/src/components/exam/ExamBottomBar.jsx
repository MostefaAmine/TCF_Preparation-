export default function ExamBottomBar({ onQuitExam, onQuitSection }) {
  return (
    <footer className="shrink-0 bg-[#F1F1F1] border-t border-[#C8C8C8] px-4 py-2.5 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onQuitExam}
        className="border border-[#D93025] bg-[#FFFFFF] px-3.5 py-1.5 rounded-[2px] text-[13px] font-bold text-[#D93025] cursor-pointer hover:bg-[#D93025] hover:text-[#FFFFFF] focus:outline-2 focus:outline-[#222222] focus:outline-offset-1"
      >
        Quitter l&apos;examen
      </button>

      <button
        type="button"
        onClick={onQuitSection}
        className="border border-[#D93025] bg-[#FFFFFF] px-3.5 py-1.5 rounded-[2px] text-[13px] font-bold text-[#D93025] cursor-pointer hover:bg-[#D93025] hover:text-[#FFFFFF] focus:outline-2 focus:outline-[#222222] focus:outline-offset-1"
      >
        Quitter cette épreuve
      </button>
    </footer>
  );
}
