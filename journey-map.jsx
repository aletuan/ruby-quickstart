// Banker's journey through Ruby Quickstart v1
// One artboard. Five phases. Wow + challenge annotations called out on the steps that trigger them.

const J_ACCENT = '#E50914';
const J_WOW = '#1F6F2F';
const J_WARN = '#B14A0A';
const J_INK = '#0A0A0A';
const J_MUTED = '#6B6B66';
const J_LINE = '#E2E2DD';
const J_SURFACE = '#FFFFFF';
const J_BG = '#F5F5F2';

const PHASES = [
  {
    id: 'discover',
    label: 'Discover',
    intro: 'A banker hears about Ruby in a team channel, clicks the link, and lands inside.',
    steps: [
      {
        id: 'land',
        page: '01 Home',
        title: 'Lands on Home',
        body: 'Sees the three NAB-approved tools and a row of starter prompts they can click to copy.',
        notes: ['W1', 'C1'],
      },
      {
        id: 'scan-tools',
        page: '01 Home',
        title: 'Scans the three tools',
        body: 'Gemini, NotebookLM, Claude. Quickly forms a hunch about which one fits today\u2019s task.',
        notes: ['W6'],
      },
    ],
  },
  {
    id: 'orient',
    label: 'Orient',
    intro: 'Decides whether Ruby is for this task at all — and what they can safely put in.',
    steps: [
      {
        id: 'start',
        page: '02 Start',
        title: 'Reads "Before you start"',
        body: 'Three quick cards: what\u2019s enabled, what data goes in, what doesn\u2019t. 30 seconds.',
        notes: ['W5'],
      },
      {
        id: 'surface-pick',
        page: '03 Capabilities',
        title: 'Checks "Which surface, when"',
        body: 'A one-line rule of thumb per surface to break the tie when more than one fits.',
        notes: ['C1'],
      },
    ],
  },
  {
    id: 'compose',
    label: 'Compose',
    intro: 'Picks a persona, finds a starter prompt, adapts it to today\u2019s specific job.',
    steps: [
      {
        id: 'persona',
        page: '04 Prompts',
        title: 'Picks their persona',
        body: 'Frontline Banker, Risk, PM, etc. Filters the library to the prompts written for their role.',
        notes: ['W2'],
      },
      {
        id: 'browse',
        page: '04 Prompts',
        title: 'Browses or searches',
        body: 'Eight personas, ~17 prompts. Search by what they\u2019re trying to do (e.g. "control narrative").',
        notes: [],
      },
      {
        id: 'open-copy',
        page: '04 Prompts',
        title: 'Expands a prompt',
        body: 'Reads the full body, decides if it fits. Copies, or hits "Send to {surface}" to copy + open.',
        notes: ['W3', 'C2'],
      },
    ],
  },
  {
    id: 'run',
    label: 'Run & adapt',
    intro: 'Pastes into the chosen surface, fills the placeholders, runs, iterates on the output.',
    steps: [
      {
        id: 'paste',
        page: 'Surface',
        title: 'Pastes into surface',
        body: 'Lands in Gemini / NotebookLM / Claude with the prompt in the input. Replaces [paste idea] with their actual content.',
        notes: ['C3'],
      },
      {
        id: 'iterate',
        page: 'Surface',
        title: 'Reads output, iterates',
        body: 'Pushes back on the model — "shorter", "less hedged", "rewrite for a non-banker reader".',
        notes: ['C4'],
      },
      {
        id: 'examples',
        page: '05 Examples',
        title: 'Cross-checks against a worked example',
        body: 'Pops back to see how good output looks for similar work + the "what to watch for" caveats.',
        notes: ['W4'],
      },
    ],
  },
  {
    id: 'ship',
    label: 'Ship',
    intro: 'Final check, then the output goes into the actual work — a doc, a deck, an email.',
    steps: [
      {
        id: 'safety',
        page: '06 Use it safely',
        title: 'Cross-checks no-fly list',
        body: 'Pauses on outputs that touch customers, regulators or anything sensitive before sharing.',
        notes: ['W5', 'C5'],
      },
      {
        id: 'paste-out',
        page: 'External',
        title: 'Pastes into work',
        body: 'Output lands in a Word doc, PowerPoint deck, Outlook draft or Confluence page. Reviews once more.',
        notes: ['C4'],
      },
    ],
  },
];

