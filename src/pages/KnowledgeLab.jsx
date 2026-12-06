import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Brain,
  ArrowRight,
  RotateCw,
  Trophy,
  Target,
  CheckCircle,
  XCircle,
  Layers3,
  Activity,
  BarChart3,
} from 'lucide-react';

import { questions } from '../data/questions';

const HISTORY_KEY = 'origin-quiz-history';
const RECENT_KEY = 'origin-recent-questions';

const systems = [
  'All Systems',
  'Skeletal',
  'Muscular',
  'Nervous',
  'Circulatory',
  'Respiratory',
  'Digestive',
  'Urinary',
  'Endocrine',
];

const difficulties = [
  'Mixed',
  'Easy',
  'Medium',
  'Hard',
];

function readStorage(key) {
  try {
    const data = JSON.parse(
      localStorage.getItem(key) || '[]'
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}

export default function KnowledgeLab() {
  const [system, setSystem] = useState('All Systems');
  const [difficulty, setDifficulty] = useState('Mixed');

  const [quiz, setQuiz] = useState([]);
  const [stage, setStage] = useState('setup');
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [saved, setSaved] = useState(false);

  const completedRef = useRef(false);

  const available = questions.filter(
    (item) =>
      (system === 'All Systems' ||
        item.system === system) &&
      (difficulty === 'Mixed' ||
        item.difficulty === difficulty)
  );

  const current = quiz[index];

  const accuracy = quiz.length
    ? Math.round((score / quiz.length) * 100)
    : 0;

  function startQuiz() {
    if (!available.length) return;

    const recent = new Set(
      readStorage(RECENT_KEY)
    );

    const fresh = shuffle(
      available.filter(
        (item) => !recent.has(item.id)
      )
    );

    const previous = shuffle(
      available.filter(
        (item) => recent.has(item.id)
      )
    );

    const selectedQuestions = [
      ...fresh,
      ...previous,
    ]
      .slice(0, 10)
      .map((item) => ({
        ...item,
        options: shuffle(item.options),
      }));

    setQuiz(selectedQuestions);
    setIndex(0);
    setChoice(null);
    setScore(0);
    setSaved(false);

    completedRef.current = false;

    setStage('quiz');
  }

  function selectAnswer(option) {
    if (choice !== null || !current) return;

    setChoice(option);

    if (option === current.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function finishQuiz() {
    if (completedRef.current) return;

    completedRef.current = true;

    const result = {
      id: crypto.randomUUID(),
      title:
        system === 'All Systems'
          ? 'General Anatomy Quiz'
          : `${system} System Quiz`,
      system,
      difficulty,
      score,
      total: quiz.length,
      accuracy,
      date: new Date().toISOString(),
    };

    try {
      const history = readStorage(HISTORY_KEY);

      localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify([...history, result])
      );

      setSaved(true);

      try {
        localStorage.setItem(
          RECENT_KEY,
          JSON.stringify(
            quiz.map((item) => item.id)
          )
        );
      } catch {
        // Quiz result is already saved.
      }
    } catch {
      setSaved(false);
    }

    setStage('finished');
  }

  function nextQuestion() {
    if (choice === null) return;

    if (index === quiz.length - 1) {
      finishQuiz();
      return;
    }

    setIndex((previous) => previous + 1);
    setChoice(null);
  }

  function returnToSetup() {
    setStage('setup');
    setChoice(null);
    setIndex(0);
    setScore(0);
    setQuiz([]);
    setSaved(false);
  }

  return (
    <main className="origin-module-page knowledge-v2">

      <div className="eyebrow">
        04 / LEARNING MODULE
      </div>

      <h1>
        Knowledge <span>Lab.</span>
      </h1>

      <p className="module-description">
        Explore, learn and test your understanding
        of the architecture of human life.
      </p>

      <div className="lab-stat-grid">

        <article className="lab-stat">
          <Brain size={24} />
          <strong>{questions.length}</strong>
          <span>Unique Questions</span>
        </article>

        <article className="lab-stat">
          <Layers3 size={24} />
          <strong>08</strong>
          <span>Body Systems</span>
        </article>

        <article className="lab-stat">
          <Activity size={24} />
          <strong>03</strong>
          <span>Difficulty Levels</span>
        </article>

        <article className="lab-stat">
          <Target size={24} />
          <strong>10</strong>
          <span>Questions per Quiz — Max</span>
        </article>

      </div>

      {stage === 'setup' && (
        <section className="lab-card">

          <div className="lab-card-heading">
            <Brain size={32} />
            <div>
              <h2>Configure Assessment</h2>
              <p>Choose your learning preferences.</p>
            </div>
          </div>

          <label className="lab-label">
            SELECT BODY SYSTEM
          </label>

          <div className="lab-system-grid">

            {systems.map((item) => (
              <button
                key={item}
                className={
                  system === item
                    ? 'lab-select active'
                    : 'lab-select'
                }
                onClick={() => setSystem(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <label className="lab-label">
            DIFFICULTY LEVEL
          </label>

          <div className="lab-difficulty-grid">

            {difficulties.map((item) => (
              <button
                key={item}
                className={
                  difficulty === item
                    ? 'lab-select active'
                    : 'lab-select'
                }
                onClick={() => setDifficulty(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <div className="lab-available">
            <Activity size={17} />
            {available.length} questions available.
            This assessment contains{' '}
            {Math.min(available.length, 10)} questions.
          </div>

          <button
            className="primary-btn"
            onClick={startQuiz}
            disabled={!available.length}
          >
            Launch Assessment
            <ArrowRight size={18} />
          </button>

        </section>
      )}

      {stage === 'quiz' && current && (
        <section className="lab-card">

          <div className="lab-question-header">

            <span className="eyebrow">
              QUESTION {index + 1} / {quiz.length}
            </span>

            <span className="lab-level">
              {current.difficulty}
            </span>

          </div>

          <div className="quiz-progress">
            <div
              style={{
                width: `${
                  ((index + (choice !== null ? 1 : 0)) /
                    quiz.length) * 100
                }%`,
              }}
            />
          </div>

          <div className="eyebrow">
            {current.system.toUpperCase()} SYSTEM
          </div>

          <h2 className="lab-question">
            {current.question}
          </h2>

          <div className="quiz-options lab-options">

            {current.options.map((option, i) => (
              <button
                key={option}
                disabled={choice !== null}
                onClick={() => selectAnswer(option)}
                className={
                  choice !== null &&
                  option === current.answer
                    ? 'correct'
                    : choice === option
                      ? 'incorrect'
                      : ''
                }
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + i)}
                </span>

                {option}
              </button>
            ))}

          </div>

          {choice !== null && (
            <div
              role="status"
              className={
                choice === current.answer
                  ? 'lab-feedback correct'
                  : 'lab-feedback incorrect'
              }
            >

              {choice === current.answer ? (
                <CheckCircle size={24} />
              ) : (
                <XCircle size={24} />
              )}

              <div>
                <strong>
                  {choice === current.answer
                    ? 'Correct Answer'
                    : `Correct answer: ${current.answer}`}
                </strong>

                <p>{current.explanation}</p>
              </div>

            </div>
          )}

          <div className="lab-actions">

            <button
              className="lab-select"
              onClick={returnToSetup}
            >
              Exit Quiz
            </button>

            <button
              className="primary-btn"
              disabled={choice === null}
              onClick={nextQuestion}
            >
              {index === quiz.length - 1
                ? 'Finish Assessment'
                : 'Next Question'}

              <ArrowRight size={18} />
            </button>

          </div>

        </section>
      )}

      {stage === 'finished' && (
        <section className="lab-card lab-result">

          <Trophy size={56} />

          <div className="eyebrow">
            ASSESSMENT COMPLETE
          </div>

          <h2>
            {accuracy === 100
              ? 'Perfect Precision!'
              : accuracy >= 70
                ? 'Excellent Progress!'
                : 'Keep Exploring!'}
          </h2>

          <div className="lab-result-circle">
            <strong>{accuracy}%</strong>
            <span>ACCURACY</span>
          </div>

          <div className="lab-result-stats">

            <div>
              <strong>{score}</strong>
              <span>Correct</span>
            </div>

            <div>
              <strong>{quiz.length - score}</strong>
              <span>Incorrect</span>
            </div>

            <div>
              <strong>{quiz.length}</strong>
              <span>Total</span>
            </div>

          </div>

          <p role="status">
            {saved
              ? 'Your results have been saved to My Progress.'
              : 'Your results could not be saved. Check browser storage permissions.'}
          </p>

          <div className="lab-actions">

            <button
              className="lab-select"
              onClick={returnToSetup}
            >
              <RotateCw size={17} />
              New Assessment
            </button>

            <Link
              to="/progress"
              className="primary-btn"
            >
              <BarChart3 size={18} />
              View My Progress
            </Link>

          </div>

        </section>
      )}

    </main>
  );
}