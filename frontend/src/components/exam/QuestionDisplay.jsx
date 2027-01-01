export default function QuestionDisplay({
  question,
  totalQuestions,
  selectedOption,
  onSelectOption,
}) {
  const paddedNumber = String(question.number).padStart(2, '0');
  const paddedTotal = String(totalQuestions).padStart(2, '0');

  return (
    <main className="flex-1 min-w-0 bg-[#FFFFFF] overflow-y-auto px-5 py-5 sm:px-10 sm:py-8 lg:px-14 flex flex-col justify-center">
      <div className="mx-auto w-full max-w-[700px]">
        {/* Section title & question counter */}
        <div className="border-b border-[#C8C8C8] pb-3 mb-5">
          <h1 className="text-[16px] font-bold text-[#222222]">
            {question.section}
          </h1>
          <p className="mt-1 text-[13px] font-bold text-[#222222]/80 tabular-nums">
            Question {paddedNumber} / {paddedTotal}
          </p>
        </div>

        {/* Question prompt */}
        <p className="text-[15px] sm:text-[16px] leading-[1.55] font-normal text-[#222222] mb-5">
          {question.prompt}
        </p>

        {/* Answer choices (traditional radio rows) */}
        <fieldset>
          <legend className="sr-only">
            Choix de réponses pour la question {paddedNumber}
          </legend>
          <div className="space-y-2">
            {question.options.map((option) => {
              const isSelected = selectedOption === option.key;
              const inputId = `q-${question.id}-opt-${option.key}`;

              return (
                <label
                  key={option.key}
                  htmlFor={inputId}
                  className={`flex items-start gap-3 border rounded-[2px] px-3.5 py-2.5 text-[14px] leading-[1.45] cursor-pointer select-none ${
                    isSelected
                      ? 'border-[#222222] bg-[#F1F1F1] font-bold text-[#222222]'
                      : 'border-[#C8C8C8] bg-[#FFFFFF] text-[#222222] hover:bg-[#F1F1F1]/70'
                  }`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.key}
                    checked={isSelected}
                    onChange={() => onSelectOption(question.id, option.key)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#222222] cursor-pointer"
                  />
                  <span>
                    <span className="font-bold mr-1.5">{option.key}.</span>
                    <span>{option.text}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </main>
  );
}
