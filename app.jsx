// Design canvas — every Ruby Quickstart page as its own artboard.
//
// ─── Height policy ─────────────────────────────────────────────
// Each <DCArtboard> needs a height >= its rendered content + ~40px headroom.
// Run this in the page console to measure all artboards at once:
//
//   [...document.querySelectorAll('.dc-card')].map((c, i) => {
//     const inner = c.querySelector('.screen-inner'); if (!inner) return null;
//     const tb = inner.querySelector('.topbar'); const main = inner.querySelector('.screen-main');
//     return { i, need: (tb?.offsetHeight||0) + (main?.scrollHeight||0) + 46 };
//   });
//
// When adding a new artboard or content, take the measured height and add ~80px
// safety margin to absorb font/leading drift across browsers.
// ─────────────────────────────────────────────────────────────────

const { DesignCanvas, DCSection, DCArtboard } = window;

// Scroll-to-artboard nav: clicking a sidebar item in any screen scrolls the canvas to that artboard.
function scrollToArtboard(pageId) {
  const id = ARTBOARD_FOR_PAGE[pageId];
  if (!id) return;
  const el = document.querySelector(`[data-artboard-id="${id}"]`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'center' });
}

const ARTBOARD_FOR_PAGE = {
  home: 'home',
  start: 'start',
  capabilities: 'capabilities',
  prompts: 'prompts',
  examples: 'examples',
  safely: 'safely',
};

const SCREEN_W = 1280;

function App() {
  const noop = () => {};
  const copy = (text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text);
  };
  const nav = (id) => scrollToArtboard(id);

  return (
    <DesignCanvas
      title="Ruby Quickstart — NAB banker AI"
      subtitle="One screen per page. The first front door for Gemini, NotebookLM and Claude (Cowork)."
    >
      <DCSection id="nav" title="Navigation map" subtitle="How bankers move through Ruby's six pages and out to Gemini, NotebookLM, Claude and Ruby Flow.">
        <DCArtboard id="nav-map" label="Navigation map — Orient · Compose · Surfaces · Guardrails" width={1920} height={1280}>
          <NavigationMap/>
        </DCArtboard>
      </DCSection>

      <DCSection id="journey" title="Banker's journey" subtitle="Sitemap — five phases through Ruby v1, with wow moments and challenges annotated on the steps that trigger them.">
        <DCArtboard id="journey-map" label="Sitemap — Discover · Orient · Compose · Run · Ship" width={1920} height={1440}>
          <BankerJourney/>
        </DCArtboard>
      </DCSection>

      <DCSection id="screens" title="Screens" subtitle="Six pages of v1. The Prompts page is the interactive heart — search, filter, expand any prompt to copy or send.">
        <DCArtboard id="home" label="01 — Home" width={SCREEN_W} height={1720}>
          <Screen current="home" onNav={nav} label="01 Home">
            <PageHome onNav={nav} copy={copy}/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="start" label="02 — Start" width={SCREEN_W} height={2560}>
          <Screen current="start" onNav={nav} label="02 Start">
            <PageStart onNav={nav}/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="capabilities" label="03 — Capabilities" width={SCREEN_W} height={1900}>
          <Screen current="capabilities" onNav={nav} label="03 Capabilities">
            <PageCapabilities onNav={nav}/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="prompts" label="04 — Prompts (interactive)" width={SCREEN_W} height={3240}>
          <Screen current="prompts" onNav={nav} label="04 Prompts">
            <PagePrompts copy={copy}/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="examples" label="05 — Examples" width={SCREEN_W} height={4100}>
          <Screen current="examples" onNav={nav} label="05 Examples">
            <PageExamples/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="safely" label="06 — Use it safely" width={SCREEN_W} height={2200}>
          <Screen current="safely" onNav={nav} label="06 Use it safely">
            <PageSafely/>
          </Screen>
        </DCArtboard>

        <DCArtboard id="prompt-check" label="07 — Prompt Check (new · PII guardrail)" width={SCREEN_W} height={2180}>
          <Screen current="prompts" onNav={nav} label="07 Prompt Check">
            <PagePromptCheck/>
          </Screen>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
