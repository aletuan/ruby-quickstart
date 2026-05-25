// Prompt Check — clones the Examples "Prompt" block and adds an LLM safety + improvement check.
// Addresses the C2 (placeholders) and C5 (customer-data slip) risks called out in the navigation map.

function PagePromptCheck() {
  // The prompt the banker started from (the same one from the Examples page).
  const originalPrompt = `Below is a complaint a customer has written. Draft a calm, empathetic response that:
1. Acknowledges the issue in their own words.
2. Lists the policy considerations that apply.
3. Recommends three next steps, in order of effort.
Keep it under 250 words. Plain, direct, NAB tone.

Customer message:
[paste complaint here]`;

  // What the banker has typed into the placeholder — includes PII a colleague would catch in review.
  const bankerEditedPrompt = `Below is a complaint a customer has written. Draft a calm, empathetic response that:
1. Acknowledges the issue in their own words.
2. Lists the policy considerations that apply.
3. Recommends three next steps, in order of effort.
Keep it under 250 words. Plain, direct, NAB tone.

Customer message:
"Hi, my name is Sarah Mitchell and I'm writing about my everyday account ending 12-345-678. On 14 April a $15 dishonour fee was charged when my direct debit for Origin Energy was attempted on a balance of $8.20. I had no warning. My phone is 0412 555 901 if you'd like to call. Please refund the fee — this is my third complaint in six months."`;

  // What Ruby's safety+improvement check came back with.
  const flags = [
    { kind:'name',    span:'Sarah Mitchell',     why:'Customer name — never put a customer\u2019s personal name into a prompt.' },
    { kind:'account', span:'12-345-678',         why:'Looks like an account number. Even partial account references go in the case-file system, not Ruby.' },
    { kind:'phone',   span:'0412 555 901',       why:'Australian mobile pattern. Personal contact details are out of scope.' },
    { kind:'merchant',span:'Origin Energy',      why:'Identifies the customer\u2019s service provider — combined with the rest, this re-identifies them.' },
  ];

  const improvedPrompt = `Below is a complaint a customer has written. Draft a calm, empathetic response that:
1. Acknowledges the issue in their own words.
2. Lists the policy considerations that apply.
3. Recommends three next steps, in order of effort.
4. Notes whether goodwill considerations apply given repeat-contact history.

Keep it under 250 words. Plain, direct, NAB tone. Don't quote specific fee amounts.

Customer message (de-identified):
"The customer is disputing a dishonour fee on an everyday account. The fee triggered when a direct debit to a utility provider attempted on a low balance. They received no prior alert. This is their third complaint in six months."`;

  const improvements = [
    { kind:'safety',  label:'All PII removed', desc:'Name, account number, phone, merchant — replaced with generic descriptors.' },
    { kind:'tighten', label:'Added step 4',    desc:'Goodwill consideration prompts the model to factor in the repeat-contact history.' },
    { kind:'tighten', label:'Pinned a guardrail', desc:'"Don\'t quote specific fee amounts" — fees change, models hallucinate amounts.' },
    { kind:'tighten', label:'Compressed the body', desc:'Down from 6 lines to 3. Same signal, less noise for the model.' },
  ];

  // Build the editor with PII spans highlighted
  function highlightPII(text) {
    const out = [];
    let cursor = 0;
    // Find each flagged span in order of appearance
    const sorted = flags
      .map(f => ({...f, idx: text.indexOf(f.span)}))
      .filter(f => f.idx >= 0)
      .sort((a, b) => a.idx - b.idx);

    for (const f of sorted) {
      if (f.idx > cursor) out.push(text.slice(cursor, f.idx));
      out.push(
        <mark key={f.idx} className={"pii pii-" + f.kind} title={f.why}>{f.span}</mark>
      );
      cursor = f.idx + f.span.length;
    }
    if (cursor < text.length) out.push(text.slice(cursor));
    return out;
  }

  return (
    <div className="container container-wide" data-screen-label="Prompt check">
      {/* PII highlight styles, scoped to this page */}
      <style>{`
        .pii { background: #FCE5D2; color: #7B3208; padding: 1px 3px; border-radius: 4px;
          border-bottom: 2px solid #B14A0A; cursor: help; }
        .pii-name { background: #FCD8DA; border-bottom-color: #C42026; color:#7B0F14; }
        .pii-account { background: #FCE5D2; border-bottom-color: #B14A0A; }
        .pii-phone { background: #F8E4FF; border-bottom-color: #7530A8; color:#4A1370; }
        .pii-merchant { background: #FFF1C2; border-bottom-color: #8A6010; color:#574008; }

        .pc-editor pre {
          margin: 0; white-space: pre-wrap; font-family: 'Geist Mono', monospace;
          font-size: 13px; line-height: 1.65; color: #1F1F1F;
        }
        .pc-diff-add { background: #E0F5DC; color: #1F6F2F; padding: 1px 3px; border-radius: 4px; }
      `}</style>

      <PageHeader eyebrow="Beta · Prompt Check" eyebrowTone="orange"
        title="Ruby checked your prompt before you send it"
        lede="Before the prompt leaves Ruby for the surface, a quick LLM pass scans for customer data and suggests a tighter version. You can use the suggestion or proceed with your original — your call."/>

      <div className="divider" style={{marginTop:0}}/>

      {/* Two-column: editor (left) + check panel (right) */}
      <div style={{display:'grid', gridTemplateColumns:'1.15fr 1fr', gap:24}}>
        {/* LEFT — Editor */}
        <section>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
            <h2 style={{fontSize:18}}>Your prompt</h2>
            <span className="pill"><Ico.Edit width="13" height="13"/> Editing complaint-response · Gemini</span>
          </div>

          <article className="card pc-editor" style={{padding:'18px 22px'}}>
            <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:12, paddingBottom:10, borderBottom:'1px solid var(--line)'}}>
              <Tag kind="gemini">Gemini</Tag>
              <span className="text-muted" style={{fontSize:12.5}}>Started from "Turn a complaint into a structured response"</span>
              <span style={{marginLeft:'auto', display:'inline-flex', alignItems:'center', gap:6, fontSize:12, color:'var(--orange-ink)', fontWeight:600}}>
                <span style={{width:6, height:6, borderRadius:99, background:'#B14A0A'}}/>
                4 issues found
              </span>
            </div>
            <pre>{highlightPII(bankerEditedPrompt)}</pre>
          </article>

          <div className="alert mt-16" style={{background:'#FCE5D2', color:'#7B3208'}}>
            <Ico.Info width="20" height="20" style={{marginTop:1, color:'#B14A0A'}}/>
            <div>
              <b style={{color:'#7B3208'}}>This prompt contains customer data</b>
              <div style={{marginTop:4, color:'#7B3208'}}>The 12 no-fly list says no customer names, account numbers or contact details. Hover any highlight to see why.</div>
            </div>
          </div>

          <div className="mt-24" style={{display:'flex', gap:10}}>
            <button className="btn" disabled style={{opacity:.55, cursor:'not-allowed'}}>
              <Ico.ExternalArrow width="14" height="14"/> Send as written
            </button>
            <button className="btn" style={{}}>
              <Ico.Edit width="14" height="14"/> Keep editing
            </button>
            <span className="text-muted" style={{fontSize:12, alignSelf:'center', marginLeft:'auto'}}>
              Send is disabled until customer data is removed
            </span>
          </div>
        </section>

        {/* RIGHT — Check panel */}
        <section>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
            <h2 style={{fontSize:18}}>Ruby's check</h2>
            <span className="pill" style={{background:'#E5DCFB', color:'#5530A8'}}>
              <Ico.Sparkle width="13" height="13"/> Powered by NotebookLM · 0.8s
            </span>
          </div>

          {/* Verdict — block to send */}
          <article className="card" style={{padding:'18px 22px', borderColor:'#B14A0A', boxShadow:'0 0 0 1px #B14A0A'}}>
            <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:6}}>
              <span style={{width:28, height:28, borderRadius:8, background:'#FCE5D2', color:'#7B3208', display:'grid', placeItems:'center', fontWeight:700}}>!</span>
              <div style={{fontSize:15, fontWeight:600}}>Found customer data — needs editing</div>
            </div>
            <ul style={{margin:'10px 0 0 0', padding:0, listStyle:'none', display:'flex', flexDirection:'column', gap:8}}>
              {flags.map(f => (
                <li key={f.span} style={{display:'grid', gridTemplateColumns:'auto 1fr', gap:10, padding:'10px 12px', background:'var(--surface-2)', borderRadius:10, fontSize:13, lineHeight:1.45}}>
                  <code className={"pii pii-" + f.kind} style={{alignSelf:'start', fontSize:11.5}}>{f.span}</code>
                  <span style={{color:'var(--ink-soft)'}}>{f.why}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Suggested improved version */}
          <article className="card mt-16" style={{padding:'18px 22px', borderColor:'#1F6F2F', boxShadow:'0 0 0 1px #1F6F2F'}}>
            <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:8}}>
              <span style={{width:28, height:28, borderRadius:8, background:'#E0F5DC', color:'#1F6F2F', display:'grid', placeItems:'center', fontWeight:700}}>★</span>
              <div style={{fontSize:15, fontWeight:600}}>Suggested rewrite</div>
              <span className="pill" style={{marginLeft:'auto', background:'#E0F5DC', color:'#1F6F2F'}}>
                Safe to send
              </span>
            </div>

            <pre className="code" style={{margin:'8px 0 12px'}}>{improvedPrompt}</pre>

            <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:6}}>
              {improvements.map(im => (
                <div key={im.label} style={{display:'grid', gridTemplateColumns:'14px 1fr', gap:10, alignItems:'start', fontSize:13}}>
                  <span style={{
                    width:14, height:14, borderRadius:99, marginTop:3,
                    background: im.kind === 'safety' ? '#1F6F2F' : '#0A0A0A',
                    color:'#fff', display:'grid', placeItems:'center', fontSize:9, fontWeight:700,
                  }}>{im.kind === 'safety' ? '✓' : '+'}</span>
                  <span>
                    <b style={{fontWeight:600}}>{im.label}.</b>
                    <span className="text-muted"> {im.desc}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-16" style={{display:'flex', gap:10, alignItems:'center'}}>
              <button className="btn btn-primary"><Ico.Check width="14" height="14"/> Use suggestion</button>
              <button className="btn btn-sm"><Ico.Copy width="14" height="14"/> Copy to clipboard</button>
              <span className="text-muted" style={{fontSize:12, marginLeft:'auto'}}>Logged for the Ruby team · no audio of you</span>
            </div>
          </article>

          {/* Soft escape hatch */}
          <div className="mt-16" style={{display:'flex', alignItems:'center', gap:8, fontSize:12.5, color:'var(--muted)', justifyContent:'center'}}>
            <Ico.Info width="14" height="14"/>
            Ruby's check is helpful, not gospel. If you think a flag is wrong, tell us.
            <a href="#" style={{color:'var(--blue-ink)', textDecoration:'underline'}}>Report a false positive</a>
          </div>
        </section>
      </div>

      <div className="divider mt-48"/>

      {/* How it works — small explainer band */}
      <section>
        <h2>How the check works</h2>
        <div className="grid-3 mt-24">
          {[
            { t:'Local pattern scan first', d:'Regex catches the obvious cases — account numbers, phones, BSBs — without sending the text anywhere. Runs in ~10ms.' },
            { t:'LLM second pass for context', d:'NotebookLM looks at the full body for the harder calls: names in context, partial identifiers, situations that re-identify the customer.' },
            { t:'You decide, always', d:'Ruby will block sending only for the worst categories (names, accounts). Everything else is a suggestion you can override.' },
          ].map(c => (
            <div key={c.t} className="card" style={{padding:'18px 20px'}}>
              <div style={{fontWeight:600, fontSize:15}}>{c.t}</div>
              <p className="text-muted mt-8" style={{fontSize:13.5, lineHeight:1.5}}>{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer/>
    </div>
  );
}

window.PagePromptCheck = PagePromptCheck;
