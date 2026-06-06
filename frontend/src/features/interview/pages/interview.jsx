import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "../style/interview.scss";
import { useInterview } from "../hooks/useinterview";

const navItems = [
  { id: "technical", label: "Technical questions" },
  { id: "behavioral", label: "Behavioral questions" },
  { id: "roadmap", label: "Road Map" },
];

const severityLabels = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const Interview = () => {
  const { interviewId } = useParams();
  const { loading, error, report, handleGetInterviewReportById } = useInterview();

  useEffect(() => {
    handleGetInterviewReportById(interviewId).catch(() => {});
  }, [handleGetInterviewReportById, interviewId]);

  if (loading && !report) {
    return (
      <main className="interview-report-page">
        <section className="report-state-card">
          <span className="section-mark" aria-hidden="true" />
          <h1>Loading interview report...</h1>
        </section>
      </main>
    );
  }

  if (error && !report) {
    return (
      <main className="interview-report-page">
        <section className="report-state-card">
          <span className="section-mark" aria-hidden="true" />
          <h1>Report not available</h1>
          <p>{error}</p>
          <Link to="/">Create a new report</Link>
        </section>
      </main>
    );
  }

  if (!report) {
    return null;
  }

  const technicalQuestions = report.technicalQuestions || [];
  const behavioralQuestions = report.behavioralQuestions || [];
  const skillGaps = report.skillGaps || [];
  const preparationPlan = report.preparationPlan || report.preparationTips || [];

  return (
    <main className="interview-report-page">
      <section className="report-shell" aria-label="Interview report">
        <aside className="report-sidebar" aria-label="Report sections">
          <div className="score-card">
            <span>Match Score</span>
            <strong>{report.matchScore ?? 0}%</strong>
          </div>

          <nav className="report-nav">
            {navItems.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <section className="report-content">
          <header className="report-header">
            <p>Interview Strategy</p>
            <h1>Personalized Interview Plan</h1>
            <span>{report.jobDescription}</span>
          </header>

          <section className="report-section" id="technical">
            <div className="section-heading">
              <span className="section-mark" aria-hidden="true" />
              <h2>Technical Questions</h2>
            </div>

            <div className="question-list">
              {technicalQuestions.map((item, index) => (
                <article className="question-card" key={`${item.question}-${index}`}>
                  <h3>{item.question}</h3>
                  <p>
                    <strong>Intention:</strong> {item.intention}
                  </p>
                  <p>
                    <strong>Answer:</strong> {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="report-section" id="behavioral">
            <div className="section-heading">
              <span className="section-mark" aria-hidden="true" />
              <h2>Behavioral Questions</h2>
            </div>

            <div className="question-list">
              {behavioralQuestions.map((item, index) => (
                <article className="question-card" key={`${item.question}-${index}`}>
                  <h3>{item.question}</h3>
                  <p>
                    <strong>Intention:</strong> {item.intention}
                  </p>
                  <p>
                    <strong>Answer:</strong> {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="report-section" id="roadmap">
            <div className="section-heading">
              <span className="section-mark" aria-hidden="true" />
              <h2>Road Map</h2>
            </div>

            <div className="roadmap-list">
              {preparationPlan.map((tip) => (
                <article className="roadmap-card" key={tip.day}>
                  <span>Day {tip.day}</span>
                  <h3>{tip.focus}</h3>
                  {tip.description && <p>{tip.description}</p>}
                  <p>{tip.tasks}</p>
                </article>
              ))}
            </div>
          </section>
        </section>

        <aside className="skill-panel" aria-label="Skill gaps">
          <h2>Skill Gaps</h2>

          <div className="skill-tags">
            {skillGaps.map((gap) => (
              <span className={`skill-tag skill-tag--${gap.severity}`} key={gap.skill}>
                {gap.skill}
                <small>{severityLabels[gap.severity]}</small>
              </span>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Interview;
