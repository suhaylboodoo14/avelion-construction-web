import React, { useState, useEffect, useMemo } from 'react';
import { Check, Circle, ChevronDown, ChevronRight, AlertTriangle, Plus, Trash2, RefreshCw, Download, Clock, Tag } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════
// DERIVED FROM avelion.config.json v2.2.1
// ═══════════════════════════════════════════════════════════════════════
// The PHASES array below mirrors $.phases in the config file. The success
// status colour is sourced from $.brand.statusColors.
// To update: edit avelion.config.json, then regenerate this section.
// /scripts/verify-canonical.sh checks that this snapshot matches the
// config and fails the build if drift is detected.
// ═══════════════════════════════════════════════════════════════════════

// ─── Brand tokens ───────────────────────────────────────────────────────
const C = {
  // Brand palette (from $.brand.colors)
  graphite: '#111418',
  graphite900: '#08090C',
  carbon: '#1B2027',
  sand: '#E7DFD2',
  sand75: 'rgba(231, 223, 210, 0.75)',
  sand60: 'rgba(231, 223, 210, 0.6)',
  ivory: '#F5F1EA',
  copper: '#B87333',
  copper400: '#C8884A',
  steel: '#6F7A86',
  steel700: '#4D5662',
  steelLight: '#C9CDD2',
  // Universal neutrals (from $.brand.universalNeutrals)
  white: '#FFFFFF',
  // Status feedback (from $.brand.statusColors) — internal/admin tooling only
  success:   '#5A8E66',
  successBg: 'rgba(90, 142, 102, 0.15)',
  amberBg: 'rgba(184, 115, 51, 0.15)',
};

const fontDisplay = '"Cormorant Garamond", Garamond, "Times New Roman", serif';
const fontBody = '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const fontMono = 'ui-monospace, "SF Mono", Consolas, monospace';

// ─── Phases (from $.phases) ─────────────────────────────────────────────
const PHASES = [
  { id: '1',   name: 'Provisioning',                              time: '6\u20138h',           subtasks: null },
  { id: '1.1', name: 'Create avelion.config.json',                time: '30m',             isNew: 'v2.2', subtasks: null },
  { id: '2',   name: 'Content & Data Prep',                       time: '4h',              subtasks: null },
  { id: '2.5', name: 'Pre-commit hooks (consume config)',         time: '30m',             isNew: 'v2.1', subtasks: null },
  { id: '3',   name: 'Scaffold + Brand Law',                      time: '60m',             subtasks: null },
  { id: '4',   name: 'Layout & Shell',                            time: '60m',             subtasks: null },
  { id: '5',   name: 'Hero & Homepage (+ /trade-catalogue stub)', time: '90\u2013120m',        subtasks: null },
  { id: '6',   name: 'Routes',                                    time: '6\u201310h',          subtasks: [
    { id: '6a', name: 'RFQ form (highest priority)',                time: '60m' },
    { id: '6b', name: 'Products index + 15 category pages',         time: '60m' },
    { id: '6c', name: 'Product pages',                              time: '30m' },
    { id: '6d', name: 'Markets (+ Veo loops or Nano Banana fallback)', time: '45\u201360m' },
    { id: '6e', name: 'Certifications',                             time: '20m' },
    { id: '6f', name: 'Factory Network',                            time: '30m' },
    { id: '6g', name: 'About + Contact',                            time: '30m' },
    { id: '6h', name: 'Thank-you, Privacy, Terms',                  time: '15m' },
  ]},
  { id: '6.5', name: 'Trade Catalogue + RFQ Basket',              time: '3h',              isNew: 'v2.1', subtasks: [
    { id: '6.5a', name: 'Types + Sanity queries + localStorage helpers', time: '30m' },
    { id: '6.5b', name: 'Catalogue UI (tree, search, filters, grid, card)', time: '60m' },
    { id: '6.5c', name: 'RFQ Basket (sidebar, drawer, item, ClearDialog)', time: '45m' },
    { id: '6.5d', name: 'Page + RFQForm prefill + nav updates',     time: '45m' },
  ]},
  { id: '6.9', name: 'Security + Consent + Rate limit',           time: '90m + 7d Report-Only window', isNew: 'v2.1', subtasks: null },
  { id: '7',   name: 'SEO + JSON-LD + Sitemap + Analytics',       time: '90m',             subtasks: null },
  { id: '8',   name: 'Testing Infrastructure',                    time: '90m',             subtasks: null },
  { id: '9',   name: 'Audit + Gemini QA + Claude Design Review',  time: '90m',             subtasks: null },
  { id: '10',  name: 'Deploy + DNS + Search Console',             time: '90m',             subtasks: null },
  { id: '11',  name: 'Session Log + Tag + Handoff',               time: '30m',             subtasks: null },
];

