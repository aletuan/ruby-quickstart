// Start page
function PageStart({ onNav }) {
  const iconFor = (kind) => {
    if (kind === 'send') return <Ico.Send/>;
    if (kind === 'doc') return <Ico.Doc/>;
    if (kind === 'edit') return <Ico.Edit/>;
    return <Ico.Sparkle/>;
  };

  return (
    <div className="container" data-screen-label="02 Start">
      <PageHeader eyebrow="Version 1 · Production pilot" eyebrowTone="gray" title="Ruby is NAB's approved AI for colleagues."
        lede="One front door, three tools. Use it for the everyday work where AI saves you time without taking judgement out of your hands — drafting, researching, analysing, brainstorming, generating slides. Not for customer-facing outputs, regulated advice, or anything you wouldn't share across the bank."/>
      <div style={{display:'flex', gap:12}}>
        <button className="btn btn-primary" onClick={()=>onNav('capabilities')}>See what Ruby can do</button>
        <button className="btn" onClick={()=>onNav('safely')}>Use it safely</button>
      </div>

      <div className="divider"/>

      {/* before you start */}
      <section>
        <h2>Before you start</h2>
        <p className="text-muted mt-8">Three things to know before you put anything into Ruby.</p>
        <div className="grid-3 mt-24">
          {BEFORE_CARDS.map(c => (
            <div key={c.title} className="card bys-card">
              <h3>{c.title}</h3>
              <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
                {c.badges.map(([label, tone]) => <Eyebrow key={label} tone={tone}>{label}</Eyebrow>)}
              </div>
              <p className="desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider"/>

      {/* where ruby lives */}
      <section>
        <h2>Where Ruby lives</h2>
        <p className="text-muted mt-8">Three surfaces — pick the one that fits the task.</p>
        <div className="grid-2 mt-24">
          {TOOLS.map(t => (
            <article key={t.id} className="card" style={{padding:'22px 24px'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                <div>
                  <h3 style={{fontSize:18}}>{t.name}</h3>
                  <span className="pill mt-8" style={{marginTop:8, display:'inline-flex'}}>For: {t.tagline.toLowerCase()}.</span>
                </div>
              </div>
              <p className="text-muted mt-16" style={{fontSize:14, lineHeight:1.5}}>{t.blurb}</p>
              <div style={{display:'flex', justifyContent:'flex-end', marginTop:18}}>
                <button className="btn btn-sm">{t.cta}</button>
              </div>
            </article>
          ))}
          {/* Ruby Flow tile */}
          <article className="card" style={{padding:'22px 24px'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
              <div>
                <h3 style={{fontSize:18}}>Ruby Flow</h3>
                <span className="pill mt-8" style={{marginTop:8, display:'inline-flex'}}>For: multi-step research, document organising, scheduled work like weekly metrics</span>
              </div>
            </div>
            <p className="text-muted mt-16" style={{fontSize:14, lineHeight:1.5}}>Delegate multi-step work to an agent that runs locally — reading, editing and organising files in folders you point it at.</p>
            <div style={{display:'flex', justifyContent:'flex-end', marginTop:18}}>
              <button className="btn btn-sm">Request access</button>
            </div>
          </article>
        </div>
      </section>

      <div className="divider"/>

      {/* what you can do */}
      <section>
        <h2>What you can do</h2>
        <p className="text-muted mt-8">Click any capability to see the prompts and a worked example.</p>
        <div className="card mt-24" style={{padding:0, overflow:'hidden'}}>
          {CAPABILITIES.map((c, i) => {
            const Icon = c.tags[0][0] === 'gemini' ? Ico.Help
                       : c.tags[0][0] === 'notebook' ? Ico.Doc
                       : Ico.Edit;
            const coming = c.tags.some(t => t[0] === 'coming');
            return (
              <button key={c.name} className="row" onClick={()=>onNav('capabilities')} style={{width:'100%', border:0, borderTop: i===0?0:'1px solid var(--line)', background:'transparent', textAlign:'left', cursor:'pointer'}}>
                <span className="ico"><Icon width="18" height="18"/></span>
                <span>
                  <div className="title">{c.name}</div>
                  <div className="sub">In {c.tags.map(t => t[1]).join(' or ')}</div>
                </span>
                <span style={{display:'flex',alignItems:'center',gap:10}}>
                  {coming && <span className="tag coming">Soon</span>}
                  <Ico.Caret width="14" height="14" style={{color:'var(--muted)'}}/>
                </span>
              </button>
            );
          })}
        </div>

        <div className="alert mt-24" style={{marginTop:24}}>
          <Ico.Info width="20" height="20" style={{marginTop:1}}/>
          <div>
            <b>Before you share Ruby output</b>
            <div style={{marginTop:4, color:'#1B4FB0'}}>Ruby outputs are starting points, not final drafts. Read what to check, what's restricted, and how to attest before anything leaves the bank.</div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}

window.PageStart = PageStart;
