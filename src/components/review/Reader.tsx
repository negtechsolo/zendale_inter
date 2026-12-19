import { useEffect, useRef, useState, type TouchEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import pages from "../../data/review2026.json";
import { magazineLinks } from "../../data/magazineLinks";
import { Contents, count, flipPath, folio, Icon, issuePath, Masthead, Panel, pdf, picture, report, storageKey, validPage } from "./issue";

type Menu = "contents" | "share" | "links" | null;
const breakpoint = "(min-width: 850px) and (min-aspect-ratio: 11/10)";
const spreadStart = (n: number) => n === 1 ? 1 : n - n % 2;

function Share({ selected, visible, close }: { selected: number; visible: number[]; close: () => void }) {
  const [page, setPage] = useState(selected);
  const [status, setStatus] = useState("Copy link");
  const link = new URL(flipPath(page), window.location.origin).href;
  const message = pages[page - 1].title + " | Zendale Review 2026\n" + link;
  const field = useRef<HTMLInputElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setStatus("Link copied");
      report("copy", page);
    } catch {
      field.current?.select();
      setStatus("Select and copy the link above");
    }
  }
  return <Panel title={"Share page " + page} onClose={close}>
    <div className="zr-links">
      {visible.length === 1 ? <p>{pages[page - 1].title}</p> :
        <select value={page} aria-label="Page to share" onChange={e => { setPage(Number(e.target.value)); setStatus("Copy link"); }}>
          {visible.map(n => <option key={n} value={n}>{n} · {pages[n - 1].title}</option>)}
        </select>}
      <input readOnly aria-label="Page URL" value={link} ref={field} onFocus={e => e.currentTarget.select()} />
      <button onClick={copy}><Icon name="copy" /><span aria-live="polite">{status}</span></button>
      <a target="_blank" rel="noopener noreferrer" href={"https://wa.me/?text=" + encodeURIComponent(message)}
        onClick={() => report("whatsapp", page)}>Share on WhatsApp <Icon name="out" /></a>
      <a href={pdf} download onClick={() => report("download", page)}>Download issue (PDF, 8.7 MB) <Icon name="download" /></a>
    </div>
  </Panel>;
}

function Article({ page, scale, original }: { page: number; scale: number; original: () => void }) {
  const item = pages[page - 1];
  return <article className="zr-article" style={{ fontSize: scale + "px" }}>
    <p className="zr-kicker">{folio(page)} &nbsp; / &nbsp; {item.section}</p>
    <h1>{item.title}</h1>
    {item.paragraphs.map((text, i) => text.length < 90 && text.toUpperCase() === text
      ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>)}
    {[26, 27, 31].includes(page) && <img src={picture(page)} alt={page === 31
      ? "Printed page including the Flavors by Mide advertisement" : "Photo essay on page " + page} />}
    <button onClick={original}><Icon name="book" /> View original page</button>
  </article>;
}

function Leaf({ page, large }: { page: number; large: boolean }) {
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);
  return <div className="zr-leaf">
    {failed ? <button onClick={() => { setFailed(false); setTries(n => n + 1); }}>Reload page {page}</button> :
      <img alt={"Page " + page + " · " + pages[page - 1].title} draggable={false}
        src={picture(page, large ? "zoom" : "pages") + (tries ? "?retry=" + tries : "")}
        onError={() => setFailed(true)} />}
  </div>;
}

