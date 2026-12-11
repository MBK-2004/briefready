
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, CheckCircle2,
  FileText, Search, Sparkles, Target,
  MessageCircle, Layers
} from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={14} />
            CLARITY STARTS HERE
          </div>

          <h1>
            Great projects begin
            with <span>clear thinking.</span>
          </h1>

          <p className="hero-description">
            Turn unclear client ideas into structured,
            actionable project requirements. Understand
            what matters before development begins.
          </p>

          <div className="hero-actions">
            <Link to="/input" className="primary-btn">
              Analyse your statement <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="secondary-btn">
              See how it works
            </a>
          </div>

          <div className="hero-note">
            <CheckCircle2 size={16} />
            No account required. Start analysing instantly.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>PROJECT ANALYSIS</span>
            <span className="status-dot">● READY</span>
          </div>

          <div className="visual-input">
            <span className="mini-label">CLIENT STATEMENT</span>
            <p>
              "I need a website where customers
              can book appointments and manage
              their reservations."
            </p>
          </div>

          <div className="visual-divider">
            <span></span>
            <Sparkles size={18} />
            <span></span>
          </div>

          <div className="visual-result">
            <div className="result-heading">
              <Layers size={18} />
              <strong>Requirement breakdown</strong>
            </div>
            {[
              "Appointment booking",
              "Customer management",
              "Reservation tracking"
            ].map((item) => (
              <div className="mini-result" key={item}>
                <CheckCircle2 size={15} />
                {item}
              </div>
            ))}
            <div className="missing-box">
              <span>!</span>
              Some details need clarification
            </div>
          </div>

          <div className="floating-label">
            <Sparkles size={15} /> Clarity found
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <span>THINK CLEARLY.</span>
        <span>BUILD CONFIDENTLY.</span>
        <span>START WITH BRIEFREADY.</span>
      </section>

      <section className="section about-section" id="about">
        <div className="section-label">01 / ABOUT BRIEFREADY</div>
        <div className="about-grid">
          <h2>
            Because a good idea
            deserves a <span>clear plan.</span>
          </h2>
          <div>
            <p>
              Clients know what they want to build, but
              explaining every detail isn't always easy.
              This creates gaps between expectations
              and actual development.
            </p>
            <p>
              BriefReady helps identify those gaps,
              extract requirements and organize ideas
              into a meaningful project brief before
              development starts.
            </p>
          </div>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="section-label">02 / HOW IT WORKS</div>
        <h2>From scattered ideas to <span>structured clarity.</span></h2>
        <p className="section-description">
          Three simple steps to understand a project better.
        </p>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <FileText size={27} />
            <h3>Enter your idea</h3>
            <p>
              Paste the client's original project
              statement into BriefReady.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <Search size={27} />
            <h3>Analyse requirements</h3>
            <p>
              Identify requirements, missing details
              and confusing information.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <Target size={27} />
            <h3>Get your brief</h3>
            <p>
              Receive a structured brief and
              questions for the client.
            </p>
          </div>
        </div>
      </section>

      <section className="section help-section" id="help">
        <div className="section-label">03 / NEED HELP?</div>
        <h2>Frequently asked questions.</h2>

        <div className="faq-list">
          <details>
            <summary>What is BriefReady?</summary>
            <p>
              BriefReady is a requirement analysis tool
              that helps transform unclear project
              statements into structured briefs.
            </p>
          </details>

          <details>
            <summary>Who can use BriefReady?</summary>
            <p>
              Developers, project managers, students,
              freelancers and anyone who works with
              project requirements.
            </p>
          </details>

          <details>
            <summary>Do I need technical knowledge?</summary>
            <p>
              No. You only need to provide a project
              statement in ordinary language.
            </p>
          </details>

          <details>
            <summary>What will I get after analysis?</summary>
            <p>
              You will receive extracted requirements,
              missing details, ambiguities and
              clarification questions.
            </p>
          </details>
        </div>
      </section>

      <section className="final-cta">
        <Sparkles size={25} />
        <h2>Make your next project clearer.</h2>
        <p>Start with the idea. Leave with a structured brief.</p>
        <Link to="/input" className="primary-btn light-btn">
          Get started <ArrowUpRight size={18} />
        </Link>
      </section>

      <footer className="footer">
        <Link to="/" className="brand">
          <Layers size={20} />
          briefready
        </Link>
        <span>Built with clarity by ClarityLabs.</span>
        <span>© 2026 BriefReady</span>
      </footer>
    </main>
  );
}
