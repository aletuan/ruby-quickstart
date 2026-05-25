// Prompts page — the heart of v1.
// Interactive: search, surface filter, persona filter, prompt expand + copy + send

function surfaceLabel(s) {
  if (s === 'gemini') return 'Gemini';
  if (s === 'notebooklm') return 'NotebookLM';
  if (s === 'claude') return 'Claude';
  if (s === 'flow') return 'Ruby Flow';
  return s;
}
function surfaceKind(s) {
  if (s === 'notebooklm') return 'notebook';
  return s;
}

function PromptRow({ p, onCopy, onSend }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{borderTop:'1px solid var(--line)'}}>
      <button onClick={() => setOpen(!open)} style={{
        width:'100%', textAlign:'left', border:0, background:'transparent',
        display:'grid', gridTemplateColumns:'24px 1fr auto', gap:14,
        padding:'14px 18px', alignItems:'center', cursor:'pointer'
      }}>
        <span style={{color:'var(--muted)', display:'grid', placeItems:'center'}}>
          <Ico.Edit width="16" height="16"/>
        </span>
        <span>
          <div style={{fontSize:14.5, fontWeight:500}}>{p.title}</div>
          {!open && <div style={{fontSize:13, color:'var(--muted)', marginTop:2, lineHeight:1.45, maxWidth:'82ch'}}>
            {p.body.split('\n')[0]}
          </div>}
        </span>
        <span style={{display:'flex', alignItems:'center', gap:10}}>
          <Tag kind={surfaceKind(p.surface)}>{surfaceLabel(p.surface)}</Tag>
          {open ? <Ico.Up width="14" height="14" style={{color:'var(--muted)'}}/> : <Ico.Down width="14" height="14" style={{color:'var(--muted)'}}/>}
        </span>
      </button>
      {open && (
        <div style={{padding:'4px 18px 18px 56px'}}>
          <pre className="code" style={{marginTop:6}}>{p.body}</pre>
          <div style={{display:'flex', gap:10, alignItems:'center'}}>
            <button className="btn btn-sm" onClick={() => onCopy(p.body)}><Ico.Copy width="14" height="14"/> Copy prompt</button>
            <button className="btn btn-sm btn-primary" onClick={() => onSend(p)}>
              <Ico.ExternalArrow width="14" height="14"/> Send to {surfaceLabel(p.surface)}
            </button>
            <span className="text-muted" style={{fontSize:13}}>Tweak placeholders before you run it.</span>
          </div>
        </div>
      )}
    </div>
  );
}

function PageNAvPrompts({ onNav }) {} // no-op placeholder to avoid global collision

