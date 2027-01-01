export default function ExamConfirmDialog({
  isOpen,
  title,
  message,
  unansweredCount,
  confirmLabel,
  cancelLabel,
  hideCancel = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exam-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
    >
      <div className="w-full max-w-[440px] bg-[#FFFFFF] border border-[#C8C8C8]">
        <div className="bg-[#F1F1F1] border-b border-[#C8C8C8] px-4 py-2.5">
          <h2 id="exam-dialog-title" className="text-[14px] font-bold text-[#222222]">
            {title}
          </h2>
        </div>

        <div className="p-4 text-[13.5px] leading-[1.55] text-[#222222] space-y-2.5">
          <p>{message}</p>
          {unansweredCount > 0 && (
            <p className="border border-[#D93025] bg-[#FFFFFF] px-3 py-2 text-[12.5px] text-[#D93025] font-bold">
              {unansweredCount === 1
                ? '1 question reste sans réponse et restera non répondue.'
                : `${unansweredCount} questions restent sans réponse et resteront non répondues.`}
            </p>
          )}
        </div>

        <div className="bg-[#F1F1F1] border-t border-[#C8C8C8] px-4 py-2.5 flex items-center justify-end gap-2.5">
          {!hideCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="border border-[#C8C8C8] bg-[#FFFFFF] px-3.5 py-1.5 rounded-[2px] text-[13px] text-[#222222] cursor-pointer hover:bg-[#EAEAEA]"
            >
              {cancelLabel || 'Annuler'}
            </button>
          )}
          <button
            type="button"
            onClick={onConfirm}
            className="border border-[#D93025] bg-[#D93025] px-3.5 py-1.5 rounded-[2px] text-[13px] font-bold text-[#FFFFFF] cursor-pointer hover:bg-[#B8251C]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
