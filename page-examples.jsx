// Examples page
function PageExamples() {
  const [active, setActive] = useState(EXAMPLES[0].id);
  const [open, setOpen] = useState({});
  const [toast, setToast] = useState('');

  const copy = (text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    setToast('Prompt copied');
  };

  return (
    <div className="container" data-screen-label="05 Examples">
      <PageHeader eyebrow="Examples" eyebrowTone="blue"
        title="Worked examples"
        lede="One end-to-end example for each surface — the situation, the prompt and the kind of output you can expect. Copy, tweak, run."/>

      {/* tabs */}
      <div className="grid-3" style={{gap:14, gridTemplateColumns:'repeat(4, 1fr)'}}>
        {EXAMPLES.map(ex => (
          <button key={ex.id}
            onClick={() => { setActive(ex.id); document.getElementById('ex-' + ex.id)?.scrollIntoView({behavior:'smooth', block:'start'}); }}
            className={"card ex-tab " + (active === ex.id ? 'is-active' : '')}
            style={{textAlign:'left', cursor:'pointer', padding:'18px 20px', display:'flex', flexDirection:'column', gap:10}}>
            <div style={{fontWeight:600, fontSize:16, letterSpacing:'-0.01em'}}>{ex.surfaceLabel}</div>
            <Tag kind={ex.surface === 'notebooklm' ? 'notebook' : ex.surface}>{ex.surfaceLabel}</Tag>
            <div className="text-muted" style={{fontSize:13, lineHeight:1.45, marginTop:4}}>{ex.title}</div>
          </button>
        ))}
      </div>

      <div className="divider"/>

      {EXAMPLES.map(ex => (
        <section key={ex.id} id={"ex-" + ex.id} style={{paddingTop:24, paddingBottom:24}}>
          <Tag kind={ex.surface === 'notebooklm' ? 'notebook' : ex.surface}>{ex.surfaceLabel}</Tag>
          <h2 className="mt-12">{ex.title}</h2>
          <p className="text-muted mt-8">{ex.sub}</p>

          <div className="mt-24">
            <div style={{fontWeight:600, fontSize:14, marginBottom:6}}>Prompt</div>
            <pre className="code">{ex.prompt}</pre>
            <div style={{display:'flex', alignItems:'center', gap:14}}>
              <button className="btn btn-sm" onClick={() => copy(ex.prompt)}>
                <Ico.Copy width="14" height="14"/> Copy prompt
              </button>
              <span className="text-muted" style={{fontSize:13}}>Tweak placeholders before you run it.</span>
            </div>
          </div>

          <div className="mt-24">
            <div style={{fontWeight:600, fontSize:14, marginBottom:6}}>Example output</div>
            <pre className="code">{ex.output}</pre>
          </div>

          <div className="accordion mt-16" data-open={open[ex.id] ? 'true' : 'false'}>
            <button className="accordion-head" onClick={() => setOpen({...open, [ex.id]: !open[ex.id]})}>
              What to watch for
              <Ico.Down width="16" height="16"/>
            </button>
            {open[ex.id] && (
              <div style={{padding:'0 20px 18px'}}>
                <ul style={{margin:0, paddingLeft:18, color:'var(--ink-soft)', fontSize:14, lineHeight:1.55, display:'flex', flexDirection:'column', gap:8}}>
                  {ex.watch.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="divider"/>
        </section>
      ))}

      <Toast message={toast} onDone={() => setToast('')}/>
      <Footer/>
    </div>
  );
}

window.PageExamples = PageExamples;