function PagePrompts({ copy }) {
  const [query, setQuery] = useState('');
  const [surface, setSurface] = useState('all');
  const [activePersona, setActivePersona] = useState(null);
  const [openGroups, setOpenGroups] = useState(() => {
    const o = {};
    PERSONAS.forEach(p => { o[p.id] = true; });
    return o;
  });
  const [toast, setToast] = useState('');

  const onCopy = (text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    setToast('Prompt copied');
  };
  const onSend = (p) => {
    if (navigator.clipboard) navigator.clipboard.writeText(p.body);
    setToast('Prompt copied — opening ' + surfaceLabel(p.surface) + '…');
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROMPTS.filter(p => {
      if (surface !== 'all' && p.surface !== surface) return false;
      if (activePersona && p.persona !== activePersona) return false;
      if (!q) return true;
      return (p.title + ' ' + p.body).toLowerCase().includes(q);
    });
  }, [query, surface, activePersona]);

  // Count prompts per persona under current filter
  const promptsPerPersona = useMemo(() => {
    const m = {};
    PERSONAS.forEach(p => m[p.id] = 0);
    PROMPTS.forEach(p => {
      if (surface !== 'all' && p.surface !== surface) return;
      const q = query.trim().toLowerCase();
      if (q && !(p.title + ' ' + p.body).toLowerCase().includes(q)) return;
      m[p.persona] = (m[p.persona] || 0) + 1;
    });
    return m;
  }, [query, surface]);

  const matchingPersonas = PERSONAS.filter(p => promptsPerPersona[p.id] > 0);

  return (
    <div className="container container-wide" data-screen-label="04 Prompts">
      <PageHeader eyebrow="Prompts" eyebrowTone="green"
        title="Persona prompts"
        lede="Pick the persona that best matches your role. Each opens a short list of starter prompts written for the work you do every day."/>

      {/* search + surface filter */}
      <div style={{display:'flex', justifyContent:'center'}}>
        <div className="search">
          <Ico.Search/>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search prompts (e.g. summary, control narrative, complaint)"/>
          {query && <button className="btn-ghost" style={{border:0, background:'transparent', cursor:'pointer', color:'var(--muted)', padding:0}} onClick={() => setQuery('')}>Clear</button>}
        </div>
      </div>

      <div style={{display:'flex', justifyContent:'center', marginTop:18}}>
        <div className="segmented">
          {[
            ['all','All surfaces'],
            ['gemini','Gemini'],
            ['notebooklm','NotebookLM'],
            ['claude','Claude'],
            ['flow','Ruby Flow'],
          ].map(([id, label]) => (
            <button key={id}
              className={surface === id ? 'is-active' : ''}
              onClick={() => setSurface(id)}>
              {surface === id && id === 'all' && <Ico.Check width="13" height="13" style={{verticalAlign:'-2px', marginRight:6}}/>}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="divider"/>

      {/* personas */}
      <section>
        <h2>Personas</h2>
        <p className="text-muted mt-8">{matchingPersonas.length} of {PERSONAS.length} personas have matching prompts.{activePersona && <> · <a href="#" onClick={e=>{e.preventDefault(); setActivePersona(null);}} style={{color:'var(--blue-ink)', textDecoration:'underline'}}>Show all personas</a></>}</p>
        <div className="grid-2 mt-24" style={{gridTemplateColumns:'repeat(3, 1fr)'}}>
          {PERSONAS.map(p => {
            const count = promptsPerPersona[p.id];
            const dimmed = count === 0;
            return (
              <article key={p.id}
                className={"card persona-card " + (activePersona === p.id ? 'is-active' : '')}
                style={{opacity: dimmed ? .45 : 1, padding:'18px 20px', display:'flex', flexDirection:'column', gap:8}}
                onClick={() => {
                  if (dimmed) return;
                  setActivePersona(activePersona === p.id ? null : p.id);
                  setTimeout(()=>document.getElementById('library')?.scrollIntoView({behavior:'smooth', block:'start'}), 60);
                }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:10}}>
                  <h3 style={{fontSize:16}}>{p.name}</h3>
                  <span className="pill" style={{fontSize:11.5}}>{`${count} prompt${count===1?'':'s'}`}</span>
                </div>
                <p className="text-muted" style={{fontSize:13.5, lineHeight:1.45}}>{p.blurb}</p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="divider"/>

      {/* prompt library */}
      <section id="library">
        <h2>Prompt library</h2>
        <p className="text-muted mt-8">{`Copy any prompt, tweak it to your case, run it in the surface it's tagged for. ${filtered.length} match${filtered.length === 1 ? '' : 'es'} your filters.`}</p>

        {PERSONAS.map(persona => {
          const items = filtered.filter(p => p.persona === persona.id);
          if (items.length === 0) return null;
          const isOpen = !!openGroups[persona.id];
          return (
            <div key={persona.id} className="accordion mt-16">
              <button className="accordion-head"
                onClick={() => setOpenGroups({...openGroups, [persona.id]: !isOpen})}>
                <span>{persona.name} <span className="text-muted" style={{fontWeight:400}}>{`— ${items.length} prompt${items.length===1?'':'s'}`}</span></span>
                {isOpen ? <Ico.Up width="16" height="16"/> : <Ico.Down width="16" height="16"/>}
              </button>
              {isOpen && (
                <div>
                  {items.map(p => <PromptRow key={p.title} p={p} onCopy={onCopy} onSend={onSend}/>)}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="card mt-16" style={{padding:'40px 24px', textAlign:'center', color:'var(--muted)'}}>
            No prompts match those filters. Try clearing the search or switching to "All surfaces."
          </div>
        )}
      </section>

      <div className="divider mt-48"/>

      {/* contribute */}
      <section className="mt-32">
        <div className="card" style={{padding:'24px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:24, flexWrap:'wrap'}}>
          <div style={{maxWidth:'56ch'}}>
            <h3 style={{fontSize:17}}>Got a prompt that works?</h3>
            <p className="text-muted mt-8" style={{fontSize:14, lineHeight:1.5}}>Send it to the Ruby team and we'll add it to the library — with your name on it. We'll check it against the no-fly list before it goes live.</p>
          </div>
          <button className="btn">Contribute a prompt</button>
        </div>
      </section>

      <Toast message={toast} onDone={() => setToast('')}/>
      <Footer/>
    </div>
  );
}

window.PagePrompts = PagePrompts;