export default function Reader({ page }: { page: number }) {
  const navigate = useNavigate();
  const [wide, setWide] = useState(() => window.matchMedia(breakpoint).matches);
  const [menu, setMenu] = useState<Menu>(null);
  const [zoom, setZoom] = useState(1);
  const [scale, setScale] = useState(20);
  const [textMode, setTextMode] = useState(false);
  const [full, setFull] = useState(!!document.fullscreenElement);
  const [notice, setNotice] = useState("");
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const last = useRef(0);
  const item = pages[page - 1];
  const article = textMode && !!item.paragraphs.length;
  const start = wide && !textMode ? spreadStart(page) : page;
  const paired = wide && !textMode && start > 1 && start < count;
  const visible = paired ? [start, start + 1] : [page];
  const prev = paired || (wide && !textMode && page === count) ? Math.max(1, start - 2) : page - 1;
  const next = paired ? start + 2 : page + 1;
  const linked = visible.filter(n => magazineLinks[n]?.length);
  const readable = item.paragraphs.length ? page : visible.find(n => pages[n - 1].paragraphs.length);
  const close = () => setMenu(null);

  function go(n: number) {
    if (n < 1 || n > count || n === page) return;
    setTurn(zoom === 1 && paired && n > 1 && n < count && Math.abs(spreadStart(n) - start) === 2
      ? { from: start, to: spreadStart(n) } : null);
    setZoom(1);
    navigate(flipPath(n), { replace: true });
  }

  function adjust(delta: number) {
    if (article) setScale(value => Math.min(32, Math.max(16, value + 2 * delta)));
    else setZoom(value => Math.min(3, Math.max(1, value + 0.5 * delta)));
  }

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { setNotice("Full screen is unavailable in this browser."); }
  }

  useEffect(() => {
    const media = window.matchMedia(breakpoint);
    const resize = () => { setWide(media.matches); setZoom(1); };
    const update = () => setFull(!!document.fullscreenElement);
    media.addEventListener("change", resize);
    document.addEventListener("fullscreenchange", update);
    return () => {
      media.removeEventListener("change", resize);
      document.removeEventListener("fullscreenchange", update);
    };
  }, []);

  useEffect(() => {
    if (page !== last.current) {
      report("read", page);
      last.current = page;
      try { localStorage.setItem(storageKey, String(page)); } catch { /* Private browsing */ }
    }
    view.current?.scrollTo(0, 0);
  }, [page, article, paired]);

  useEffect(() => {
    if (textMode) return;
    // Fetch only the next sheet, after the current one has had a head start.
    const timer = window.setTimeout(() => {
      for (const n of [next, next + 1]) {
        if (n <= count && (n === next || wide)) new Image().src = picture(n);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [next, wide, textMode]);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (menu || event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLInputElement) return;
      switch (event.key) {
        case "ArrowRight": go(next); break;
        case "ArrowLeft": go(prev); break;
        case "Home": go(1); break;
        case "End": go(count); break;
        case "+": case "=": adjust(1); break;
        case "-": adjust(-1); break;
        case "Escape": if (!full) navigate(issuePath, { replace: true }); break;
        default: return;
      }
      event.preventDefault();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  });

  function startSwipe(e: TouchEvent) {
    const t = e.touches[0];
    touch.current = zoom === 1 && e.touches.length === 1 && (window.visualViewport?.scale ?? 1) <= 1
      ? { x: t.clientX, y: t.clientY } : null;
  }

  function finishSwipe(e: TouchEvent) {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.6)) go(dx < 0 ? next : prev);
    touch.current = null;
  }

  const forward = !!turn && turn.to > turn.from;
  const range = paired ? start + "–" + (start + 1) : String(page);
  const modeLabel = textMode ? "Page view" : "Read article";
  const toggleMode = () => {
    setZoom(1);
    if (!textMode && readable && readable !== page) go(readable);
    setTextMode(!textMode);
    report(textMode ? "original" : "article", readable ?? page);
  };

  return <main className="zr-reader" aria-label="Zendale Review 2026 reader">
    <header className="zr-tools">
      <Link className="zr-tool" aria-label="Back to issue" title="Back to issue" to={issuePath} replace
        onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); }}><Icon name="back" /></Link>
      <Masthead />
      <button className="zr-tool" aria-label="Contents and search" title="Contents and search" onClick={() => setMenu("contents")}>
        <Icon name="list" /><span>Contents</span>
      </button>
      <div className="zr-space" />
      {(!!readable || textMode) && <button className="zr-tool zr-mode" aria-label={modeLabel} title={modeLabel}
        aria-pressed={textMode} onClick={toggleMode}>
        <Icon name={textMode ? "book" : "text"} /><span>{modeLabel}</span>
      </button>}
      {linked.length > 0 && <button className="zr-tool" title="Contact links" aria-label="Contact links" onClick={() => setMenu("links")}>
        <Icon name="link" /><span>Links</span>
      </button>}
      <button className="zr-tool" title="Share page" aria-label="Share page" onClick={() => setMenu("share")}><Icon name="share" /><span>Share</span></button>
      {document.fullscreenEnabled && <button className="zr-tool" title="Full screen" aria-label="Full screen" aria-pressed={full}
        onClick={fullscreen}><Icon name={full ? "shrink" : "expand"} /></button>}
    </header>
    <section className="zr-stage">
      <div className={"zr-view" + (article ? " zr-paper" : "")} ref={view}
        onTouchStart={startSwipe} onTouchEnd={finishSwipe} onTouchCancel={() => { touch.current = null; }}>
        {article ? <Article page={page} scale={scale} original={toggleMode} /> :
          <div className="zr-sheet-area" style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
            <div className={"zr-book" + (paired ? " zr-pair" : "")}
              onDoubleClick={() => setZoom(zoom === 1 ? 2 : 1)}>
              {visible.map(n => <Leaf page={n} key={n} large={zoom > 1 || window.devicePixelRatio > 1.6} />)}
              {paired && turn && turn.to === start && <>
                <img key={"held-" + turn.to} alt="" className={forward ? "zr-held" : "zr-held zr-reverse"}
                  src={picture(forward ? turn.from : turn.from + 1)} />
                <div className={forward ? "zr-turn" : "zr-turn zr-reverse"}
                aria-hidden="true" key={turn.to} onAnimationEnd={() => setTurn(null)}>
                <img src={picture(forward ? turn.from + 1 : turn.from)} alt="" />
                <img src={picture(forward ? start : start + 1)} alt="" />
                </div>
              </>}
            </div>
          </div>}
      </div>
      {!article && zoom === 1 && <>
        <button className="zr-side" aria-label="Turn back" disabled={prev < 1} onClick={() => go(prev)}><Icon name="left" size={26} /></button>
        <button className="zr-side zr-next" aria-label="Turn forward" disabled={next > count} onClick={() => go(next)}><Icon name="right" size={26} /></button>
      </>}
      {notice && <button className="zr-notice" onClick={() => setNotice("")}>{notice} ×</button>}
    </section>
    <footer className="zr-controls">
      <div className="zr-progress" style={{ width: (visible[visible.length - 1] / count * 100) + "%" }} />
      <span className="zr-current">{item.title}</span>
      <div className="zr-pager">
        <button className="zr-tool" aria-label="Previous page" disabled={prev < 1} onClick={() => go(prev)}><Icon name="left" /></button>
        <form key={range} onSubmit={e => {
          e.preventDefault();
          const field = e.currentTarget.elements.namedItem("folio") as HTMLInputElement;
          go(validPage(field.value));
          field.blur();
        }}>
          <input name="folio" inputMode="numeric" aria-label="Go to page" defaultValue={range} onFocus={e => e.target.select()}
            onBlur={e => { e.target.value = range; }} maxLength={5} /> / {count}
        </form>
        <button className="zr-tool" aria-label="Next page" disabled={next > count} onClick={() => go(next)}><Icon name="right" /></button>
      </div>
      <div className="zr-adjust">
        <button className="zr-tool" aria-label={article ? "Smaller type" : "Zoom out"} disabled={article ? scale <= 16 : zoom <= 1} onClick={() => adjust(-1)}><Icon name="minus" size={18} /></button>
        <button className="zr-reset" aria-label="Reset size" onClick={() => { setScale(20); setZoom(1); }}>{article ? scale + "px" : zoom * 100 + "%"}</button>
        <button className="zr-tool" aria-label={article ? "Larger type" : "Zoom in"} disabled={article ? scale >= 32 : zoom >= 3} onClick={() => adjust(1)}><Icon name="plus" size={18} /></button>
      </div>
      <span className="sr-only" aria-live="polite">Page {page} of {count}. {item.title}</span>
    </footer>
    {menu === "contents" && <Contents page={page} close={close} select={n => { close(); go(n); }} />}
    {menu === "share" && <Share close={close} selected={page} visible={visible} />}
    {menu === "links" && <Panel title="Contact links" onClose={close}>
      <div className="zr-links">{linked.map(n => <div key={n}>
        <p>{folio(n)} &nbsp; / &nbsp; {pages[n - 1].title}</p>
        {magazineLinks[n].map(({ href, label }) => <a href={href} key={href + label}
          target={href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer"
          onClick={() => report("contact", n)}>{label}<Icon name="out" size={18} /></a>)}
      </div>)}</div>
    </Panel>}
  </main>;
}
