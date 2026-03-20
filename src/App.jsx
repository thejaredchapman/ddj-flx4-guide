import { useState, useEffect } from "react";
import { sections } from "./data/sections";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("dj-theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const [activeSection, setActiveSection] = useState("");
  const [checkedMilestones, setCheckedMilestones] = useState(() => {
    const saved = localStorage.getItem("dj-milestones");
    return saved ? JSON.parse(saved) : {};
  });
  const [expandedLevels, setExpandedLevels] = useState({ 1: true });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dj-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("dj-milestones", JSON.stringify(checkedMilestones));
  }, [checkedMilestones]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const toggleMilestone = (i) => {
    setCheckedMilestones((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const toggleLevel = (level) => {
    setExpandedLevels((prev) => ({ ...prev, [level]: !prev[level] }));
  };

  const accentColors = {
    violet: "#8b5cf6",
    pink: "#ec4899",
    cyan: "#06b6d4",
    emerald: "#10b981",
    orange: "#f97316",
    amber: "#f59e0b",
    rose: "#f43f5e",
    blue: "#3b82f6",
  };

  const phraseColors = [
    "#8b5cf6", "#ec4899", "#f43f5e", "#06b6d4",
    "#3b82f6", "#f97316", "#10b981",
  ];

  return (
    <div className="app">
      {/* Nav */}
      <nav className="nav">
        <a href="#" className="nav-brand">
          <span>DDJ-FLX4</span> Guide
        </a>
        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "☽" : "☀"}
          </button>
        </div>
      </nav>

      {/* TOC dots */}
      <div className="toc">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`toc-dot ${activeSection === s.id ? "active" : ""}`}
            data-title={s.title}
            style={{
              background: accentColors[s.accent],
              opacity: activeSection === s.id ? 1 : 0.3,
            }}
            onClick={() =>
              document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })
            }
          />
        ))}
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="hero-badge">
          <span className="dot" />
          Pioneer DDJ-FLX4
        </div>
        <h1>Master Your Mix</h1>
        <p>
          The complete guide to DJing with the Pioneer DDJ-FLX4 — from
          unboxing to your first live set. Learn beatmatching, EQ mixing,
          effects, and more.
        </p>
        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() =>
              document
                .getElementById("what-is")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Start Learning ↓
          </button>
          <button
            className="btn-secondary"
            onClick={() =>
              document
                .getElementById("techniques")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Jump to Techniques
          </button>
        </div>
      </section>

      {/* Sections */}
      {sections.map((section) => (
        <section key={section.id} id={section.id}>
          <div className={`glass-card accent-${section.accent}`}>
            <div className="section-header">
              <span className="section-number">{section.number}</span>
              <h2 className="section-title">{section.title}</h2>
            </div>

            {/* Section 1: What Is */}
            {section.id === "what-is" && (
              <p className="content-text">{section.content}</p>
            )}

            {/* Section 2: What's in the Box */}
            {section.id === "whats-in-box" && (
              <div className="grid-2">
                <div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                    Included
                  </h3>
                  <ul className="item-list">
                    {section.included.map((item, i) => (
                      <li key={i}>
                        <span className="bullet" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
                    You'll Need
                  </h3>
                  <ul className="item-list">
                    {section.youNeed.map((item, i) => (
                      <li key={i}>
                        <span className="bullet" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Section 3: Layout / Controls */}
            {section.id === "layout" && (
              <div className="controls-grid">
                {section.controls.map((c, i) => (
                  <div className="control-item" key={i}>
                    <div>
                      <div className="control-name">{c.name}</div>
                      <div className="control-desc">{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Section 4: Software */}
            {section.id === "software" && (
              <div className="grid-2">
                {section.software.map((sw, i) => (
                  <div className="software-card" key={i}>
                    <div className="software-header">
                      <div>
                        <div className="software-name">{sw.name}</div>
                        {sw.badge && (
                          <span className="badge-recommended">{sw.badge}</span>
                        )}
                      </div>
                      <span className="software-rating">{sw.rating}</span>
                    </div>
                    <div className="software-bestfor">{sw.bestFor}</div>
                    <div className="pros-cons">
                      <div className="pros">
                        <h4>Pros</h4>
                        <ul>
                          {sw.pros.map((p, j) => (
                            <li key={j}>{p}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="cons">
                        <h4>Cons</h4>
                        <ul>
                          {sw.cons.map((c, j) => (
                            <li key={j}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Section 5: Setup */}
            {section.id === "setup" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {section.steps.map((step, i) => (
                  <div className="setup-step" key={i}>
                    <div className="step-number">{String.fromCharCode(65 + i)}</div>
                    <div className="step-content">
                      <div className="step-title">{step.title}</div>
                      <ul className="item-list">
                        {step.items.map((item, j) => (
                          <li key={j}>
                            <span className="bullet" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Section 6: Music Sources */}
            {section.id === "music" && (
              <>
                <div>
                  {section.sources.map((src, i) => (
                    <div className="source-row" key={i}>
                      <span className="source-name">{src.name}</span>
                      <span className="source-cost">{src.cost}</span>
                      <span className="source-note">{src.note}</span>
                    </div>
                  ))}
                </div>
                <div className="tip-box">{section.tip}</div>
              </>
            )}

            {/* Section 7: Organize */}
            {section.id === "organize" && (
              <>
                <div className="grid-3">
                  {section.categories.map((cat, i) => (
                    <div className="category-section" key={i}>
                      <div className="category-title">{cat.title}</div>
                      <div className="tag-list">
                        {cat.items.map((item, j) => (
                          <span className="tag" key={j}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="color-codes">
                  {section.colorCodes.map((cc, i) => (
                    <span className="color-code" key={i}>
                      <span
                        className="color-dot"
                        style={{ background: cc.color }}
                      />
                      {cc.label}
                    </span>
                  ))}
                </div>
              </>
            )}

            {/* Section 8: Freestyle */}
            {section.id === "freestyle" && (
              <div className="grid-2">
                {section.methods.map((m, i) => (
                  <div className="method-card" key={i}>
                    <div className="method-name">{m.name}</div>
                    <div className="method-desc">{m.desc}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Section 9: Techniques */}
            {section.id === "techniques" && (
              <div>
                {section.levels.map((lv) => (
                  <div className="level-card" key={lv.level}>
                    <div
                      className="level-header"
                      onClick={() => toggleLevel(lv.level)}
                    >
                      <div className="level-badge">
                        <span className="level-num">L{lv.level}</span>
                        <span className="level-name">{lv.name}</span>
                      </div>
                      <span className="level-weeks">{lv.weeks}</span>
                    </div>
                    {expandedLevels[lv.level] && (
                      <div className="level-skills">
                        {lv.skills.map((sk, i) => (
                          <div className="skill-item" key={i}>
                            <div className="skill-title">{sk.title}</div>
                            <div className="skill-desc">{sk.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Section 10: Phrase Mixing */}
            {section.id === "phrases" && (
              <>
                <p className="content-text">{section.content}</p>
                <div className="phrase-flow">
                  {section.structure.map((phase, i) => (
                    <span
                      className="phrase-block"
                      key={i}
                      style={{ background: phraseColors[i] }}
                    >
                      {phase}
                    </span>
                  ))}
                </div>
                <div className="tip-box">{section.tip}</div>
              </>
            )}

            {/* Section 11: Practice */}
            {section.id === "practice" && (
              <div className="grid-2">
                {section.routines.map((r, i) => (
                  <div className="routine-card" key={i}>
                    <div className="routine-header">
                      <div>
                        <div className="routine-title">{r.title}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                          {r.weeks}
                        </div>
                      </div>
                      <span className="routine-meta">{r.time}</span>
                    </div>
                    <ul className="routine-tasks">
                      {r.tasks.map((t, j) => (
                        <li key={j}>{t}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Section 12: Mistakes */}
            {section.id === "mistakes" && (
              <div>
                {section.mistakes.map((m, i) => (
                  <div className="mistake-row" key={i}>
                    <div className="mistake-label">{m.mistake}</div>
                    <div className="mistake-fix">{m.fix}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Section 13: Shortcuts */}
            {section.id === "shortcuts" && (
              <div className="shortcut-grid">
                {section.shortcuts.map((s, i) => (
                  <div className="shortcut-item" key={i}>
                    <span className="shortcut-key">{s.key}</span>
                    <span className="shortcut-action">{s.action}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Section 14: Next Level */}
            {section.id === "next-level" && (
              <>
                <div className="milestone-list">
                  {section.milestones.map((m, i) => (
                    <div className="milestone-item" key={i}>
                      <button
                        className={`milestone-check ${
                          checkedMilestones[i] ? "checked" : ""
                        }`}
                        onClick={() => toggleMilestone(i)}
                      >
                        {checkedMilestones[i] ? "✓" : ""}
                      </button>
                      <span
                        style={{
                          textDecoration: checkedMilestones[i]
                            ? "line-through"
                            : "none",
                          opacity: checkedMilestones[i] ? 0.5 : 1,
                        }}
                      >
                        {m}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="upgrade-path">
                  {section.upgradePath.map((u, i) => (
                    <div className="upgrade-card" key={i}>
                      <div className="upgrade-tier">{u.tier}</div>
                      <div className="upgrade-gear">{u.gear}</div>
                      <div className="upgrade-price">{u.price}</div>
                      {i < section.upgradePath.length - 1 && (
                        <span className="upgrade-arrow">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Section 15: Resources */}
            {section.id === "resources" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {section.resources.map((r, i) => (
                  <div className="resource-item" key={i}>
                    <div className="resource-info">
                      <span className="resource-name">{r.name}</span>
                      <span className="resource-desc">{r.desc}</span>
                    </div>
                    <span className="resource-type">{r.type}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Section 16: Linux */}
            {section.id === "linux" && (
              <>
                <p className="content-text">{section.content}</p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    marginTop: 20,
                  }}
                >
                  {section.steps.map((s, i) => (
                    <div key={i}>
                      <div className="step-title">{s.title}</div>
                      <div className="code-block">{s.code}</div>
                    </div>
                  ))}
                </div>
                <div className="comparison-grid" style={{ marginTop: 24 }}>
                  <div className="comp-header">Feature</div>
                  <div className="comp-header">Mixxx</div>
                  <div className="comp-header">rekordbox</div>
                  {section.comparison.map((c, i) => (
                    <div key={i} style={{ display: "contents" }}>
                      <div className="comp-cell">{c.feature}</div>
                      <div className="comp-cell">
                        {typeof c.mixxx === "boolean" ? (
                          c.mixxx ? (
                            <span className="comp-check">✓</span>
                          ) : (
                            <span className="comp-cross">✗</span>
                          )
                        ) : (
                          c.mixxx
                        )}
                      </div>
                      <div className="comp-cell">
                        {typeof c.rekordbox === "boolean" ? (
                          c.rekordbox ? (
                            <span className="comp-check">✓</span>
                          ) : (
                            <span className="comp-cross">✗</span>
                          )
                        ) : (
                          c.rekordbox
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      ))}

      {/* Quick Start */}
      <div className="quick-start">
        <h2>Your First Mix — Right Now</h2>
        <p>Follow these steps and you'll mix your first transition in minutes</p>
        <div className="quick-steps">
          {[
            "Plug everything in (USB, headphones, speakers)",
            "Open rekordbox, drag 2 songs to Deck 1 and Deck 2",
            "Press PLAY on Deck 1",
            "Put headphones on, press CUE for Deck 2",
            "Press PLAY on Deck 2",
            "Press SYNC on Deck 2 (just for now, to align beats)",
            "Cut the LOW EQ on Deck 2 all the way down",
            "Slowly bring up Deck 2's channel volume",
            "When a new phrase starts, SWAP the bass",
            "Fade out Deck 1's volume",
            "Congratulations — you just mixed!",
          ].map((step, i) => (
            <div className="quick-step" key={i}>
              <span className="quick-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="quick-text">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>
          Built with <span>♥</span> for DJs learning on the Pioneer DDJ-FLX4
        </p>
        <p style={{ marginTop: 8 }}>
          Now do it 1,000 more times. That's how you get great.
        </p>
      </footer>
    </div>
  );
}

export default App;
