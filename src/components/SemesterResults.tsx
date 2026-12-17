"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Lock, Unlock, X } from "lucide-react";
import { portfolioData, type SemesterResult } from "@/data/portfolio";
import { PenMark, smoothPath } from "./marginalia/marginalia-portfolio";

// Semester results: public SGPA curve + rows; the marksheet PDF is unlocked by a server-checked passcode.
export function SemesterResults() {
  const { education } = portfolioData;
  const [unlocked, setUnlocked] = useState(false);
  const [active, setActive] = useState<SemesterResult | null>(null);
  const [asking, setAsking] = useState(false);
  const [pending, setPending] = useState<SemesterResult | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const pass = useRef("");
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  useEffect(() => () => { if (pdfUrl) URL.revokeObjectURL(pdfUrl); }, [pdfUrl]);

  const close = () => {
    setActive(null);
    setAsking(false);
    setPending(null);
    setError("");
  };

  useEffect(() => {
    if (!active && !asking) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, asking]);

  // Returns an error message, or "" on success
  const open = async (sem: SemesterResult | null, passcode: string) => {
    try {
      const res = await fetch("/api/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sem: sem?.id ?? "sem-1", passcode }),
      });
      if (!res.ok) return ((await res.json()) as { message: string }).message;
      const blob = await res.blob();
      pass.current = passcode;
      setUnlocked(true);
      if (sem) {
        setPdfUrl(URL.createObjectURL(blob));
        setActive(sem);
      }
      return "";
    } catch {
      return "Could not load the result. Try again.";
    }
  };

  const select = async (sem: SemesterResult) => {
    if (unlocked && !(await open(sem, pass.current))) return;
    setPending(sem);
    setCode("");
    setError("");
    setAsking(true);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const msg = await open(pending, code.trim());
    if (msg) return setError(msg);
    setAsking(false);
    setPending(null);
    setCode("");
  };

  const pts = education.semesters.map((s, i) => {
    const y = 120 - ((parseFloat(s.sgpa) - 5.8) / 2.2) * 90;
    return { s, x: 50 + i * 106, y };
  });

  return (
    <div className="mgn-res" data-ink>
      <div className="mgn-res-top">
        <div>
          <span className="mgn-res-l">semester-wise results</span>
          <div className="mgn-res-big">
            <div>
              <span className="mgn-res-n mgn-mk">
                {education.cgpa}
                <PenMark kind="oval" seed={301} padX={10} padY={4} />
              </span>
              <span className="mgn-res-l">cgpa</span>
            </div>
            <div>
              <span className="mgn-res-n">{education.totalCreditsEarned}</span>
              <span className="mgn-res-l">credits cleared</span>
            </div>
          </div>
        </div>
        <svg viewBox="0 0 420 170" className="mgn-res-chart mgn-ink" role="img" aria-label="SGPA of each semester">
          <path d="M20 150H400" style={{ stroke: "var(--rule)", strokeWidth: 1 }} />
          <path className="mgn-draw" pathLength={1} d={smoothPath(pts.map((p) => [p.x, p.y] as [number, number]))} style={{ strokeWidth: 2.6 }} />
          {pts.map(({ s, x, y }) => (
            <g
              key={s.id}
              className="mgn-res-node"
              role="button"
              tabIndex={0}
              aria-label={`${s.title}, SGPA ${s.sgpa}. Open marksheet`}
              onClick={() => select(s)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select(s))}
            >
              <circle cx={x} cy={y} r={18} fill="transparent" stroke="none" />
              <circle className="d" cx={x} cy={y} r={6} />
              <text x={x} y={y - 16} textAnchor="middle" fontSize={22} style={{ fontFamily: "var(--mgn-hand)", stroke: "none" }}>{s.sgpa}</text>
              <text x={x} y={166} textAnchor="middle" fontSize={11} style={{ fontFamily: "var(--mgn-body)", stroke: "none", letterSpacing: ".06em" }}>{s.semesterNumber}</text>
            </g>
          ))}
        </svg>
      </div>

      <ul className="mgn-res-list">
        {education.semesters.map((s) => (
          <li key={s.id}>
            <button type="button" className="mgn-res-row" onClick={() => select(s)}>
              <small>{s.semesterNumber}</small>
              <span>
                <b>{s.title} · {s.examSession}</b>
                <span className="s">{s.highlightSummary}</span>
              </span>
              <span>
                <span className="v">{s.sgpa}</span>
                <span className="s">SGPA · {s.earnedCredits}/{s.totalCredits} credits</span>
              </span>
              <span className="k">
                {!unlocked && <Lock size={14} aria-hidden />}
                marksheet
                <ArrowUpRight size={16} aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mgn-res-school">
        {education.schooling.map((q) => (
          <div key={q.level}>
            <span className="mgn-res-l">{q.board} · {q.year}</span>
            <b style={{ display: "block", fontWeight: 500 }}>{q.level} — {q.score}</b>
            <span className="mgn-muted" style={{ fontSize: 13 }}>{q.school}</span>
          </div>
        ))}
      </div>

      {mounted &&
        createPortal(
          <>
            {asking && (
              <div className="mgm-back" role="dialog" aria-modal="true" aria-labelledby="mgm-title" onClick={close}>
                <form className="mgm-card" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
                  <button type="button" className="mgm-x" onClick={close} aria-label="Close">
                    <X size={18} />
                  </button>
                  <span className="mgm-hand">private marksheet</span>
                  <h3 id="mgm-title">{pending ? `${pending.title} marksheet` : "Unlock semester results"}</h3>
                  <p>Enter the passkey to view the full marksheet PDF.</p>
                  <input
                    type="password"
                    autoFocus
                    value={code}
                    onChange={(e) => { setCode(e.target.value); setError(""); }}
                    placeholder="Passcode"
                    aria-label="Access passcode"
                  />
                  {error && <p role="alert" className="mgm-err">{error}</p>}
                  <button type="submit" className="mgm-go">
                    <Unlock size={15} aria-hidden /> Unlock
                  </button>
                </form>
              </div>
            )}
            {active && unlocked && pdfUrl && (
              <div className="mgm-back" role="dialog" aria-modal="true" aria-label={`${active.title} marksheet`} onClick={close}>
                <div className="mgm-pdf" onClick={(e) => e.stopPropagation()}>
                  <div className="mgm-bar">
                    <b>{active.title}</b>
                    <span>
                      <a href={pdfUrl} download={`${active.id}-result.pdf`}>Download PDF</a>
                      <button type="button" onClick={close}>Close</button>
                    </span>
                  </div>
                  <iframe src={pdfUrl} title="Marksheet" />
                </div>
              </div>
            )}
          </>,
          document.body,
        )}
    </div>
  );
}