const ANNOTATIONS = {
  W1: { kind: 'wow', title: 'Single front door', body: 'One URL replaces "which AI am I allowed to use?" — Ruby is the answer.' },
  W2: { kind: 'wow', title: 'Persona match', body: '"These prompts are literally for my job." A Risk officer instantly sees a Control Narrative prompt, not generic chatbot examples.' },
  W3: { kind: 'wow', title: 'Send-to-surface', body: 'One click copies the prompt and opens the right tool. Removes the "wait, which app do I open" tax.' },
  W4: { kind: 'wow', title: 'Worked examples with caveats', body: 'Side-by-side prompt + output + "what to watch for". Teaches by example without a training course.' },
  W5: { kind: 'wow', title: 'Plain-English no-fly', body: '12 don\'ts written like a colleague would say them. Easier to follow than a policy PDF.' },
  W6: { kind: 'wow', title: 'Quick-prompt grid on Home', body: 'Nine starter ideas right on the front page lower the cost of trying Ruby on a small task.' },

  C1: { kind: 'warn', title: 'Choice fatigue', body: 'Three surfaces is one too many for some tasks. "Brainstorm campaign" — Gemini or Claude? Mitigated by the "Which surface, when" card but won\'t fully disappear in v1.' },
  C2: { kind: 'warn', title: 'Placeholders get sent unfilled', body: 'Banker copies a prompt with [paste idea] still inside, hits run, and gets a confused answer. Needs an inline hint or a copy-blocker on unresolved placeholders.' },
  C3: { kind: 'warn', title: '"Send" is really "Copy + open"', body: 'Prompt doesn\'t auto-load into Gemini/NotebookLM/Claude in v1 — banker still has to paste. UX says "Send" but backend is clipboard. Expectation gap.' },
  C4: { kind: 'warn', title: 'Output trust drift', body: 'Ruby states things with confidence. After a few good responses, bankers stop fact-checking. The "Before you share" checklist exists but is easy to skip.' },
  C5: { kind: 'warn', title: 'Customer-data slip', body: 'A banker pastes a customer name or account number into a prompt mid-flow. Nothing in v1 stops them. Highest-priority training + future guardrail.' },
  C6: { kind: 'warn', title: 'First-visit overwhelm', body: 'Six nav items + tools + personas + policy is a lot to take in on day one. First-time users may bounce before reaching Prompts.' },
};

function PageBadge({ children }) {
  const isExternal = children === 'External' || children === 'Surface';
  return (
    <span style={{
      display:'inline-block',
      fontSize:10.5, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase',
      padding:'3px 8px', borderRadius:6,
      background: isExternal ? '#EAEAE3' : '#0A0A0A',
      color: isExternal ? J_MUTED : '#fff',
      whiteSpace:'nowrap',
    }}>{children}</span>
  );
}

function NoteChip({ id }) {
  const a = ANNOTATIONS[id];
  if (!a) return null;
  const color = a.kind === 'wow' ? J_WOW : J_WARN;
  const bg = a.kind === 'wow' ? '#E0F5DC' : '#FCE5D2';
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:4,
      padding:'2px 8px', borderRadius:999,
      background: bg, color: color,
      fontSize:11.5, fontWeight:600,
    }}>
      {a.kind === 'wow' ? '★' : '!'} {id}
    </span>
  );
}

