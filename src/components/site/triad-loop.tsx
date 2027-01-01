/**
 * The Triad Loop — the site's organizing diagram.
 * RED attacks → BLUE observes → PURPLE hypothesizes & hunts →
 * gaps become engineering → retest feeds back to RED.
 */
export function TriadLoop({ compact = false }: { compact?: boolean }) {
  const h = compact ? 190 : 300;
  return (
    <svg viewBox="0 0 640 340" style={{ width: "100%", height: h }} role="img" aria-label="The triad loop diagram">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
        <marker id="arrow-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#a855f7" />
        </marker>
      </defs>

      {/* cycle arrows */}
      <path d="M 250 110 A 170 130 0 0 1 420 135" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />
      <path d="M 430 220 A 170 130 0 0 1 260 235" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />
      <path d="M 320 240 A 150 120 0 0 1 320 105" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow-p)" />

      {/* RED node */}
      <g>
        <circle cx="180" cy="100" r="58" fill="#1a0f10" stroke="#ef4444" strokeWidth="2.5" />
        <text x="180" y="92" textAnchor="middle" fill="#ef4444" fontWeight="800" fontSize="17">RED</text>
        <text x="180" y="112" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Attack &</text>
        <text x="180" y="125" textAnchor="middle" fill="#94a3b8" fontSize="10.5">emulate</text>
      </g>

      {/* BLUE node */}
      <g>
        <circle cx="460" cy="185" r="58" fill="#0e1524" stroke="#3b82f6" strokeWidth="2.5" />
        <text x="460" y="177" textAnchor="middle" fill="#3b82f6" fontWeight="800" fontSize="17">BLUE</text>
        <text x="460" y="197" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Detect &</text>
        <text x="460" y="210" textAnchor="middle" fill="#94a3b8" fontSize="10.5">respond</text>
      </g>

      {/* PURPLE node */}
      <g>
        <circle cx="240" cy="235" r="58" fill="#150e22" stroke="#a855f7" strokeWidth="2.5" />
        <text x="240" y="227" textAnchor="middle" fill="#a855f7" fontWeight="800" fontSize="17">PURPLE</text>
        <text x="240" y="247" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Hunt & close</text>
        <text x="240" y="260" textAnchor="middle" fill="#94a3b8" fontSize="10.5">the loop</text>
      </g>

      {/* center label */}
      <g>
        <text x="330" y="168" textAnchor="middle" fill="#e2e8f0" fontWeight="800" fontSize="14">THE LOOP</text>
        <text x="330" y="186" textAnchor="middle" fill="#64748b" fontSize="10">hypothesize → simulate → inspect → engineer → retest</text>
      </g>

      {/* edge captions */}
      <text x="352" y="102" textAnchor="middle" fill="#64748b" fontSize="10">evidence</text>
      <text x="352" y="248" textAnchor="middle" fill="#64748b" fontSize="10">fixes & detections</text>
      <text x="248" y="170" textAnchor="end" fill="#a855f7" fontSize="10">retest & score</text>
    </svg>
  );
}