const PROGRESS_KEY = 'avelion_phase_progress_v1';
const BYPASS_KEY = 'avelion_bypass_log_v1';

// ─── Storage hooks ──────────────────────────────────────────────────────
function useProgress() {
  const [progress, setProgress] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(PROGRESS_KEY);
        if (r && r.value) setProgress(JSON.parse(r.value));
      } catch (e) { /* no prior progress */ }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) {}
    })();
  }, [progress, loaded]);

  const togglePhase = (phaseId) => {
    setProgress(prev => {
      const cur = prev[phaseId] || { status: 'not_started', subtasks: {} };
      const next = cur.status === 'done'
        ? { ...cur, status: 'not_started', completedAt: null }
        : { ...cur, status: 'done', completedAt: new Date().toISOString() };
      return { ...prev, [phaseId]: next };
    });
  };

  const setPhaseStatus = (phaseId, status) => {
    setProgress(prev => {
      const cur = prev[phaseId] || { status: 'not_started', subtasks: {} };
      return { ...prev, [phaseId]: { ...cur, status, completedAt: status === 'done' ? new Date().toISOString() : null } };
    });
  };

  const toggleSubtask = (phaseId, subtaskId) => {
    setProgress(prev => {
      const cur = prev[phaseId] || { status: 'not_started', subtasks: {} };
      const newSubtasks = { ...(cur.subtasks || {}) };
      newSubtasks[subtaskId] = !newSubtasks[subtaskId];
      return { ...prev, [phaseId]: { ...cur, subtasks: newSubtasks } };
    });
  };

  const reset = () => setProgress({});

  return { progress, loaded, togglePhase, setPhaseStatus, toggleSubtask, reset };
}

function useBypassLog() {
  const [log, setLog] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(BYPASS_KEY);
        if (r && r.value) setLog(JSON.parse(r.value));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try { await window.storage.set(BYPASS_KEY, JSON.stringify(log)); } catch (e) {}
    })();
  }, [log, loaded]);

  const addEntry = (entry) => setLog(prev => [{ ...entry, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...prev]);
  const removeEntry = (id) => setLog(prev => prev.filter(e => e.id !== id));

  return { log, addEntry, removeEntry };
}

// ─── Status helpers ─────────────────────────────────────────────────────
function getPhaseStatus(phase, progress) {
  const p = progress[phase.id];
  if (phase.subtasks) {
    const total = phase.subtasks.length;
    const done = phase.subtasks.filter(st => p?.subtasks?.[st.id]).length;
    if (done === 0) return { status: p?.status || 'not_started', done, total };
    if (done === total) return { status: 'done', done, total };
    return { status: 'in_progress', done, total };
  }
  return { status: p?.status || 'not_started', done: 0, total: 0 };
}

// ─── Subcomponents ──────────────────────────────────────────────────────

function StatusDot({ status, size = 10 }) {
  const color = status === 'done' ? C.success : status === 'in_progress' ? C.copper : C.steel;
  const bg = status === 'done' ? C.success : 'transparent';
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%',
      border: `2px solid ${color}`, background: bg,
      display: 'inline-block', flexShrink: 0,
    }} />
  );
}