function PhaseColumn({ phase, index }) {
  return (
    <div style={{
      display:'flex', flexDirection:'column', gap:12,
      minWidth:0,
    }}>
      <div style={{display:'flex', alignItems:'baseline', gap:10}}>
        <span style={{
          fontFamily:"'Geist Mono', monospace",
          fontSize:11, color: J_MUTED, fontWeight:500,
        }}>{String(index + 1).padStart(2,'0')}</span>
        <h3 style={{
          margin:0, fontSize:20, fontWeight:600, letterSpacing:'-0.02em', color: J_INK,
        }}>{phase.label}</h3>
      </div>
      <p style={{
        margin:0, fontSize:12.5, lineHeight:1.5, color: J_MUTED,
        maxWidth: '28ch',
      }}>{phase.intro}</p>

      <div style={{display:'flex', flexDirection:'column', gap:12, marginTop:6}}>
        {phase.steps.map((step, i) => (
          <article key={step.id} style={{
            background: J_SURFACE,
            border:`1px solid ${J_LINE}`,
            borderRadius:14,
            padding:'14px 16px',
            display:'flex', flexDirection:'column', gap:8,
            position:'relative',
          }}>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:8}}>
              <PageBadge>{step.page}</PageBadge>
              <span style={{
                fontFamily:"'Geist Mono', monospace",
                fontSize:10.5, color: J_MUTED, letterSpacing:'0.04em',
              }}>S{index + 1}.{i + 1}</span>
            </div>
            <div style={{fontSize:14, fontWeight:600, letterSpacing:'-0.01em', color: J_INK, lineHeight:1.3}}>
              {step.title}
            </div>
            <div style={{fontSize:12.5, color: J_MUTED, lineHeight:1.55}}>
              {step.body}
            </div>
            {step.notes.length > 0 && (
              <div style={{display:'flex', flexWrap:'wrap', gap:5, marginTop:4}}>
                {step.notes.map(n => <NoteChip key={n} id={n}/>)}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function Legend({ kind, title, items }) {
  const color = kind === 'wow' ? J_WOW : J_WARN;
  const bg = kind === 'wow' ? '#E0F5DC' : '#FCE5D2';
  return (
    <section>
      <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:12}}>
        <span style={{
          width:24, height:24, borderRadius:8,
          background: bg, color: color,
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          fontWeight:700, fontSize:13,
        }}>{kind === 'wow' ? '★' : '!'}</span>
        <h3 style={{margin:0, fontSize:16, fontWeight:600, letterSpacing:'-0.015em'}}>{title}</h3>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10}}>
        {items.map(([id, a]) => (
          <div key={id} style={{
            display:'grid', gridTemplateColumns:'auto 1fr', gap:10,
            padding:'12px 14px',
            background: J_SURFACE,
            border:`1px solid ${J_LINE}`,
            borderRadius:12,
          }}>
            <span style={{
              padding:'2px 7px', borderRadius:999,
              background: bg, color: color,
              fontSize:11, fontWeight:600,
              height:'fit-content',
              alignSelf:'start',
            }}>{id}</span>
            <div>
              <div style={{fontSize:13, fontWeight:600, color: J_INK, letterSpacing:'-0.005em'}}>{a.title}</div>
              <div style={{fontSize:12, color: J_MUTED, marginTop:3, lineHeight:1.5, textWrap:'pretty'}}>{a.body}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BankerJourney() {
  const wows = Object.entries(ANNOTATIONS).filter(([_, a]) => a.kind === 'wow');
  const warns = Object.entries(ANNOTATIONS).filter(([_, a]) => a.kind === 'warn');

  return (
    <div style={{
      width:'100%', height:'100%',
      background: J_BG,
      fontFamily:"'Geist', system-ui, sans-serif",
      color: J_INK,
      padding:'40px 48px 48px',
      overflow:'hidden',
      display:'flex', flexDirection:'column', gap:32,
    }}>
      {/* Header */}
      <header style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:32, flexWrap:'wrap'}}>
        <div style={{maxWidth:'70ch'}}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap:8,
            padding:'4px 10px', borderRadius:999,
            background:'#fff', border:`1px solid ${J_LINE}`,
            fontSize:11.5, fontWeight:600, color: J_MUTED, letterSpacing:'0.04em', textTransform:'uppercase',
            marginBottom:14,
            whiteSpace:'nowrap',
          }}>
            <span style={{width:6,height:6,borderRadius:99, background: J_ACCENT}}/>
            Sitemap · Ruby Quickstart v1
          </div>
          <h1 style={{margin:0, fontSize:42, fontWeight:600, letterSpacing:'-0.03em', lineHeight:1.05}}>
            A banker's journey through Ruby
          </h1>
          <p style={{margin:'14px 0 0', fontSize:15.5, lineHeight:1.5, color: J_MUTED, maxWidth:'72ch'}}>
            Five phases — Discover · Orient · Compose · Run &amp; adapt · Ship. Each step links back to the page where it happens, with the wow moments and challenge points called out on the steps that trigger them.
          </p>
        </div>
        <div style={{display:'flex', gap:10}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:6,
            padding:'6px 12px', borderRadius:999,
            background:'#E0F5DC', color: J_WOW,
            fontSize:12, fontWeight:600,
          }}>★ {wows.length} wow moments</span>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:6,
            padding:'6px 12px', borderRadius:999,
            background:'#FCE5D2', color: J_WARN,
            fontSize:12, fontWeight:600,
          }}>! {warns.length} challenges</span>
        </div>
      </header>

      {/* Phase swimlane */}
      <section style={{position:'relative'}}>
        <div style={{
          position:'absolute', left:0, right:0, top:46, height:1,
          background:`linear-gradient(90deg, transparent 0%, ${J_LINE} 8%, ${J_LINE} 92%, transparent 100%)`,
          zIndex:0,
        }}/>
        <div style={{
          display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:24,
          position:'relative', zIndex:1,
        }}>
          {PHASES.map((phase, i) => <PhaseColumn key={phase.id} phase={phase} index={i}/>)}
        </div>
      </section>

      {/* Legend */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:32, marginTop:8}}>
        <Legend kind="wow" title="Wow moments — where Ruby earns trust" items={wows}/>
        <Legend kind="warn" title="Challenges — where v1 will likely hurt" items={warns}/>
      </div>

      {/* Bottom note */}
      <footer style={{
        marginTop:'auto',
        paddingTop:18, borderTop:`1px solid ${J_LINE}`,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        fontSize:12, color: J_MUTED,
      }}>
        <span>Based on the six pages in <span className="mono">index.html</span> — Home, Start, Capabilities, Prompts, Examples, Use it safely.</span>
        <span>The Prompts page is where the journey converges. Optimise it first.</span>
      </footer>
    </div>
  );
}

window.BankerJourney = BankerJourney;
