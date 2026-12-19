import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Seo } from "../lib/seo";
import { VercelInsights } from "../components/VercelInsights";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { usePageViews } from "../lib/analytics";
import { assets, Contents, count, flipPath, folio, Icon, issuePath, pdf, picture, report, storageKey, validPage } from "../components/review/issue";
import Reader from "../components/review/Reader";
import pages from "../data/review2026.json";
import "../styles/magazine.css";

const highlights = [
  [4, "Leadership"], [10, "Hospital transformation"], [14, "Critical care"],
  [22, "Diagnostics"], [30, "Community outreach"], [32, "Patient safety"],
] as const;

function CoverArt() {
  return <svg className="zr-contours" viewBox="0 0 1440 650" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="zr-foil">
        <stop stopColor="#6892bd" stopOpacity="0" />
        <stop offset=".38" stopColor="#9ebee3" stopOpacity=".25" />
        <stop offset=".74" stopColor="#f4c775" stopOpacity=".6" />
        <stop offset="1" stopColor="#ffe5a6" stopOpacity=".24" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#zr-foil)" strokeWidth=".8">
      {Array.from({ length: 30 }, (_, i) =>
        <path key={i} d={'M -70 ' + (475 + i * 8) + ' C 515 ' + (860 - i * 6) + ', 825 ' + (320 + i * 15) + ', 1050 ' + (260 + i * 10) + ' S 1200 ' + (80 + i * 16) + ', 1490 ' + (15 + i * 16)} />)}
    </g>
  </svg>;
}

function Edition() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [resume, setResume] = useState(0);
  useEffect(() => {
    try { setResume(validPage(localStorage.getItem(storageKey))); } catch { /* Storage may be disabled. */ }
  }, []);
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[110] focus:bg-ink focus:px-5 focus:py-3 focus:text-white">Skip to magazine</a>
    <div className="zr-site-nav"><Nav /></div>
    <main id="main" className="zr">
      <section className="zr-hero">
        <CoverArt />
        <div className="zr-width zr-grid">
          <div className="zr-intro">
            <p className="zr-kicker">Zendale Review <span /> 2026 Year-End Edition</p>
            <h1>A Year of <em>Connected Care</em></h1>
            <p className="zr-deck">Step inside the hospitals, laboratories and communities where Zendale’s teams brought care closer to people across Nigeria in 2026.</p>
          </div>
          <div className="zr-actions">
            <Link className="zr-read" to={flipPath(1)}><Icon name="book" />Read magazine</Link>
            <a className="zr-download" href={pdf} download onClick={() => report("download")}><Icon name="download" />Download PDF <span>8.7 MB</span></a>
            {resume > 1 && resume < count && <Link className="zr-resume" to={flipPath(resume)}>Continue on page {resume} <Icon name="arrow" size={17} /></Link>}
          </div>
          <div className="zr-display">
            <Link to={flipPath(1)} className="zr-cover" aria-label="Open the cover of Zendale Review 2026">
              <img width="810" height="1146" src={picture(1)} alt="Zendale Review · 2026 Year-End Edition · A Year of Connected Care" />
            </Link>
          </div>
        </div>
      </section>
      <section className="zr-features zr-width" id="inside">
        <div className="zr-row"><h2>Inside this issue</h2>
          <button onClick={() => setOpen(true)}>Browse all {count} pages <Icon name="arrow" /></button>
        </div>
        <div className="zr-stories">
          {highlights.map(([n, category]) => <Link to={flipPath(n)} key={n}>
            <div><img alt="" src={assets + "/stories/" + folio(n) + ".jpg"} loading="lazy" /></div>
            <p className="zr-kicker">{category} <span /> p. {folio(n)}</p>
            <h3>{pages[n - 1].title} <Icon name="out" size={22} /></h3>
          </Link>)}
        </div>
      </section>
      <section className="zr-mobile">
        <div className="zr-width">
          <img src={assets + "/qr.svg"} alt="Scan to open the 2026 edition" width="132" height="132" loading="lazy" />
          <div><h2>Take the issue with you</h2>
            <p>Scan to read on your phone, or save a copy for later.</p></div>
          <a href={pdf} download className="zr-download" onClick={() => report("download")}><Icon name="download" />Download PDF <span>8.7 MB</span></a>
        </div>
      </section>
      {open && <Contents close={() => setOpen(false)} select={n => { setOpen(false); navigate(flipPath(n)); }} />}
    </main>
    <Footer />
  </>;
}

export default function Magazine() {
  usePageViews();
  const { pathname, search } = useLocation();
  const [ready, setReady] = useState(false);
  const tracked = useRef(false);
  const page = ready ? validPage(new URLSearchParams(search).get("page")) : 0;
  useEffect(() => {
    setReady(true);
    if (!tracked.current && new URLSearchParams(search).get("via") === "qr") {
      tracked.current = true;
      report("qr_open");
    }
  }, [search]);
  const reading = page !== 0;
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [reading, pathname]);
  return <>
    <Seo title={pathname === "/magazine" ? "Zendale Review | Digital magazine" : "Zendale Review 2026 | A Year of Connected Care"}
      description="Read the 2026 year-end edition of Zendale Review. Explore hospital transformation, critical care, diagnostics and community outreach across Nigeria."
      canonicalPath={pathname === "/magazine" ? "/magazine" : issuePath} image={assets + "/cover.jpg"} />
    <VercelInsights />
    {reading ? <div className="zr"><Reader page={page} /></div> : <Edition />}
  </>;
}
