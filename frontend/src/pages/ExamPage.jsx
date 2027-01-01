import { useState, useEffect } from 'react';
import {
  CANDIDATE_EXAM_INFO,
  EXAM_DURATION_SECONDS,
  MOCK_QUESTIONS,
} from '../data/mockExamData';
import QuestionNavigation from '../components/exam/QuestionNavigation';
import QuestionDisplay from '../components/exam/QuestionDisplay';
import ExamInformation from '../components/exam/ExamInformation';
import ExamTimer from '../components/exam/ExamTimer';
import ExamBottomBar from '../components/exam/ExamBottomBar';
import ExamConfirmDialog from '../components/exam/ExamConfirmDialog';

export default function ExamPage({ onExit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsRemaining, setSecondsRemaining] = useState(EXAM_DURATION_SECONDS);
  const [dialogMode, setDialogMode] = useState(null); // null | 'quit-exam' | 'quit-section' | 'time-up'

  // Countdown timer: ticks every second until 0, then opens time-up dialog
  useEffect(() => {
    if (secondsRemaining <= 0) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          setDialogMode('time-up');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [secondsRemaining]);

  const currentQuestion = MOCK_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = MOCK_QUESTIONS.length - answeredCount;

  const handleSelectOption = (questionId, optionKey) => {
    if (secondsRemaining <= 0) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const getDialogProps = () => {
    if (dialogMode === 'quit-exam') {
      return {
        isOpen: true,
        title: "Quitter l'examen",
        message:
          "Vous êtes sur le point de quitter définitivement l'examen blanc. Toutes vos réponses actuelles seront enregistrées telles quelles et vous ne pourrez plus revenir sur cette session.",
        unansweredCount,
        confirmLabel: "Confirmer et quitter l'examen",
        cancelLabel: "Continuer l'examen",
        hideCancel: false,
        onConfirm: () => {
          setDialogMode(null);
          onExit();
        },
        onCancel: () => setDialogMode(null),
      };
    }

    if (dialogMode === 'quit-section') {
      return {
        isOpen: true,
        title: 'Quitter cette épreuve',
        message:
          "Vous êtes sur le point de terminer l'épreuve « Compréhension orale ». Une fois quittée, vous ne pourrez plus modifier vos réponses pour cette épreuve.",
        unansweredCount,
        confirmLabel: "Terminer l'épreuve",
        cancelLabel: "Revenir à l'épreuve",
        hideCancel: false,
        onConfirm: () => {
          setDialogMode(null);
          onExit();
        },
        onCancel: () => setDialogMode(null),
      };
    }

    if (dialogMode === 'time-up') {
      return {
        isOpen: true,
        title: 'Temps écoulé',
        message:
          "Le temps imparti pour cette épreuve est terminé. Vos réponses enregistrées ont été validées automatiquement.",
        unansweredCount,
        confirmLabel: "Terminer et quitter l'examen",
        hideCancel: true,
        onConfirm: () => {
          setDialogMode(null);
          onExit();
        },
        onCancel: () => {},
      };
    }

    return { isOpen: false };
  };

  const dialogProps = getDialogProps();

  return (
    <div
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
      className="min-h-screen lg:h-screen flex flex-col bg-[#F1F1F1] text-[#222222] lg:overflow-hidden"
    >
      {/* Main 3-column examination workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* 1. Left question navigation sidebar */}
        <QuestionNavigation
          questions={MOCK_QUESTIONS}
          currentIndex={currentIndex}
          answers={answers}
          onSelectQuestion={setCurrentIndex}
        />

        {/* 2. Central question & answer area */}
        <QuestionDisplay
          question={currentQuestion}
          totalQuestions={MOCK_QUESTIONS.length}
          selectedOption={answers[currentQuestion.id]}
          onSelectOption={handleSelectOption}
        />

        {/* 3. Right exam information & timer sidebar */}
        <aside
          aria-label="Informations et chronomètre"
          className="w-full lg:w-[272px] xl:w-[292px] shrink-0 bg-[#F1F1F1] border-t lg:border-t-0 lg:border-l border-[#C8C8C8] p-3 flex flex-col gap-3 overflow-y-auto"
        >
          <ExamInformation info={CANDIDATE_EXAM_INFO} />
          <ExamTimer secondsRemaining={secondsRemaining} />
        </aside>
      </div>

      {/* 4. Bottom examination control bar */}
      <ExamBottomBar
        onQuitExam={() => setDialogMode('quit-exam')}
        onQuitSection={() => setDialogMode('quit-section')}
      />

      {/* Exit & time-up confirmation dialog */}
      <ExamConfirmDialog {...dialogProps} />
    </div>
  );
}
