// Capabilities page
function PageCapabilities({ onNav }) {
  const iconFor = (kind) => {
    if (kind === 'send') return <Ico.Send width="16" height="16"/>;
    if (kind === 'doc') return <Ico.Doc width="16" height="16"/>;
    if (kind === 'edit') return <Ico.Edit width="16" height="16"/>;
    return <Ico.Help width="16" height="16"/>;
  };

  return (
    <div className="container" data-screen-label="03 Capabilities">
      <PageHeader eyebrow="Capabilities" eyebrowTone="blue"
        title="What you can do with Ruby"
        lede="Pick a capability to see what it's good for, where to do it, and a worked example you can copy."/>

      <div className="divider" style={{marginTop:0}}/>

      <section className="grid-2 mt-16">
        {CAPABILITIES.map(c => (
          <article key={c.name} className="card cap-card">
            <h3 style={{fontSize:17}}>{c.name}</h3>
            <div className="tags">
              {c.tags.map(([k, label]) => <Tag key={label} kind={k}>{label}</Tag>)}
            </div>
            <p className="desc">{c.desc}</p>
          </article>
        ))}
      </section>

      <div className="divider mt-48"/>

      <section className="mt-32">
        <h2>Which surface, when</h2>
        <p className="text-muted mt-8">A one-line rule of thumb for each Ruby surface.</p>

        <div className="card mt-24" style={{padding:0, overflow:'hidden'}}>
          {WHICH_SURFACE.map((s, i) => (
            <div key={s.name} style={{
              display:'grid', gridTemplateColumns:'56px 1fr', gap:16,
              padding:'18px 22px', alignItems:'center',
              borderTop: i===0?0:'1px solid var(--line)'
            }}>
              <span style={{
                width:44,height:44,borderRadius:12, background:'#DCE9FB',
                display:'grid', placeItems:'center', color:'var(--blue-ink)'
              }}>{iconFor(s.icon)}</span>
              <span>
                <div style={{fontWeight:600, fontSize:15}}>{s.name}</div>
                <div className="text-muted" style={{fontSize:13.5, marginTop:2}}>{s.desc}</div>
              </span>
            </div>
          ))}
          {/* Ruby Flow */}
          <div style={{
            display:'grid', gridTemplateColumns:'56px 1fr', gap:16,
            padding:'18px 22px', alignItems:'center', borderTop:'1px solid var(--line)'
          }}>
            <span style={{width:44,height:44,borderRadius:12, background:'#DCE9FB', display:'grid', placeItems:'center', color:'var(--blue-ink)'}}>
              <Ico.Help width="16" height="16"/>
            </span>
            <span>
              <div style={{fontWeight:600, fontSize:15}}>Ruby Flow</div>
              <div className="text-muted" style={{fontSize:13.5, marginTop:2}}>Use when the work has multiple steps you'd rather hand off — research, organising, scheduled pulls. macOS, research preview.</div>
            </span>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}

window.PageCapabilities = PageCapabilities;
