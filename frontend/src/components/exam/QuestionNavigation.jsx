export default function QuestionNavigation({
  questions,
  currentIndex,
  answers,
  onSelectQuestion,
}) {
  const answeredCount = Object.keys(answers).length;

  return (
    <aside
      aria-label="Navigation des questions"
      className="w-full lg:w-[252px] xl:w-[268px] shrink-0 bg-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#C8C8C8] flex flex-col"
    >
      <div className="bg-[#F1F1F1] border-b border-[#C8C8C8] px-3 py-2 flex items-center justify-between">
        <h2 className="text-[13px] font-bold text-[#222222]">
          Navigation des questions
        </h2>
        <span className="text-[11px] text-[#222222]/75 tabular-nums">
          {answeredCount}/{questions.length}
        </span>
      </div>

      {/* Compact grid of question numbers */}
      <div className="p-3 overflow-y-auto flex-1">
        <div className="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
          {questions.map((question, index) => {
            const isCurrent = index === currentIndex;
            const isAnswered = answers[question.id] !== undefined;
            const paddedNumber = String(question.number).padStart(2, '0');

            let buttonStyle =
              'bg-[#FFFFFF] text-[#D93025] border-[#D93025] hover:bg-[#F1F1F1]';
            let dotStyle = 'bg-[#D93025]';
            let statusLabel = 'Non répondue';

            if (isCurrent) {
              buttonStyle =
                'bg-[#27823B] text-[#FFFFFF] border-[#1E662E] font-bold';
              dotStyle = 'bg-[#FFFFFF]';
              statusLabel = 'Question actuelle';
            } else if (isAnswered) {
              buttonStyle =
                'bg-[#858585] text-[#FFFFFF] border-[#6E6E6E] hover:bg-[#757575]';
              dotStyle = 'bg-[#FFFFFF]';
              statusLabel = 'Répondue';
            }

            return (
              <button
                key={question.id}
                type="button"
                onClick={() => onSelectQuestion(index)}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Question ${paddedNumber} — ${statusLabel}`}
                className={`relative h-8 border rounded-[2px] text-[12px] tabular-nums flex items-center justify-center gap-1 cursor-pointer focus:outline-2 focus:outline-[#222222] focus:outline-offset-1 ${buttonStyle}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rounded-full shrink-0 ${dotStyle}`}
                />
                <span>{paddedNumber}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status legend */}
      <div className="border-t border-[#C8C8C8] bg-[#F1F1F1] px-3 py-2.5">
        <ul className="flex flex-wrap lg:flex-col gap-x-4 gap-y-1.5 text-[12px] text-[#222222]">
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#858585] shrink-0"
            />
            <span>Répondue</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#D93025] shrink-0"
            />
            <span>Non répondue</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#27823B] shrink-0"
            />
            <span>Question actuelle</span>
          </li>
        </ul>
      </div>
    </aside>
  );
}
