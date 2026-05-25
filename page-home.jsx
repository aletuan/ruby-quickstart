// Home page — the landing
function PageHome({ onNav, copy }) {
  const iconFor = (kind) => {
    if (kind === 'send') return <Ico.Send/>;
    if (kind === 'doc') return <Ico.Doc/>;
    if (kind === 'edit') return <Ico.Edit/>;
    return <Ico.Sparkle/>;
  };

  return (
    <div className="container" data-screen-label="01 Home">
      {/* hero */}
      <section className="card card-lg hero" style={{marginTop:24}}>
        <Eyebrow>NAB approved</Eyebrow>
        <h1 style={{marginTop:14}}>Ruby — approved AI for colleagues</h1>
        <p className="hero-lede">
          One front door for the AI tools NAB has cleared for everyday work. Use it for drafting, researching, analysing, brainstorming and generating slides — not for customer-facing outputs, regulated advice, or anything you wouldn't share across the bank.
        </p>
        <div style={{display:'flex', alignItems:'center', gap:10, marginTop:22}}>
          <span className="lockchip"><Ico.Lock width="14" height="14"/> Policy access required</span>
          <a className="linkchip" onClick={() => onNav('safely')} href="#"><Ico.Info/> How to use Ruby</a>
        </div>
      </section>

      {/* tools */}
      <section style={{marginTop:36}}>
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16}}>
          <h2>Our tools</h2>
          <a className="linkchip" href="#" onClick={(e)=>{e.preventDefault(); onNav('capabilities');}}>View all tools <Ico.Caret width="14" height="14"/></a>
        </div>
        <div className="grid-3">
          {TOOLS.map(t => (
            <article key={t.id} className="tool-card">
              <div className={"swatch " + t.swatch}>
                <div className="swatch-ico">{iconFor(t.icon)}</div>
              </div>
              <div className="tool-card-body">
                <div className="tool-title">{t.name}</div>
                <span className="pill" style={{alignSelf:'flex-start'}}>{t.tagline}</span>
                <p className="tool-sub">{t.blurb}</p>
                <div className="tool-foot">
                  <button className="btn btn-sm">{t.cta}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* second row — Flow as research preview */}
      <section style={{marginTop:18}}>
        <article className="card" style={{padding:0, overflow:'hidden', display:'grid', gridTemplateColumns:'280px 1fr'}}>
          <div className={"swatch swatch-flow"} style={{padding:18, display:'flex', alignItems:'flex-end'}}>
            <div className="swatch-ico" style={{width:38,height:38,borderRadius:12,background:'#fff',display:'grid',placeItems:'center'}}>
              <Ico.Sparkle/>
            </div>
          </div>
          <div style={{padding:'22px 26px', display:'flex', flexDirection:'column', gap:10}}>
            <div style={{display:'flex', alignItems:'baseline', gap:10}}>
              <div className="tool-title" style={{fontSize:19, fontWeight:600}}>Ruby Flow</div>
              <span className="pill">macOS only · research preview</span>
            </div>
            <p className="tool-sub" style={{maxWidth:'66ch'}}>Delegate multi-step work to a local agent that reads, edits and organises files in folders you select. Useful for repeatable Monday-morning tasks.</p>
            <div style={{display:'flex', justifyContent:'flex-end'}}>
              <button className="btn btn-sm">Request access</button>
            </div>
          </div>
        </article>
      </section>

      {/* quick prompts */}
      <section style={{marginTop:48}}>
        <h2 className="mb-16">What would you like to try today?</h2>
        <div className="quick-grid">
          {QUICK_PROMPTS.map(q => (
            <button key={q} className="quick-btn" onClick={() => { copy(q); }}>{q}</button>
          ))}
        </div>
        <p className="text-muted mt-12" style={{fontSize:13}}>Tap to copy the starter — then paste into the tool that fits the task. Not sure which? <a onClick={()=>onNav('capabilities')} href="#" style={{color:'var(--blue-ink)', textDecoration:'underline'}}>See Capabilities →</a></p>
      </section>

      <Footer/>
    </div>
  );
}

window.PageHome = PageHome;
