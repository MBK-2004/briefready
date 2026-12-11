
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft, AlertCircle, CheckCircle2,
  HelpCircle, FileText, Copy, Download,
  Sparkles, RotateCcw
} from "lucide-react";
import { analyzeStatement } from "../utils/analyzeStatement";

export default function AnalysisResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const statement = location.state?.statement || "";

  if (!statement) {
    return (
      <main className="workspace-page">
        <div className="empty-state">
          <FileText size={35} />
          <h2>No statement found</h2>
          <p>Please submit a project statement first.</p>
          <button
            className="primary-btn"
            onClick={() => navigate("/input")}
          >
            Enter statement
          </button>
        </div>
      </main>
    );
  }

  const result = analyzeStatement(statement);

  const brief = `
BRIEFREADY - PROJECT ANALYSIS

PROJECT OVERVIEW
${result.overview}

IDENTIFIED REQUIREMENTS
${result.requirements.length
  ? result.requirements.map(x => "- " + x).join("\n")
  : "No specific requirements identified."}

AMBIGUITIES
${result.ambiguities.length
  ? result.ambiguities.map(x => "- " + x).join("\n")
  : "No matching ambiguous keywords found."}

CLARIFICATION QUESTIONS
${result.questions.map((x, i) => `${i + 1}. ${x}`).join("\n")}

SUGGESTIONS
${result.suggestions.map(x => "- " + x).join("\n")}
`;

  function copyBrief() {
    navigator.clipboard.writeText(brief)
      .then(() => alert("Brief copied successfully!"))
      .catch(() => alert("Copy failed. Please try again."));
  }

  function downloadBrief() {
    const blob = new Blob([brief], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BriefReady-Project-Brief.txt";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="workspace-page">
      <div className="workspace-header">
        <button
          className="back-btn"
          onClick={() => navigate("/input")}
        >
          <ArrowLeft size={17} /> Edit statement
        </button>
        <span className="workspace-tag">
          CLARITYLABS / ANALYSIS
        </span>
      </div>

      <div className="results-container">
        <div className="section-label">
          STEP 02 / ANALYSIS COMPLETE
        </div>

        <div className="results-heading">
          <div>
            <h1>
              Your project,
              <span> made clearer.</span>
            </h1>
            <p>
              Here's what we identified from your statement.
            </p>
          </div>
          <div className="complete-icon">
            <CheckCircle2 size={28} />
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <FileText size={19} />
            <strong>{result.requirements.length}</strong>
            <span>Requirements found</span>
          </div>

          <div className="stat-card">
            <AlertCircle size={19} />
            <strong>{result.ambiguities.length}</strong>
            <span>Ambiguous terms</span>
          </div>

          <div className="stat-card">
            <HelpCircle size={19} />
            <strong>{result.questions.length}</strong>
            <span>Questions generated</span>
          </div>
        </div>

        <section className="result-panel">
          <div className="panel-heading">
            <FileText size={19} />
            <h3>Original project statement</h3>
          </div>
          <p className="statement-preview">{statement}</p>
        </section>

        <section className="result-panel">
          <div className="panel-heading">
            <CheckCircle2 size={19} />
            <h3>Identified requirements</h3>
          </div>

          {result.requirements.length > 0 ? (
            <div className="requirement-list">
              {result.requirements.map(item => (
                <div className="requirement-item" key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                  <span>Identified</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-message">
              No requirements were matched by the initial
              keyword-based analyzer. Add more details.
            </p>
          )}
        </section>

        <section className="result-panel">
          <div className="panel-heading">
            <AlertCircle size={19} />
            <h3>Potential ambiguities</h3>
          </div>

          {result.ambiguities.length > 0 ? (
            result.ambiguities.map(item => (
              <div className="warning-item" key={item}>
                <AlertCircle size={16} />
                <div>
                  <strong>"{item}"</strong>
                  <p>
                    This term may need a more specific
                    explanation from the client.
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-message">
              No matching ambiguous keywords found.
              This does not guarantee the statement is clear.
            </p>
          )}
        </section>

        <section className="result-panel">
          <div className="panel-heading">
            <HelpCircle size={19} />
            <h3>Questions to ask the client</h3>
          </div>

          <div className="question-list">
            {result.questions.map((question, index) => (
              <div className="question-item" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {question}
              </div>
            ))}
          </div>
        </section>

        <section className="result-panel">
          <div className="panel-heading">
            <Sparkles size={19} />
            <h3>Suggested improvements</h3>
          </div>

          {result.suggestions.map((item, index) => (
            <div className="suggestion-item" key={index}>
              <CheckCircle2 size={16} />
              {item}
            </div>
          ))}
        </section>

        <section className="export-panel">
          <div>
            <h3>Your project brief is ready.</h3>
            <p>Export the current analysis as a text document.</p>
          </div>

          <div className="export-actions">
            <button className="secondary-btn" onClick={copyBrief}>
              <Copy size={16} /> Copy brief
            </button>

            <button className="primary-btn" onClick={downloadBrief}>
              <Download size={16} /> Download brief
            </button>
          </div>
        </section>

        <button
          className="start-again"
          onClick={() => navigate("/input")}
        >
          <RotateCcw size={15} /> Analyse another statement
        </button>
      </div>
    </main>
  );
}
