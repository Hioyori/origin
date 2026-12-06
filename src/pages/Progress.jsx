import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Trophy,
  Target,
  Brain,
  Activity,
  Clock,
  ArrowUpRight,
  CheckCircle,
  Lock,
} from 'lucide-react';

const HISTORY_KEY = 'origin-quiz-history';

const bodySystems = [
  'Skeletal',
  'Muscular',
  'Nervous',
  'Circulatory',
  'Respiratory',
  'Digestive',
  'Urinary',
  'Endocrine',
];

function loadHistory() {
  try {
    const data = JSON.parse(
      localStorage.getItem(HISTORY_KEY) || '[]'
    );

    if (!Array.isArray(data)) return [];

    return data.filter(
      (item) =>
        item &&
        Number.isFinite(item.score) &&
        Number.isFinite(item.total) &&
        item.total > 0 &&
        item.score >= 0 &&
        item.score <= item.total
    );
  } catch {
    return [];
  }
}

export default function Progress() {
  const [history, setHistory] = useState(loadHistory);

  useEffect(() => {
    const refresh = () => {
      setHistory(loadHistory());
    };

    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);

    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const totalQuizzes = history.length;

  const correctAnswers = history.reduce(
    (sum, item) => sum + item.score,
    0
  );

  const totalQuestions = history.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const accuracy = totalQuestions
    ? Math.round(
        (correctAnswers / totalQuestions) * 100
      )
    : 0;

  const bestScore = history.reduce(
    (best, item) =>
      Math.max(
        best,
        Math.round((item.score / item.total) * 100)
      ),
    0
  );

  const perfectQuiz = history.some(
    (item) => item.score === item.total
  );

  const completedSystems = new Set(
    history
      .map((item) => item.system)
      .filter((item) => bodySystems.includes(item))
  );

  const stats = [
    {
      icon: Brain,
      label: 'Quizzes Completed',
      value: totalQuizzes,
    },
    {
      icon: Target,
      label: 'Overall Accuracy',
      value: `${accuracy}%`,
    },
    {
      icon: Trophy,
      label: 'Best Score',
      value: `${bestScore}%`,
    },
    {
      icon: Activity,
      label: 'Correct Answers',
      value: correctAnswers,
    },
  ];

  const achievements = [
    {
      title: 'First Discovery',
      description: 'Complete your first quiz.',
      unlocked: totalQuizzes >= 1,
    },
    {
      title: 'Anatomy Explorer',
      description: 'Complete five quizzes.',
      unlocked: totalQuizzes >= 5,
    },
    {
      title: 'Perfect Precision',
      description: 'Answer every question correctly in a quiz.',
      unlocked: perfectQuiz,
    },
    {
      title: 'Dedicated Researcher',
      description: 'Answer 50 questions correctly.',
      unlocked: correctAnswers >= 50,
    },
    {
      title: 'System Specialist',
      description: 'Complete a quiz for all eight body systems.',
      unlocked: completedSystems.size === 8,
    },
    {
      title: 'Anatomy Scholar',
      description: 'Complete 20 quizzes.',
      unlocked: totalQuizzes >= 20,
    },
  ];

  return (
    <main className="origin-module-page">

      <div className="eyebrow">
        05 / LEARNING ANALYTICS
      </div>

      <h1>
        My <span>Progress.</span>
      </h1>

      <p className="module-description">
        Track your anatomical knowledge,
        completed assessments and learning performance.
      </p>

      <div className="progress-stat-grid">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className="progress-stat-card"
              key={stat.label}
            >
              <Icon size={25} />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          );
        })}

      </div>

      <section className="progress-history">

        <div className="progress-section-title">
          <Activity size={20} />
          <h2>System Performance</h2>
        </div>

        <p className="module-description">
          Accuracy from individual body system quizzes.
        </p>

        <div className="system-performance-grid">

          {bodySystems.map((system) => {
            const results = history.filter(
              (item) => item.system === system
            );

            const correct = results.reduce(
              (sum, item) => sum + item.score,
              0
            );

            const total = results.reduce(
              (sum, item) => sum + item.total,
              0
            );

            const percentage = total
              ? Math.round((correct / total) * 100)
              : 0;

            return (
              <article
                className="performance-card"
                key={system}
              >

                <div className="performance-heading">
                  <strong>{system}</strong>

                  <span>
                    {total
                      ? `${percentage}%`
                      : 'Not started'}
                  </span>
                </div>

                <div className="quiz-progress">
                  <div
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>

                <p>
                  {results.length} completed quizzes
                </p>

              </article>
            );
          })}

        </div>

      </section>

      <section className="progress-history">

        <div className="progress-section-title">
          <Clock size={20} />
          <h2>Learning History</h2>
        </div>

        {history.length === 0 ? (
          <div className="progress-empty">

            <Brain size={55} />

            <h3>Your journey starts here.</h3>

            <p>
              Complete a Knowledge Lab assessment
              to begin building your learning history.
            </p>

            <Link
              to="/knowledge"
              className="primary-btn"
            >
              Start Learning
              <ArrowUpRight size={17} />
            </Link>

          </div>
        ) : (
          <div className="progress-history-list">

            {[...history]
              .reverse()
              .map((item, index) => (
                <div
                  className="progress-history-row"
                  key={item.id || index}
                >

                  <div>

                    <strong>
                      {item.title || 'Anatomy Quiz'}
                    </strong>

                    <p>
                      {item.difficulty || 'Mixed'}
                      {' · '}
                      {item.date
                        ? new Date(
                            item.date
                          ).toLocaleDateString()
                        : 'Completed quiz'}
                    </p>

                  </div>

                  <div className="history-result">

                    <strong>
                      {item.score} / {item.total}
                    </strong>

                    <span>
                      {Math.round(
                        (item.score / item.total) * 100
                      )}%
                    </span>

                  </div>

                </div>
              ))}

          </div>
        )}

      </section>

      <section className="progress-history">

        <div className="progress-section-title">
          <Trophy size={20} />
          <h2>Achievements</h2>
        </div>

        <p className="module-description">
          {achievements.filter(
            (item) => item.unlocked
          ).length}
          {' / '}
          {achievements.length} achievements unlocked
        </p>

        <div className="achievement-grid">

          {achievements.map((item) => (
            <article
              key={item.title}
              className={
                item.unlocked
                  ? 'achievement-card unlocked'
                  : 'achievement-card'
              }
            >

              {item.unlocked ? (
                <Trophy size={28} />
              ) : (
                <Lock size={28} />
              )}

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span>
                {item.unlocked ? (
                  <>
                    <CheckCircle size={14} />
                    UNLOCKED
                  </>
                ) : (
                  'LOCKED'
                )}
              </span>

            </article>
          ))}

        </div>

      </section>

    </main>
  );
}