function PhaseRow({ phase, progress, expanded, onToggleExpand, togglePhase, toggleSubtask, setPhaseStatus }) {
  const { status, done, total } = getPhaseStatus(phase, progress);
  const hasSubtasks = !!phase.subtasks;
  const isDone = status === 'done';
  const isInProgress = status === 'in_progress';

  return (
    <div style={{
      background: C.carbon,
      border: `1px solid ${isDone ? 'rgba(90, 142, 102, 0.4)' : (isInProgress ? 'rgba(184, 115, 51, 0.4)' : C.steel700)}`,
      borderLeft: `3px solid ${isDone ? C.success : (isInProgress ? C.copper : C.steel700)}`,
    }} className="rounded-sm mb-2">
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Status checkbox */}
        <button
          onClick={() => !hasSubtasks && togglePhase(phase.id)}
          disabled={hasSubtasks}
          aria-label={`Mark phase ${phase.id} ${isDone ? 'incomplete' : 'complete'}`}
          style={{
            width: 22, height: 22, borderRadius: 4,
            background: isDone ? C.success : 'transparent',
            border: `2px solid ${isDone ? C.success : C.steel}`,
            cursor: hasSubtasks ? 'default' : 'pointer',
            opacity: hasSubtasks ? 0.6 : 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}
        >
          {isDone && <Check size={14} style={{ color: C.white }} />}
        </button>

        {/* Phase ID + name */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span style={{ color: C.copper, fontFamily: fontMono, fontWeight: 600 }} className="text-xs uppercase tracking-wider">
              Phase {phase.id}
            </span>
            {phase.isNew && (
              <span style={{ background: C.amberBg, color: C.copper, fontFamily: fontBody }}
                    className="px-1.5 py-0.5 text-xs uppercase tracking-wider rounded-sm">
                NEW {typeof phase.isNew === 'string' ? phase.isNew : 'v2.1'}
              </span>
            )}
            {hasSubtasks && (
              <span style={{ color: C.steel, fontFamily: fontMono }} className="text-xs">
                {done}/{total}
              </span>
            )}
          </div>
          <div style={{ color: isDone ? C.sand60 : C.sand, fontFamily: fontBody, textDecoration: isDone ? 'line-through' : 'none' }}
               className="text-sm mt-0.5">
            {phase.name}
          </div>
        </div>

        {/* Time */}
        <div style={{ color: C.steel, fontFamily: fontMono }} className="text-xs flex items-center gap-1 flex-shrink-0">
          <Clock size={12} /> {phase.time}
        </div>

        {/* Status select for non-subtask phases */}
        {!hasSubtasks && (
          <select
            value={status}
            onChange={(e) => setPhaseStatus(phase.id, e.target.value)}
            style={{
              background: C.graphite, border: `1px solid ${C.steel700}`, color: C.sand,
              fontFamily: fontBody,
            }}
            className="text-xs rounded-sm px-2 py-1 focus:outline-none"
          >
            <option value="not_started">Not started</option>
            <option value="in_progress">In progress</option>
            <option value="done">Done</option>
          </select>
        )}

        {/* Expand for subtasks */}
        {hasSubtasks && (
          <button
            onClick={onToggleExpand}
            aria-label={expanded ? 'Collapse sub-tasks' : 'Expand sub-tasks'}
            style={{ color: C.sand75 }}
            className="p-1 hover:text-white transition-colors"
          >
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        )}
      </div>

      {/* Sub-tasks */}
      {hasSubtasks && expanded && (
        <div style={{ borderTop: `1px solid ${C.steel700}` }} className="px-4 py-3">
          {phase.subtasks.map(st => {
            const stDone = !!progress[phase.id]?.subtasks?.[st.id];
            return (
              <div key={st.id} className="flex items-center gap-3 py-1.5">
                <button
                  onClick={() => toggleSubtask(phase.id, st.id)}
                  aria-label={`Mark sub-task ${st.id} ${stDone ? 'incomplete' : 'complete'}`}
                  style={{
                    width: 18, height: 18, borderRadius: 3,
                    background: stDone ? C.success : 'transparent',
                    border: `2px solid ${stDone ? C.success : C.steel}`,
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}
                >
                  {stDone && <Check size={11} style={{ color: C.white }} />}
                </button>
                <span style={{ color: C.copper, fontFamily: fontMono, fontWeight: 600 }} className="text-xs">
                  {st.id}
                </span>
                <span style={{
                  color: stDone ? C.sand60 : C.sand,
                  fontFamily: fontBody,
                  textDecoration: stDone ? 'line-through' : 'none',
                }} className="text-sm flex-1">
                  {st.name}
                </span>
                <span style={{ color: C.steel, fontFamily: fontMono }} className="text-xs flex-shrink-0">
                  {st.time}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ProgressHeader({ progress }) {
  const stats = useMemo(() => {
    let totalUnits = 0; let doneUnits = 0;
    PHASES.forEach(phase => {
      if (phase.subtasks) {
        totalUnits += phase.subtasks.length;
        doneUnits += phase.subtasks.filter(st => progress[phase.id]?.subtasks?.[st.id]).length;
      } else {
        totalUnits += 1;
        if (progress[phase.id]?.status === 'done') doneUnits += 1;
      }
    });
    const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;
    const nextUp = PHASES.find(p => {
      const s = getPhaseStatus(p, progress);
      return s.status !== 'done';
    });
    const phasesDone = PHASES.filter(p => getPhaseStatus(p, progress).status === 'done').length;
    return { pct, doneUnits, totalUnits, nextUp, phasesDone };
  }, [progress]);

  return (
    <div style={{ background: C.carbon, border: `1px solid ${C.steel700}` }}
         className="rounded-sm p-5 mb-6">
      <div className="flex items-end justify-between mb-3 flex-wrap gap-3">
        <div>
          <div style={{ color: C.copper, fontFamily: fontBody, letterSpacing: '0.18em' }}
               className="text-xs uppercase font-medium mb-1">
            Progress
          </div>
          <div style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500, lineHeight: 1 }}
               className="text-4xl">
            {stats.pct}<span style={{ color: C.copper }}>%</span>
          </div>
        </div>
        <div className="text-right">
          <div style={{ color: C.sand75, fontFamily: fontBody }} className="text-xs uppercase tracking-wider mb-1">
            {stats.phasesDone} / {PHASES.length} phases
          </div>
          <div style={{ color: C.sand, fontFamily: fontMono }} className="text-sm">
            {stats.doneUnits} / {stats.totalUnits} units
          </div>
        </div>
      </div>
      <div style={{ background: C.graphite, height: 6, borderRadius: 3, overflow: 'hidden' }} className="mb-3">
        <div style={{
          background: stats.pct === 100 ? C.success : C.copper,
          width: `${stats.pct}%`,
          height: '100%',
          transition: 'width 300ms ease',
        }} />
      </div>
      {stats.nextUp ? (
        <div style={{ color: C.sand75, fontFamily: fontBody }} className="text-sm">
          Next up: <span style={{ color: C.copper, fontFamily: fontMono, fontWeight: 600 }}>Phase {stats.nextUp.id}</span> · {stats.nextUp.name}
        </div>
      ) : (
        <div style={{ color: C.success, fontFamily: fontBody }} className="text-sm flex items-center gap-2">
          <Check size={14} /> All phases complete. Apply v2.1.0-launch-ready tag.
        </div>
      )}
    </div>
  );
}

function BypassLog({ log, addEntry, removeEntry }) {
  const [phaseInput, setPhaseInput] = useState('');
  const [reasonInput, setReasonInput] = useState('');
  const [commitInput, setCommitInput] = useState('');
  const [showForm, setShowForm] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!phaseInput.trim() || !reasonInput.trim()) return;
    addEntry({ phase: phaseInput.trim(), reason: reasonInput.trim(), commit: commitInput.trim() });
    setPhaseInput(''); setReasonInput(''); setCommitInput('');
    setShowForm(false);
  };

  return (
    <section style={{ background: C.carbon, border: `1px solid ${C.steel700}`, borderLeft: `3px solid ${C.copper}` }}
             className="rounded-sm p-5 mt-6">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h2 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500 }} className="text-xl mb-1 flex items-center gap-2">
            <AlertTriangle size={18} style={{ color: C.copper }} />
            Pre-commit hook bypass log
          </h2>
          <p style={{ color: C.sand75, fontFamily: fontBody }} className="text-xs leading-relaxed max-w-3xl">
            CLAUDE.md §1 + §15A failure mode #8: every <code style={{ background: C.graphite900, color: C.copper, padding: '1px 4px', borderRadius: 2, fontFamily: fontMono }}>--no-verify</code> bypass is logged with reason. Without a log entry, the commit is unaudited.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
          className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm hover:opacity-90 flex items-center gap-1 flex-shrink-0"
        >
          <Plus size={12} /> Log bypass
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} style={{ background: C.graphite, border: `1px solid ${C.steel700}` }}
              className="rounded-sm p-4 mb-4 space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Phase</label>
              <input type="text" value={phaseInput} onChange={(e) => setPhaseInput(e.target.value)}
                     placeholder="e.g. 6.5b"
                     style={{ background: C.graphite900, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
                     className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none"
                     onFocus={e => e.target.style.borderColor = C.copper}
                     onBlur={e => e.target.style.borderColor = C.steel700} />
            </div>
            <div>
              <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Commit hash (optional)</label>
              <input type="text" value={commitInput} onChange={(e) => setCommitInput(e.target.value)}
                     placeholder="e.g. a3f2c1d"
                     style={{ background: C.graphite900, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontMono }}
                     className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none"
                     onFocus={e => e.target.style.borderColor = C.copper}
                     onBlur={e => e.target.style.borderColor = C.steel700} />
            </div>
          </div>
          <div>
            <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Reason</label>
            <textarea value={reasonInput} onChange={(e) => setReasonInput(e.target.value)} rows={2}
                      placeholder="What was bypassed and why? Be specific."
                      style={{ background: C.graphite900, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
                      className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none resize-none"
                      onFocus={e => e.target.style.borderColor = C.copper}
                      onBlur={e => e.target.style.borderColor = C.steel700} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)}
                    style={{ background: 'transparent', border: `1px solid ${C.steel}`, color: C.sand75, fontFamily: fontBody }}
                    className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm">
              Cancel
            </button>
            <button type="submit"
                    style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
                    className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm hover:opacity-90">
              Save entry
            </button>
          </div>
        </form>
      )}

      {log.length === 0 ? (
        <p style={{ color: C.sand60, fontFamily: fontBody }} className="text-sm py-4 text-center">
          No bypasses logged. Hopefully it stays that way.
        </p>
      ) : (
        <div className="space-y-2">
          {log.map(entry => (
            <div key={entry.id} style={{ background: C.graphite, border: `1px solid ${C.steel700}` }}
                 className="rounded-sm p-3 flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span style={{ color: C.copper, fontFamily: fontMono, fontWeight: 600 }} className="text-xs">Phase {entry.phase}</span>
                  <span style={{ color: C.steel }} className="text-xs">·</span>
                  <span style={{ color: C.sand60, fontFamily: fontMono }} className="text-xs">{new Date(entry.createdAt).toLocaleString()}</span>
                  {entry.commit && (
                    <>
                      <span style={{ color: C.steel }} className="text-xs">·</span>
                      <span style={{ color: C.sand75, fontFamily: fontMono }} className="text-xs">{entry.commit}</span>
                    </>
                  )}
                </div>
                <p style={{ color: C.sand, fontFamily: fontBody }} className="text-sm leading-relaxed">{entry.reason}</p>
              </div>
              <button
                onClick={() => removeEntry(entry.id)}
                aria-label="Remove bypass entry"
                style={{ color: C.steel }}
                className="p-1 hover:text-white transition-colors flex-shrink-0"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function FooterControls({ onReset, onExport, progress, log }) {
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        {confirmReset ? (
          <>
            <span style={{ color: C.sand75, fontFamily: fontBody }} className="text-xs">
              Reset all progress and bypass log? This cannot be undone.
            </span>
            <button
              onClick={() => { onReset(); setConfirmReset(false); }}
              style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
              className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm">Confirm reset</button>
            <button
              onClick={() => setConfirmReset(false)}
              style={{ background: 'transparent', border: `1px solid ${C.steel}`, color: C.sand75, fontFamily: fontBody }}
              className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm">Cancel</button>
          </>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            style={{ background: 'transparent', border: `1px solid ${C.steel}`, color: C.sand75, fontFamily: fontBody }}
            className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm flex items-center gap-1 hover:border-white">
            <RefreshCw size={12} /> Reset all
          </button>
        )}
      </div>
      <button
        onClick={onExport}
        style={{ background: 'transparent', border: `1px solid ${C.copper}`, color: C.copper, fontFamily: fontBody }}
        className="px-3 py-1.5 text-xs uppercase tracking-wider rounded-sm flex items-center gap-1 hover:opacity-80">
        <Download size={12} /> Export JSON
      </button>
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────────────────

export default function PhaseTracker() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const { progress, togglePhase, setPhaseStatus, toggleSubtask, reset } = useProgress();
  const { log, addEntry, removeEntry } = useBypassLog();
  const [expanded, setExpanded] = useState({ '6': false, '6.5': true });

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const handleExport = () => {
    const data = { progress, bypassLog: log, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avelion-progress-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => { reset(); /* leave bypass log alone — that's an audit trail */ };

  return (
    <div style={{ background: C.graphite, minHeight: '100vh', fontFamily: fontBody, color: C.sand }}>
      <header style={{ background: C.graphite900, borderBottom: `1px solid ${C.steel700}` }}
              className="px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span style={{ width: 32, height: 1, background: C.copper, display: 'inline-block' }} />
            <span style={{ color: C.copper, letterSpacing: '0.22em' }} className="text-xs uppercase font-medium">
              Avelion \u00b7 Build Execution v2.2.0
            </span>
          </div>
          <h1 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500, lineHeight: 1.1 }}
              className="text-3xl md:text-4xl">
            Phase progress tracker
          </h1>
          <p style={{ color: C.sand75 }} className="mt-2 text-sm max-w-2xl">
            16 phases to <span style={{ color: C.copper, fontFamily: fontMono }}>v2.1.0-launch-ready</span>, then a 7-day Report-Only window to <span style={{ color: C.copper, fontFamily: fontMono }}>v2.1.1-csp-enforcing</span>. Progress persists across sessions.
          </p>
          <p style={{ color: C.sand60 }} className="mt-2 text-xs">
            Phase data derived from <code style={{ background: C.graphite900, color: C.copper, padding: '1px 4px', borderRadius: 2, fontFamily: fontMono }}>avelion.config.json#phases v2.2.0</code>.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <ProgressHeader progress={progress} />

        <div>
          {PHASES.map(phase => (
            <PhaseRow
              key={phase.id}
              phase={phase}
              progress={progress}
              expanded={expanded[phase.id] || false}
              onToggleExpand={() => toggleExpand(phase.id)}
              togglePhase={togglePhase}
              setPhaseStatus={setPhaseStatus}
              toggleSubtask={toggleSubtask}
            />
          ))}
        </div>

        <BypassLog log={log} addEntry={addEntry} removeEntry={removeEntry} />

        <FooterControls onReset={handleReset} onExport={handleExport} progress={progress} log={log} />

        <footer style={{ color: C.sand60, borderTop: `1px solid ${C.steel700}` }} className="mt-8 pt-6 text-xs">
          Tracker state persists across browser sessions via window.storage. Bypass log is preserved on Reset (audit trail).
          Export JSON to take a snapshot for the Phase 11 session log.
        </footer>
      </div>
    </div>
  );
}
