// Use it safely page
function PageSafely() {
  const [open, setOpen] = useState({ 0: true });

  return (
    <div className="container" data-screen-label="06 Use it safely">
      <PageHeader eyebrow="Policy · NAB AI Acceptable Use" eyebrowTone="orange"
        title="Use Ruby safely"
        lede="Three rules. What's OK to put in, what isn't, and what to engage someone else on. Read this once, then come back when you're not sure."/>

      <div className="divider" style={{marginTop:0}}/>

      {/* OK to use */}
      <section className="mt-32">
        <h2>Data you can put in</h2>
        <p className="text-muted mt-8">OK to use across every Ruby surface.</p>
        <div className="card mt-16" style={{background:'var(--surface-2)', padding:0, overflow:'hidden'}}>
          {OK_TO_USE.map((row, i) => (
            <div key={row} style={{
              padding:'14px 22px',
              borderTop: i===0 ? 0 : '1px solid var(--line)',
              fontSize:14.5
            }}>{row}</div>
          ))}
        </div>

        <div className="alert mt-16">
          <Ico.Info width="20" height="20" style={{marginTop:1}}/>
          <div>
            <b>Use Ruby, not consumer AI</b>
            <div style={{marginTop:4, color:'#1B4FB0'}}>Keep NAB content out of personal ChatGPT, Claude.ai or other consumer AI tools — use Ruby for everything. It routes to the same vendors under NAB's enterprise contract.</div>
          </div>
        </div>
      </section>

      <div className="divider mt-48"/>

      {/* No-fly */}
      <section className="mt-32">
        <Eyebrow tone="orange">12 no-fly zones</Eyebrow>
        <h2 className="mt-12">What you can't put in</h2>
        <p className="text-muted mt-8">Twelve don'ts during the production pilot — regardless of which Ruby surface you use. Mirrors the AI Acceptable Use no-fly slide.</p>

        <div className="card mt-24" style={{padding:0, overflow:'hidden'}}>
          {NO_FLY.map((g, i) => {
            const isOpen = !!open[i];
            return (
              <div key={g.group} style={{borderTop: i===0?0:'1px solid var(--line)'}}>
                <button className="accordion-head" onClick={() => setOpen({...open, [i]: !isOpen})} style={{width:'100%'}}>
                  {g.group} — {g.items.length} don'ts
                  {isOpen ? <Ico.Up width="16" height="16"/> : <Ico.Down width="16" height="16"/>}
                </button>
                {isOpen && (
                  <div style={{padding:'0 22px 14px'}}>
                    {g.items.map((item, j) => (
                      <div key={j} style={{
                        padding:'12px 0',
                        borderTop: j===0 ? '1px solid var(--line)' : '1px solid var(--line)',
                        fontSize:14
                      }}>{item}</div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="divider mt-48"/>

      <section className="mt-32">
        <Eyebrow tone="blue">On watch</Eyebrow>
        <h2 className="mt-12">Building Ruby into a business process?</h2>
        <p className="text-muted mt-8" style={{maxWidth:'72ch'}}>
          If you're embedding Ruby into a business process or repeatable task — not just using it ad hoc — engage <b style={{color:'var(--ink)'}}>DCO</b> to complete <b style={{color:'var(--ink)'}}>Signavio</b> and a <b style={{color:'var(--ink)'}}>Change Initiative</b> before you start. This applies to every Ruby surface.
        </p>
        <div className="mt-16">
          <button className="btn">Contact DCO</button>
        </div>
      </section>

      <div className="divider mt-48"/>

      <section className="mt-32">
        <h2>Before you share Ruby output</h2>
        <p className="text-muted mt-8">Ruby outputs are starting points, not final drafts. Treat every response like a junior colleague's first attempt — useful, but your name's on the final.</p>
        <div className="grid-3 mt-24">
          {[
            { t:'Check the facts', d:'Sources, numbers, dates and names. Especially anything Ruby states with confidence.' },
            { t:'Check the tone', d:"Reads like a NAB colleague wrote it — not a chatbot. Plain, direct, no filler." },
            { t:"Check what's restricted", d:"Customer-facing? Regulated advice? Doesn't leave the bank without sign-off." },
          ].map(c => (
            <div key={c.t} className="card" style={{padding:'18px 20px'}}>
              <div style={{fontWeight:600, fontSize:15}}>{c.t}</div>
              <p className="text-muted mt-8" style={{fontSize:13.5, lineHeight:1.5}}>{c.d}</p>
            </div>
          ))}
        </div>

        <div className="alert mt-24">
          <Ico.Info width="20" height="20" style={{marginTop:1}}/>
          <div>
            <b>Annual attestation</b>
            <div style={{marginTop:4, color:'#1B4FB0'}}>All Ruby users complete the AI Acceptable Use attestation once a year. You'll be prompted in Workday — don't dismiss it.</div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}

window.PageSafely = PageSafely;
