import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { track } from "@vercel/analytics";
import pages from "../../data/review2026.json";

export const issuePath = "/magazine/2026";
export const assets = "/review/2026";
export const pdf = assets + "/Zendale-Review-2026.pdf";
export const storageKey = "zendale-review-2026-page";
export const count = pages.length;
export const flipPath = (page: number) => issuePath + "?page=" + page;
export const folio = (n: number) => String(n).padStart(2, "0");
export const picture = (n: number, size = "pages") => assets + "/" + size + "/" + folio(n) + ".webp";
export function validPage(value: string | null) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= count ? n : 0;
}

export function report(action: string, page?: number) {
  const event = "magazine_" + action;
  const details = { edition: "2026", folio: page ?? 0 };
  window.gtag?.("event", event, details);
  if (import.meta.env.PROD && window.location.protocol === "https:") track(event, details);
}

const paths = {
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  out: "M5 19 19 5M5 5h14v14",
  list: "M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13",
  left: "m15 5-7 7 7 7", right: "m9 5 7 7-7 7",
  back: "M21 12H3m7-7-7 7 7 7", arrow: "M3 12h18m-7-7 7 7-7 7",
  close: "m5 5 14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16", minus: "M4 12h16",
  expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  shrink: "M9 3v6H3m12-6v6h6m0 6h-6v6M3 15h6v6",
  share: "M12 15V2M7 7l5-5 5 5M5 10H3v11h18V10h-2",
  link: "M10 13a4.5 4.5 0 0 0 7 0l3-3a4.5 4.5 0 0 0-6-7l-2 2M14 11a4.5 4.5 0 0 0-7 0l-3 3a4.5 4.5 0 0 0 6 7l2-2",
  search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  copy:"M4 16H2V2h14v2M8 8h13v13H8Z",
  text:"M2 19 8 5l6 14M4 14h8m4-3q6-2 6 2v6m0-5q-7-1-6 3t6 0",
};
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function Masthead() {
  return <Link className="zr-brand" to={issuePath}>Zendale <span>Review</span></Link>;
}

export function Panel({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog className="zr-panel" aria-label={title} ref={ref} onCancel={onClose}
    onClick={event => { if (event.target === ref.current) onClose(); }}>
    <section>
      <header><h2>{title}</h2><button aria-label="Close panel" onClick={onClose}><Icon name="close" /></button></header>
      {children}
    </section>
  </dialog>;
}

export function Contents({ page, select, close }: { page?: number; select: (p: number) => void; close: () => void }) {
  const [term, setTerm] = useState("");
  const query = term.trim().toLowerCase();
  const available = pages.filter(p => !query || (/^\d+$/.test(query)
    ? p.page === Number(query)
    : [p.title, p.section, ...p.paragraphs].join(" ").toLowerCase().includes(query)));
  const current = useRef<HTMLButtonElement>(null);
  useEffect(() => { current.current?.scrollIntoView({ block: "center" }); }, []);
  return <Panel title="In this issue" onClose={close}>
    <label className="zr-search"><Icon name="search" /><input aria-label="Search pages" type="search" value={term}
      onChange={e => setTerm(e.target.value)} placeholder="Search stories or enter a page number" /></label>
    <div className="zr-contents">
      {available.length === 0 && <p>No matching pages. Try a different word or page number.</p>}
      {available.map(p => <button key={p.page} ref={page === p.page ? current : null}
        aria-current={page === p.page ? "page" : undefined} onClick={() => select(p.page)}>
        <img loading="lazy" width="46" height="65" src={picture(p.page, "thumbs")} alt="" />
        <span><small>{folio(p.page)} &nbsp; / &nbsp; {p.section}</small>{p.title}</span>
      </button>)}
    </div>
  </Panel>;
}
