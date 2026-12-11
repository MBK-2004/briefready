
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, FileText,
  Sparkles, RotateCcw
} from "lucide-react";

export default function StatementInput() {
  const [statement, setStatement] = useState("");
  const navigate = useNavigate();

  const example =
    "I want to build an online appointment booking website where customers can register, book appointments, make payments, and receive booking confirmations. Admins should be able to manage appointments.";

  function analyze() {
    if (statement.trim().length < 15) {
      alert("Please enter a more detailed project statement.");
      return;
    }

    navigate("/results", {
      state: { statement }
    });
  }

  return (
    <main className="workspace-page">
      <div className="workspace-header">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} /> Back to Home
        </button>

        <span className="workspace-tag">
          CLARITYLABS / BRIEFREADY
        </span>
      </div>

      <div className="input-container">
        <div className="section-label">
          STEP 01 / YOUR PROJECT
        </div>

        <h1>
          Let's understand
          <span> your idea.</span>
        </h1>

        <p className="input-intro">
          Start by sharing what your client wants to build.
          Don't worry about formatting or perfect wording.
          Just describe the idea in your own words.
        </p>

        <div className="input-card">
          <div className="input-card-heading">
            <div>
              <FileText size={19} />
              <strong>Project statement</strong>
            </div>
            <span>REQUIRED</span>
          </div>

          <textarea
            value={statement}
            onChange={e => setStatement(e.target.value)}
            placeholder="Example: I want to build a website where customers can book appointments..."
          />

          <div className="textarea-footer">
            <span>{statement.trim().length} characters</span>
            <button
              className="text-button"
              onClick={() => setStatement("")}
            >
              <RotateCcw size={14} /> Clear
            </button>
          </div>

          <div className="example-box">
            <div className="example-heading">
            
              Need inspiration?
            </div>
            <p>{example}</p>
            <button
              className="text-button"
              onClick={() => setStatement(example)}
            >
              Use this example <ArrowRight size={14} />
            </button>
          </div>

          <button
            className="primary-btn analyze-btn"
            onClick={analyze}
          >
            Analyse my statement 
          </button>

          <p className="privacy-note">
            Your statement is processed locally in this prototype.
          </p>
        </div>
      </div>
    </main>
  );
}
