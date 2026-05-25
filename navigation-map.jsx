// Navigation map — how a banker moves through Ruby Quickstart and out to the surfaces.
// One artboard, three lanes: Orient (top) · Work (middle) · External surfaces (right) · Guardrails (bottom).

function NavigationMap() {
  const P = {
    bg: '#F5F5F2',
    surface: '#ffffff',
    border: '#E2E2DD',
    borderStrong: '#D6D6D0',
    ink: '#0A0A0A',
    ink2: '#1F1F1F',
    muted: '#6B6B66',
    muted2: '#9A9A93',
    primary: '#0A0A0A',     // primary flow
    secondary: '#9A6B0A',   // alternative / branching
    tertiary: '#1B4FB0',    // outbound to surfaces
    danger: '#B14A0A',
    wow: '#F2C744',
    soft: '#F5F5F2',
    gemini: '#DCE9FB',
    notebook: '#E5DCFB',
    claude: '#FCE5D2',
    flow: '#FAE9B8',
  };

  const W = 200, H = 110;
  const VIEW_W = 1880;
  const VIEW_H = 980;

  const nodes = [
    // Entry
    { id: 'entry',    x:  30, y: 200, label: 'Entry points',     sub: 'Teams · Intranet · Email link', icon: '◌', lane: 'orient', muted: true },

    // Orient lane (top)
    { id: 'home',     x: 290, y: 130, label: 'Home',              sub: 'Hub + 9 quick prompts',          icon: '◉', lane: 'orient', primary: true },
    { id: 'start',    x: 550, y:  40, label: 'Start',             sub: 'Before you start',               icon: '◐', lane: 'orient' },
    { id: 'caps',     x: 810, y:  40, label: 'Capabilities',      sub: 'What you can do',                icon: '◑', lane: 'orient' },
    { id: 'safely',   x:1070, y:  40, label: 'Use it safely',     sub: '12 no-fly zones',                icon: '◒', lane: 'orient', warn: true },

    // Work lane (middle)
    { id: 'prompts',  x: 550, y: 380, label: 'Prompts',           sub: '8 personas · ~17 prompts',       icon: '◎', lane: 'work', primary: true, hero: true },
    { id: 'examples', x: 810, y: 380, label: 'Examples',          sub: 'Worked end-to-end',              icon: '◆', lane: 'work' },

    // External surfaces (right column)
    { id: 'gemini',   x:1080, y: 260, label: 'Gemini',            sub: 'Brainstorm · research',           icon: '✱', lane: 'surface', surface: 'gemini' },
    { id: 'notebook', x:1080, y: 400, label: 'NotebookLM',        sub: 'Synthesis · chat-with-docs',      icon: '✶', lane: 'surface', surface: 'notebook' },
    { id: 'claude',   x:1080, y: 540, label: 'Claude (Cowork)',   sub: 'PowerPoint · Word · Excel',       icon: '✦', lane: 'surface', surface: 'claude' },
    { id: 'flow',     x:1080, y: 680, label: 'Ruby Flow',         sub: 'macOS · research preview',        icon: '✧', lane: 'surface', surface: 'flow' },

    // Output
    { id: 'output',   x:1380, y: 400, label: 'Output back at NAB',sub: 'Word · PPT · Outlook · Confluence', icon: '↗', lane: 'output', primary: true },

    // Guardrails (bottom-right of safely is the gate)
    { id: 'check',    x:1380, y: 700, label: 'Final cross-check', sub: 'Before-you-share checklist',     icon: '✓', lane: 'safety' },

    // DCO referral (separate exit)
    { id: 'dco',      x: 290, y: 730, label: 'DCO + Signavio',     sub: 'For embedded processes',        icon: '⌘', lane: 'safety', muted: true },
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const edges = [
    // Entry → home
    { from: 'entry',    to: 'home',     kind: 'primary',   label: 'Land here' },

    // Orient flow
    { from: 'home',     to: 'start',    kind: 'secondary', label: 'First time?' },
    { from: 'start',    to: 'caps',     kind: 'secondary', label: 'See what Ruby does' },
    { from: 'home',     to: 'safely',   kind: 'tertiary',  label: 'Read policy', curve: 'up' },
    { from: 'caps',     to: 'safely',   kind: 'tertiary',  label: '' },

    // Compose path (the primary working journey)
    { from: 'home',     to: 'prompts',  kind: 'primary',   label: 'Find a prompt' },
    { from: 'caps',     to: 'prompts',  kind: 'secondary', label: 'Pick capability' },

    // From Prompts to each surface (the "Send to" actions)
    { from: 'prompts',  to: 'gemini',   kind: 'tertiary',  label: 'Send to Gemini' },
    { from: 'prompts',  to: 'notebook', kind: 'tertiary',  label: 'Send to NotebookLM' },
    { from: 'prompts',  to: 'claude',   kind: 'tertiary',  label: 'Send to Claude' },
    { from: 'prompts',  to: 'flow',     kind: 'tertiary',  label: 'Schedule in Flow' },

    // Reference loop — Examples
    { from: 'prompts',  to: 'examples', kind: 'secondary', label: 'See worked example' },
    { from: 'examples', to: 'gemini',   kind: 'secondary', label: '' },
    { from: 'examples', to: 'notebook', kind: 'secondary', label: '' },
    { from: 'examples', to: 'claude',   kind: 'secondary', label: '' },

    // Surfaces → output
    { from: 'gemini',   to: 'output',   kind: 'primary',   label: '' },
    { from: 'notebook', to: 'output',   kind: 'primary',   label: '' },
    { from: 'claude',   to: 'output',   kind: 'primary',   label: '' },
    { from: 'flow',     to: 'output',   kind: 'primary',   label: '' },

    // Mandatory guardrail before shipping
    { from: 'output',   to: 'check',    kind: 'tertiary',  label: 'Always' },
    { from: 'safely',   to: 'check',    kind: 'tertiary',  label: 'Rules apply', curve: 'down' },

    // DCO branch
    { from: 'safely',   to: 'dco',      kind: 'tertiary',  label: 'Embedding it?', curve: 'down' },
  ];

  const kindColor = {
    primary: P.primary,
    secondary: P.secondary,
    tertiary: P.tertiary,
  };

  // Wow + caution callouts pinned to specific nodes
  const callouts = [
    {
      nodeId: 'prompts', dx: -270, dy: -30, kind: 'wow',
      title: '★ Persona match',
      desc: '"These prompts are literally for my role." A Risk officer sees Control Narrative, not generic chatbot examples.',
    },
    {
      nodeId: 'prompts', dx: -270, dy: 70, kind: 'warn',
      title: '! Customer-data slip',
      desc: 'No guardrail stops a banker pasting a customer name into the prompt body in v1. Train + future filter.',
    },
    {
      nodeId: 'examples', dx: 0, dy: 180, kind: 'wow',
      title: '★ Worked examples teach trust',
      desc: 'Prompt + output + "what to watch for" — teaches by example without a training course.',
    },
    {
      nodeId: 'gemini', dx: 280, dy: -90, kind: 'warn',
      title: '! "Send to" is really "Copy + Open"',
      desc: 'In v1 the prompt is copied to clipboard, banker still pastes manually. UX writes a cheque the backend doesn\'t cash.',
    },
    {
      nodeId: 'safely', dx: 280, dy: -10, kind: 'wow',
      title: '★ Plain-English no-fly',
      desc: '12 don\'ts a colleague would say aloud — easier to follow than a policy PDF.',
    },
    {
      nodeId: 'check', dx: 280, dy: -30, kind: 'warn',
      title: '! Trust drift on the cross-check',
      desc: 'After a few good outputs bankers will skip the "before you share" checklist. Make it lightweight or it gets ignored.',
    },
  ];

  // Edge path builder — same approach as Speaking's FlowDiagram
  function edgePath(from, to, curve) {
    const a = byId[from], b = byId[to];
    if (!a || !b) return null;

    const ax = a.x, ay = a.y, aw = W, ah = H;
    const bx = b.x, by = b.y, bw = W, bh = H;
    const acx = ax + aw / 2, acy = ay + ah / 2;
    const bcx = bx + bw / 2, bcy = by + bh / 2;
    const dx = bcx - acx;
    const dy = bcy - acy;
    let p1, p2;
    if (Math.abs(dx) >= Math.abs(dy)) {
      p1 = { x: dx >= 0 ? ax + aw : ax, y: acy };
      p2 = { x: dx >= 0 ? bx : bx + bw, y: bcy };
    } else {
      p1 = { x: acx, y: dy >= 0 ? ay + ah : ay };
      p2 = { x: bcx, y: dy >= 0 ? by : by + bh };
    }
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    let c1, c2;
    if (Math.abs(p2.x - p1.x) >= Math.abs(p2.y - p1.y)) {
      c1 = { x: mx, y: p1.y };
      c2 = { x: mx, y: p2.y };
    } else {
      c1 = { x: p1.x, y: my };
      c2 = { x: p2.x, y: my };
    }
    if (curve === 'down') {
      c1 = { x: p1.x, y: p1.y + 160 };
      c2 = { x: p2.x, y: p2.y + 160 };
    } else if (curve === 'up') {
      c1 = { x: p1.x, y: p1.y - 160 };
      c2 = { x: p2.x, y: p2.y - 160 };
    }
    return {
      d: `M ${p1.x} ${p1.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`,
      mid: {
        x: 0.125 * p1.x + 0.375 * c1.x + 0.375 * c2.x + 0.125 * p2.x,
        y: 0.125 * p1.y + 0.375 * c1.y + 0.375 * c2.y + 0.125 * p2.y,
      },
    };
  }

  return (
    <div data-screen-label="Navigation map" style={{
      width:'100%', height:'100%',
      background: P.bg,
      padding:'32px 36px',
      fontFamily:"'Geist', system-ui, sans-serif",
      color: P.ink,
      overflow:'hidden',
      display:'flex', flexDirection:'column', gap:14,
    }}>
      {/* Header */}
      <div>
        <span style={{ fontSize:11.5, color: P.muted, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase' }}>
          Navigation map
        </span>
        <h2 style={{ margin:'6px 0 4px', fontSize:24, fontWeight:600, letterSpacing:'-0.02em' }}>
          How bankers move through Ruby and out to the surfaces
        </h2>
        <p style={{ margin:0, fontSize:13.5, color: P.muted, maxWidth:920, lineHeight:1.5 }}>
          Four lanes. Orient (top) — what Ruby is + the safety rules. Compose (middle-left) — Prompts is the hub bankers return to daily. Surfaces (right column) — Gemini, NotebookLM, Claude and Ruby Flow are where actual work happens. Guardrails (bottom-right) — the last gate before output ships.
        </p>
      </div>

      {/* Legend */}
      <div style={{
        display:'flex', alignItems:'center', gap:18, padding:'10px 14px',
        background: P.surface, border:`1px solid ${P.border}`, borderRadius:12,
        fontSize:12, color: P.ink2,
      }}>
        <NavLegendItem color={P.primary}   label="Primary flow"   sub="Daily working path"/>
        <NavLegendItem color={P.secondary} label="Alternative"    sub="Orient / cross-checks"/>
        <NavLegendItem color={P.tertiary}  label="Outbound"       sub="To surfaces &amp; gates"/>
        <span style={{ marginLeft:'auto', display:'inline-flex', alignItems:'center', gap:14, color: P.muted, fontSize:12 }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
            <span style={{
              fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
              color:'#7A5800', background:P.wow, padding:'2px 7px', borderRadius:4,
            }}>★ Wow</span>
            Where Ruby earns trust
          </span>
          <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
            <span style={{
              fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
              color:'#B14A0A', background:'#FCE5D2', padding:'2px 7px', borderRadius:4,
            }}>! Risk</span>
            Where v1 will likely hurt
          </span>
        </span>
      </div>

      {/* Diagram canvas */}
      <div style={{
        position:'relative',
        background: P.surface,
        border:`1px solid ${P.border}`,
        borderRadius:16,
        overflow:'hidden',
        height: VIEW_H,
      }}>
        <NavLane top={20}  left={20}   width={1240} height={290} color="#FAFAF7" label="Orient · learn what Ruby is + the rules" muted={P.muted2}/>
        <NavLane top={330} left={520}  width={460}  height={310} color="#FFF7EC" label="Compose · the daily Prompts loop" muted={P.muted2}/>
        <NavLane top={220} left={1050} width={250}  height={580} color="#F4F6FB" label="Surfaces · where work happens" muted={P.muted2}/>
        <NavLane top={660} left={20}   width={1840} height={230} color="#F5F2EE" label="Guardrails · before output ships" muted={P.muted2}/>

        <svg
          width="100%" height={VIEW_H} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          style={{ position:'absolute', inset:0, pointerEvents:'none' }}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {Object.entries(kindColor).map(([k, c]) => (
              <marker
                key={k}
                id={`nav-arrow-${k}`}
                viewBox="0 0 10 10"
                refX="9" refY="5"
                markerWidth="6" markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill={c}/>
              </marker>
            ))}
          </defs>
          {edges.map((e, i) => {
            const path = edgePath(e.from, e.to, e.curve);
            if (!path) return null;
            const color = kindColor[e.kind];
            const dashed = e.kind !== 'primary';
            return (
              <g key={i}>
                <path
                  d={path.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={e.kind === 'primary' ? 2 : 1.6}
                  strokeDasharray={dashed ? '5 4' : 'none'}
                  markerEnd={`url(#nav-arrow-${e.kind})`}
                  opacity={e.kind === 'tertiary' ? 0.75 : 0.95}
                />
                {e.label && (
                  <g>
                    <rect
                      x={path.mid.x - (e.label.length * 3.4 + 8)}
                      y={path.mid.y - 9}
                      width={e.label.length * 6.8 + 16}
                      height={18}
                      rx={9}
                      fill={P.surface}
                      stroke={color}
                      strokeOpacity={0.3}
                      strokeWidth="0.8"
                    />
                    <text
                      x={path.mid.x}
                      y={path.mid.y + 3.5}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="500"
                      fill={color}
                      fontFamily="Geist, system-ui, sans-serif"
                    >{e.label}</text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((n) => {
          const wowAttached = callouts.find((c) => c.nodeId === n.id && c.kind === 'wow');
          const warnAttached = callouts.find((c) => c.nodeId === n.id && c.kind === 'warn');
          const borderColor =
            wowAttached ? P.wow :
            warnAttached ? P.danger :
            n.primary ? P.ink : P.border;

          const surfaceBg = n.surface ? P[n.surface] : (n.muted ? P.soft : P.surface);
          const surfaceBorder = n.surface ? P[n.surface] : borderColor;

          return (
            <div key={n.id} style={{
              position:'absolute',
              left: n.x,
              top:  n.y,
              width: W,
              height: H,
              background: surfaceBg,
              border: `1.5px solid ${surfaceBorder}`,
              borderRadius: 12,
              padding: 12,
              display:'flex', flexDirection:'column', gap:6,
              boxShadow: wowAttached
                ? `0 0 0 4px ${P.wow}40, 0 8px 22px -8px rgba(242,199,68,0.4)`
                : warnAttached
                  ? `0 0 0 4px ${P.danger}25, 0 8px 22px -8px rgba(177,74,10,0.3)`
                  : n.primary ? '0 6px 18px -8px rgba(10,10,10,0.18)' : '0 1px 2px rgba(10,10,10,0.04)',
              opacity: n.muted ? 0.85 : 1,
            }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{
                  width:24, height:24, borderRadius:6,
                  background: n.primary ? P.ink : '#fff',
                  border: n.surface ? `1px solid ${P.borderStrong}` : 'none',
                  color: n.primary ? '#fff' : P.ink2,
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                  fontSize:13,
                }}>{n.icon}</span>
                {n.hero ? (
                  <span style={{
                    fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
                    color:'#7A5800', background:P.wow, padding:'2px 7px', borderRadius:4,
                  }}>★ Hero</span>
                ) : n.warn ? (
                  <span style={{
                    fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
                    color:'#B14A0A', background:'#FCE5D2', padding:'2px 7px', borderRadius:4,
                  }}>Policy</span>
                ) : n.surface ? (
                  <span style={{
                    fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
                    color: P.ink2,
                  }}>External</span>
                ) : n.primary ? (
                  <span style={{
                    fontSize:9, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
                    color: P.muted,
                  }}>Core</span>
                ) : null}
              </div>
              <div style={{ fontSize:14, fontWeight:600, letterSpacing:'-0.01em', color: P.ink, lineHeight:1.25 }}>{n.label}</div>
              <div style={{ fontSize:11.5, color: P.muted, marginTop:'auto', lineHeight:1.35 }}>{n.sub}</div>
            </div>
          );
        })}

        {/* Callouts */}
        {callouts.map((c, i) => {
          const n = byId[c.nodeId];
          if (!n) return null;
          const bg = c.kind === 'wow' ? '#FFF8E1' : '#FFF1E5';
          const border = c.kind === 'wow' ? P.wow : P.danger;
          const titleColor = c.kind === 'wow' ? '#7A5800' : '#7B3208';
          const leftAbs = n.x + (c.dx >= 0 ? W : 0) + c.dx;
          return (
            <div key={i} style={{
              position:'absolute',
              left: leftAbs,
              top:  n.y + c.dy + H/2 - 30,
              width: 240,
              background: bg,
              border: `1.5px solid ${border}`,
              borderRadius: 12,
              padding: '10px 12px',
              boxShadow: '0 8px 24px -8px rgba(0,0,0,0.12)',
            }}>
              <div style={{ fontSize:12, fontWeight:700, color: titleColor, letterSpacing:'-0.005em', marginBottom:4 }}>
                {c.title}
              </div>
              <div style={{ fontSize:11.5, color: P.ink2, lineHeight:1.45 }}>
                {c.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom — three banker journeys */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:12 }}>
        <NavJourney
          color={P.primary} title="First-time banker"
          steps={['Home', '→ Start', '→ Capabilities', '→ Use it safely', '→ Prompts', '→ Send to surface', '→ Output']}
        />
        <NavJourney
          color={P.primary} title="Returning daily user"
          steps={['Home', '→ Prompts (persona)', '→ Send to surface', '→ Output', '→ Cross-check']}
        />
        <NavJourney
          color={P.secondary} title="Power user / contributor"
          steps={['Prompts (search)', '→ Surface', '→ Iterate', '→ Examples reference', '→ Contribute prompt']}
        />
      </div>
    </div>
  );
}

function NavLane({ top, left = 20, width = 1840, height, color, label, muted }) {
  return (
    <div style={{
      position:'absolute',
      top, left, height, width,
      background: color,
      borderRadius: 12,
      pointerEvents:'none',
    }}>
      <span style={{
        position:'absolute', top:10, left:14,
        fontSize:10.5, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase',
        color: muted,
      }}>{label}</span>
    </div>
  );
}

function NavLegendItem({ color, label, sub }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:8 }}>
      <span style={{ display:'inline-flex', flexDirection:'column', gap:2 }}>
        <span style={{ width:28, height:0, borderTop:`2px solid ${color}` }}/>
        <span style={{ width:28, height:0, borderTop:`1.6px dashed ${color}`, opacity:0.7 }}/>
      </span>
      <span style={{ display:'flex', flexDirection:'column' }}>
        <span style={{ fontSize:12, fontWeight:600, color:'#0A0A0A' }}>{label}</span>
        <span style={{ fontSize:10.5, color:'#6B6B66' }}>{sub}</span>
      </span>
    </span>
  );
}

function NavJourney({ color, title, steps }) {
  return (
    <div style={{ background:'#fff', border:'1px solid #E2E2DD', borderRadius:12, padding:14 }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
        <span style={{ width:8, height:8, borderRadius:999, background:color }}/>
        <span style={{ fontSize:11.5, color:'#6B6B66', fontWeight:600, letterSpacing:'0.04em', textTransform:'uppercase' }}>
          {title}
        </span>
      </div>
      <div style={{ fontSize:13, color:'#1F1F1F', lineHeight:1.6 }}>
        {steps.join(' ')}
      </div>
    </div>
  );
}

window.NavigationMap = NavigationMap;
