// Shared UI: icons, sidebar, header, footer, badges
const { useState, useEffect, useRef, useMemo } = React;

// ─── Icons (stroke=1.6 line set) ─────────────────────────────
const ICO = (path, sw = 1.6) => (p) => (
  <svg width="18" height="18" {...p} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth={sw}
       strokeLinecap="round" strokeLinejoin="round">{path}</svg>
);
const Ico = {
  Home: ICO(<><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9.5h14V10"/></>),
  Help: ICO(<><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.9.4-1 1.1-1 1.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></>),
  Doc: ICO(<><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/></>),
  Edit: ICO(<><path d="M14.5 4.5 19.5 9.5 8 21H3v-5z"/><path d="M13 6l5 5"/></>),
  Share: ICO(<><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8 11l8-4M8 13l8 4"/></>),
  Lock: ICO(<><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>),
  Search: ICO(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>),
  Send: ICO(<path d="M4 12 20 4l-3 16-5-7-8-1z"/>),
  Sparkle: ICO(<path d="M12 4l1.7 5.3L19 11l-5.3 1.7L12 18l-1.7-5.3L5 11l5.3-1.7z"/>),
  Caret: ICO(<path d="m9 6 6 6-6 6"/>, 1.8),
  Down: ICO(<path d="m6 9 6 6 6-6"/>, 1.8),
  Up: ICO(<path d="m6 15 6-6 6 6"/>, 1.8),
  Info: ICO(<><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="8" r=".7" fill="currentColor"/></>),
  Menu: ICO(<path d="M4 7h16M4 12h16M4 17h16"/>, 1.7),
  Copy: ICO(<><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>),
  Check: ICO(<path d="m5 12 5 5 9-11"/>, 2),
  ExternalArrow: ICO(<><path d="M7 17 17 7M8 7h9v9"/></>),
};

// ─── Logo: NAB heart-mark ─────────────────────────────
function Logo() {
  return (
    <div style={{display:'flex', alignItems:'center', gap:10}}>
      <div style={{
        width:34, height:34, borderRadius:8, background:'#0A0A0A',
        display:'grid', placeItems:'center'
      }}>
        <svg width="20" height="18" viewBox="0 0 24 22" fill="#E50914">
          <path d="M12 21.35 4.55 14.1a5.5 5.5 0 0 1 7.78-7.78l-.33.33-.33-.33a5.5 5.5 0 0 1 7.78 7.78L12 21.35z"/>
        </svg>
      </div>
      <div style={{fontWeight:600, fontSize:17, letterSpacing:'-0.01em'}}>Ruby Quickstart</div>
    </div>
  );
}

// ─── Topbar ─────────────────────────────
function Topbar({ onMenu }) {
  return (
    <header className="topbar">
      <button className="btn-ghost" aria-label="Menu" onClick={onMenu} style={{
        border:0, background:'transparent', width:36, height:36, borderRadius:10,
        display:'grid', placeItems:'center', marginRight:6, cursor:'pointer'
      }}><Ico.Menu width="20" height="20"/></button>
      <Logo/>
      <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:14}}>
        <span className="pill"><span style={{width:6,height:6,borderRadius:99,background:'#1F6F2F'}}/>Production pilot · v1</span>
        <div style={{
          width:36,height:36,borderRadius:99,background:'#0A0A0A',color:'#fff',
          display:'grid',placeItems:'center',fontSize:13,fontWeight:600,letterSpacing:0
        }}>JD</div>
      </div>
    </header>
  );
}

// ─── Sidebar ─────────────────────────────
const NAV = [
  { id:'home', label:'Home', Ico: Ico.Home },
  { id:'start', label:'Start', Ico: Ico.Help },
  { id:'capabilities', label:'Capabilities', Ico: Ico.Doc },
  { id:'prompts', label:'Prompts', Ico: Ico.Edit },
  { id:'examples', label:'Examples', Ico: Ico.Share },
  { id:'safely', label:'Use it safely', Ico: Ico.Lock },
];

function Sidebar({ current, onNav }) {
  return (
    <nav className="sidebar" aria-label="Primary">
      {NAV.map(n => (
        <button key={n.id}
          className={"navbtn " + (current === n.id ? "is-active" : "")}
          onClick={() => onNav(n.id)}>
          <span className="icowrap"><n.Ico width="18" height="18"/></span>
          {n.label}
        </button>
      ))}
    </nav>
  );
}

// ─── Footer ─────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div>
        <h4>Support contact</h4>
        <a href="mailto:rubysupport@nab.com.au">rubysupport@nab.com.au</a>
      </div>
      <div>
        <h4>Give us feedback</h4>
        <a href="#">AskElevate Teams channel →</a>
      </div>
      <div>
        <h4>Policy</h4>
        <a href="#">NAB AI Acceptable Use</a>
      </div>
    </footer>
  );
}

// ─── Eyebrow / Badge ─────────────────────────────
function Eyebrow({ tone='green', children }) {
  return <span className={"eyebrow " + (tone === 'green' ? '' : tone)}>{children}</span>;
}
function Tag({ kind, children }) {
  return <span className={"tag " + kind}>{children}</span>;
}

// ─── Toast (copy feedback) ─────────────────────────────
function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [message]);
  if (!message) return null;
  return <div className="toast"><Ico.Check width="14" height="14" style={{verticalAlign:'-2px', marginRight:6}}/>{message}</div>;
}

// ─── ScrollLink ─────────────────────────────
function PageHeader({ eyebrow, eyebrowTone='green', title, lede }) {
  return (
    <header style={{padding:'40px 0 32px'}}>
      {eyebrow && <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>}
      <h1 style={{marginTop:14, maxWidth: '15ch'}}>{title}</h1>
      {lede && <p className="hero-lede">{lede}</p>}
    </header>
  );
}

Object.assign(window, { Ico, Logo, Topbar, Sidebar, Footer, Eyebrow, Tag, Toast, PageHeader, NAV, Screen });

// ─── Screen frame: full page chrome (topbar + sidebar + main) ─────────────
// Used inside <DCArtboard> so every artboard shows the page as it would render.
function Screen({ current, onNav, children, label }) {
  return (
    <div className="screen-frame" data-screen-label={label || current}>
      <div className="screen-inner">
        <Topbar/>
        <div className="screen-body">
          <Sidebar current={current} onNav={onNav}/>
          <main className="screen-main">{children}</main>
        </div>
      </div>
    </div>
  );
}
