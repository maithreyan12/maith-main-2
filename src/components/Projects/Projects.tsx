import { createContext, useContext, useRef, useState, useEffect, useMemo, useCallback, type CSSProperties, type ReactNode } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { PROJECTS, PROJECT_GROUPS, type Project, type ProjectGroup, type Screen } from "../../data/portfolio";
import { scrollToElement, scrollToSection } from "../../hooks/useScrollSpy";
import { BlurText, CountUp, trackSpotlight } from "./effects";
import styles from "./Projects.module.css";

type View = "laptop" | "mobile";
type Filter = "all" | ProjectGroup;

/* ── Icons ───────────────────────────────────────────────── */
const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.btnIcon}>
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);
const PlayStoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.btnIcon}>
    <path d="M3.609 1.814L15.422 12 3.609 22.186A1.84 1.84 0 0 1 3 20.814V3.186c0-.573.255-1.077.609-1.372zM16.924 13.256l2.946-2.525a1.166 1.166 0 0 0 0-1.462l-2.946-2.525-2.604 2.256 2.604 2.256zm-14.887 9.877c.438.307.994.331 1.488.081l10.457-5.69-2.316-2.006-9.629 7.615zM4.67 1.986l10.457 5.69-2.316 2.006L3.182 2.067a1.642 1.642 0 0 1 1.488-.081z" />
  </svg>
);
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.btnIcon}>
    <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
  </svg>
);
const LaptopIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="11" rx="1.5" /><path d="M2 19h20" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6.5" y="2" width="11" height="20" rx="2.5" /><path d="M11 18.5h2" />
  </svg>
);
const CHEVRONS = { left: "M15 18l-6-6 6-6", right: "M9 6l6 6-6 6", down: "M6 9l6 6 6-6" };
const Chevron = ({ dir }: { dir: keyof typeof CHEVRONS }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={CHEVRONS[dir]} />
  </svg>
);
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/* ── Helpers ─────────────────────────────────────────────── */
function useIsNarrow(query = "(max-width: 760px)") {
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return narrow;
}

const pad = (n: number) => String(n).padStart(2, "0");
const hostOf = (url: string) => {
  try { return new URL(url).host.replace(/^www\./, ""); } catch { return url; }
};

/* ── Interactive screens ─────────────────────────────────── */

const firstPart = (s: Screen) => (typeof s === "string" ? s : s.parts[0]);
const keyOf = firstPart;

/** True once the Projects section is near the viewport; nothing downloads before that. */
const NearContext = createContext(false);

/** A device screen you can tap: shows a ripple where you touched, then calls onTap. */
/**
 * A device screen. With `onTap` it is a button: a tap shows a ripple and calls it.
 * Without, it is a plain screen. Either way it is the same element, so turning
 * tapping on or off never remounts (and resets) the screen inside it.
 */
function TapArea({ onTap, label, className, children }: { onTap?: () => void; label: string; className?: string; children: ReactNode }) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const on = !!onTap;
  return (
    <div
      className={`${className ?? ""} ${on ? styles.tapArea : ""}`}
      role={on ? "button" : undefined}
      tabIndex={on ? 0 : undefined}
      aria-label={on ? label : undefined}
      onClick={on ? (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const id = performance.now();
        setRipples((a) => [...a, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
        window.setTimeout(() => setRipples((a) => a.filter((q) => q.id !== id)), 650);
        onTap();
      } : undefined}
      onKeyDown={on ? (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTap();
        }
      } : undefined}
    >
      {children}
      {ripples.map((r) => <span key={r.id} className={styles.ripple} style={{ left: r.x, top: r.y }} aria-hidden="true" />)}
    </div>
  );
}

/**
 * A real capture inside a device.
 * - A single image fills the screen.
 * - A full-length page comes as screen-sized slices whose sizes are known up front.
 *   It scrolls one screen per `page`, with a thin scrollbar like a real device, and
 *   only the slices on or next to the screen are downloaded and decoded, so a long
 *   page never costs more than a couple of small images.
 */
function ScreenImage({ src, alt, page, onPages, className }: { src: Screen; alt: string; page: number; onPages?: (n: number) => void; className?: string }) {
  const near = useContext(NearContext);
  const boxRef = useRef<HTMLDivElement>(null);
  const [aspect, setAspect] = useState(0); // box width / height

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const ro = new ResizeObserver(() => {
      if (box.clientHeight) setAspect(box.clientWidth / box.clientHeight);
    });
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const sliced = typeof src === "string" ? null : src;
  // Content height in screen heights.
  const ratio = sliced && aspect ? sliced.ratios.reduce((a, r) => a + r, 0) * aspect : 1;
  const tall = !!sliced && ratio > 1.05;
  const pages = tall ? Math.ceil(ratio - 0.05) : 1;
  useEffect(() => { onPages?.(pages); }, [pages, onPages]);
  const offset = tall ? Math.min(page, ratio - 1) : 0;

  // Slices stay loaded once seen, so scrolling back up never flashes.
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const starts = useMemo(() => {
    if (!sliced) return [];
    let acc = 0;
    return sliced.ratios.map((r) => { const s0 = acc; acc += r; return s0; });
  }, [sliced]);
  useEffect(() => {
    if (!sliced || !near || !aspect) return;
    const from = offset - 0.3, to = offset + 1.6; // this screen plus the next one
    const want = sliced.ratios
      .map((r, i) => ({ i, a: starts[i] * aspect, b: (starts[i] + r) * aspect }))
      .filter((x) => x.b > from && x.a < to)
      .map((x) => x.i);
    setLoaded((prev) => (want.every((i) => prev.has(i)) ? prev : new Set([...prev, ...want])));
  }, [sliced, near, aspect, offset, starts]);

  if (!sliced) {
    return (
      <div ref={boxRef} className={className}>
        <div className={styles.fillCol}>
          {near && <img src={src as string} alt={alt} className={styles.fillImg} draggable={false} decoding="async" />}
        </div>
      </div>
    );
  }

  return (
    <div ref={boxRef} className={className}>
      <div
        className={styles.scrollCol}
        style={tall ? { transform: `translateY(${(-offset * 100) / ratio}%)` } : undefined}
      >
        {sliced.parts.map((p, i) => (
          <div key={p} className={styles.slice} style={{ aspectRatio: `1 / ${sliced.ratios[i]}` }}>
            {loaded.has(i) && (
              <img src={p} alt={i === 0 ? alt : ""} className={styles.partImg} draggable={false} decoding="async" />
            )}
          </div>
        ))}
      </div>
      {tall && (
        <span
          className={styles.scrollThumb}
          style={{ height: `${100 / ratio}%`, top: `${(offset * 100) / ratio}%` }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

/* ── Device frames ───────────────────────────────────────── */
function Laptop({ shots, title, url, shot, page, onPages, onTap, onShot, children }: {
  shots: Screen[]; title: string; url?: string; shot: number; page: number;
  onPages: (n: number) => void; onTap?: () => void; onShot: (i: number) => void; children?: ReactNode;
}) {
  const viewportContent = (
            <AnimatePresence initial={false}>
              <motion.div
                key={keyOf(shots[shot])}
                className={styles.shotLayer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <ScreenImage
                  src={shots[shot]}
                  alt={`${title}: desktop screen ${shot + 1}`}
                  page={page}
                  onPages={onPages}
                  className={styles.shotBox}
                />
              </motion.div>
            </AnimatePresence>
  );
  return (
    <div className={styles.laptop}>
      {/* lid + base only, so a leaning phone lines up with the base, not the dots below */}
      <div className={styles.laptopBody}>
      <div className={styles.lid}>
        <span className={styles.notch} aria-hidden="true" />
        <div className={styles.screen}>
          <div className={styles.browserBar} aria-hidden="true">
            <span className={styles.lights}><i /><i /><i /></span>
            <span className={styles.address}>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 10V7a5 5 0 00-10 0v3H5v12h14V10h-2zm-8-3a3 3 0 016 0v3H9V7z" /></svg>
              {url ? hostOf(url) : title}
            </span>
          </div>
          <TapArea className={styles.viewport} onTap={onTap} label={`${title}: tap to scroll or see the next screen`}>
            {viewportContent}
          </TapArea>
        </div>
      </div>
      <div className={styles.base} aria-hidden="true" />
      {children}
      </div>
      {shots.length > 1 && (
        <div className={styles.shotDots}>
          {shots.map((s, idx) => (
            <button
              key={keyOf(s)}
              className={idx === shot ? styles.shotDotActive : styles.shotDot}
              onClick={() => onShot(idx)}
              aria-label={`Show desktop screen ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Phone({ src, alt, statusBar, page = 0, onPages, onTap, className, style }: {
  src?: Screen; alt: string; statusBar?: boolean; page?: number; onPages?: (n: number) => void;
  onTap?: () => void; className?: string; style?: CSSProperties;
}) {
  const inner = (
    <>
      <span className={styles.island} aria-hidden="true" />
      {statusBar && (
        <div className={styles.statusBar} aria-hidden="true">
          <span>9:41</span>
          <span className={styles.statusIcons}><i /><i /><i /></span>
        </div>
      )}
      {src && <ScreenImage src={src} alt={alt} page={page} onPages={onPages} className={styles.phoneShotBox} />}
    </>
  );
  return (
    <div className={`${styles.phone} ${className ?? ""}`} style={style}>
      <TapArea className={styles.phoneScreen} onTap={onTap} label={`${alt}: tap to scroll or see the next screen`}>{inner}</TapArea>
    </div>
  );
}

/** App screens in a carousel fan. The front phone scrolls its screen; side phones switch screens. */
function PhoneFan({ project, cur, page, onPages, onTapFront, onStep }: {
  project: Project; cur: number; page: number; onPages: (n: number) => void; onTapFront: () => void; onStep: (d: number) => void;
}) {
  const phones = project.screens.phones ?? [];
  const n = phones.length;
  const slotOf = (i: number) => {
    const d = (i - cur + n) % n;
    return d === 0 ? "center" : d === 1 ? "right" : d === n - 1 ? "left" : "hidden";
  };
  return (
    <div className={`${styles.fan} ${styles.fan3}`}>
      <span className={styles.ground} aria-hidden="true" />
      {phones.map((src, i) => {
        const slot = slotOf(i);
        const near = slot !== "hidden" || (i - cur + n) % n === 2; // also warm the one after next
        return (
          <Phone
            key={keyOf(src)}
            src={near ? src : undefined}
            statusBar={project.screens.webPhone}
            alt={`${project.title}: app screen ${i + 1} of ${n}`}
            className={styles[`slot_${slot}`]}
            page={slot === "center" ? page : 0}
            onPages={slot === "center" ? onPages : undefined}
            onTap={slot === "hidden" ? undefined : slot === "center" ? onTapFront : () => onStep(slot === "left" ? -1 : 1)}
          />
        );
      })}
    </div>
  );
}

function Stage({ project, view, explored, onExplore }: { project: Project; view: View; explored: boolean; onExplore: () => void }) {
  const { laptop = [], phones = [], webPhone } = project.screens;
  const [cur, setCur] = useState(0); // phone screen in front
  const [shot, setShot] = useState(0); // laptop screen
  const [lpPage, setLpPage] = useState(0);
  const [lpPages, setLpPages] = useState(1);
  const [phPage, setPhPage] = useState(0);
  const [phPages, setPhPages] = useState(1);

  const step = (d: number) => {
    onExplore();
    setCur((c) => (c + d + phones.length) % phones.length);
    setPhPage(0);
  };
  // Tap the front screen: scroll down a screen; at the bottom, go to the next screen.
  const tapPhone = () => {
    onExplore();
    if (phPage < phPages - 1) setPhPage(phPage + 1);
    else if (phones.length > 1) step(1);
    else setPhPage(0);
  };
  const tapLaptop = () => {
    onExplore();
    if (lpPage < lpPages - 1) setLpPage(lpPage + 1);
    else if (laptop.length > 1) { setShot((shot + 1) % laptop.length); setLpPage(0); }
    else setLpPage(0);
  };

  const pageText = (p: number, n: number) => (n > 1 ? `Page ${p + 1} / ${n}` : "");
  const join = (...xs: string[]) => xs.filter(Boolean).join(" · ");
  const progress =
    view === "laptop"
      ? join(laptop.length > 1 ? `Screen ${shot + 1} / ${laptop.length}` : "", pageText(lpPage, lpPages))
      : join(phones.length > 1 ? `Screen ${cur + 1} / ${phones.length}` : "", pageText(phPage, phPages));

  // Only invite a tap where a tap shows something new.
  const laptopExplorable = laptop.length > 1 || lpPages > 1;
  const phoneExplorable = phones.length > 1 || phPages > 1;
  const explorable = view === "laptop" && laptop.length ? laptopExplorable : phoneExplorable;

  const hint = explorable ? (
    <span className={explored ? styles.hintCount : styles.hint} aria-live="polite">
      {!explored && <i className={styles.hintDot} aria-hidden="true" />}
      {explored ? progress : "Tap the screen to explore"}
    </span>
  ) : null;

  if (view === "laptop" && laptop.length) {
    // The leaning phone mirrors the first laptop screen (the site's landing page),
    // so it steps aside on later screens instead of covering them.
    const floating = phones.length && shot === 0 ? (
      <Phone
        src={phones[cur]}
        statusBar={webPhone}
        alt={`${project.title}: mobile screen ${cur + 1}`}
        page={phPage}
        onPages={setPhPages}
        onTap={phoneExplorable ? tapPhone : undefined}
        className={styles.floatingPhone}
      />
    ) : null;
    return (
      <>
        <div className={styles.laptopScene}>
          <span className={styles.ground} aria-hidden="true" />
          <Laptop
            shots={laptop}
            title={project.title}
            url={project.liveUrl || undefined}
            shot={shot}
            page={lpPage}
            onPages={setLpPages}
            onTap={laptopExplorable ? tapLaptop : undefined}
            onShot={(i) => { onExplore(); setShot(i); setLpPage(0); }}
          >
            {floating}
          </Laptop>
        </div>
        {hint}
      </>
    );
  }

  if (phones.length === 1) {
    return (
      <>
        <div className={`${styles.fan} ${styles.fan1}`}>
          <span className={styles.ground} aria-hidden="true" />
          <Phone src={phones[0]} statusBar={webPhone} alt={`${project.title}: mobile screen`} page={phPage} onPages={setPhPages} onTap={phoneExplorable ? tapPhone : undefined} />
        </div>
        {hint}
      </>
    );
  }

  return (
    <>
      <PhoneFan project={project} cur={cur} page={phPage} onPages={setPhPages} onTapFront={tapPhone} onStep={step} />
      {hint}
    </>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  // Start fetching screens a little before the section scrolls into view.
  const near = useInView(ref, { once: true, margin: "800px 0px" });
  const reduce = useReducedMotion();
  const narrow = useIsNarrow();

  const [filter, setFilter] = useState<Filter>("all");
  const list = useMemo(() => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.group === filter)), [filter]);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [explored, setExplored] = useState(false);
  const project = list[Math.min(index, list.length - 1)];

  // The device frame follows the visitor's screen: laptops see the laptop
  // mockup, phones see the phone mockup. Mobile-only apps always show phones.
  const hasLaptop = !!project.screens.laptop?.length;
  const hasPhone = !!project.screens.phones?.length;
  // App-first projects open on the phones; a switch shows their web admin on the laptop.
  const switchable = !!project.screens.appFirst && hasLaptop && hasPhone;
  const [picked, setPicked] = useState<{ id: string; view: View } | null>(null);
  const autoView: View = narrow || project.screens.appFirst ? (hasPhone ? "mobile" : "laptop") : hasLaptop ? "laptop" : "mobile";
  const view: View = switchable && picked?.id === project.id ? picked.view : autoView;
  const platform = project.platform ?? (project.inProgress
    ? "Mobile app · In development"
    : project.playStoreUrl
      ? hasLaptop || project.liveUrl ? "Android app · Web" : "Android app"
      : "Web platform · Responsive");

  const go = useCallback((delta: number) => {
    setDir(delta);
    setIndex((i) => (i + delta + list.length) % list.length);
  }, [list.length]);

  const select = (i: number) => {
    setDir(i > index ? 1 : -1);
    setIndex(i);
    // On a phone the project list sits below the details card, so the device
    // panel is off screen: bring it back into view to show the chosen project.
    const stage = stageRef.current;
    if (stage) {
      const r = stage.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) scrollToElement(stage, 84);
    }
  };

  const changeFilter = (f: Filter) => {
    setFilter(f);
    setIndex(0);
    setDir(1);
  };

  // Warm the cache for the next project so switching feels instant.
  useEffect(() => {
    const next = list[(index + 1) % list.length];
    // Only the first screen of each device; the rest load as visitors tap through.
    if (!near) return;
    [next.screens.laptop?.[0], next.screens.phones?.[0]].filter((x): x is Screen => !!x).map(firstPart).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [index, list, near]);

  const shippedCount = PROJECTS.filter((p) => !p.inProgress).length;
  const playCount = PROJECTS.filter((p) => p.playStoreUrl).length;
  const clientCount = new Set(PROJECTS.map((p) => p.client)).size;

  const slide = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40, scale: reduce ? 1 : 0.98 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40, scale: reduce ? 1 : 0.98 }),
  };

  return (
    <NearContext.Provider value={near}>
    <section id="projects" ref={ref} className={styles.projects}>
      {/* ── Header ── */}
      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className={styles.eyebrow}><span className={styles.shiny}>Selected work</span></p>
        <h2 className={styles.sectionTitle}>
          <BlurText text="Projects" />
        </h2>
        <p className={styles.lede}>
          <BlurText
            delay={0.2}
            text="Real products in daily use: apps on Google Play, a live store and event platforms built for companies, clients and communities."
          />
        </p>
        <dl className={styles.stats}>
          <div><dt><CountUp to={shippedCount} /></dt><dd>Products shipped</dd></div>
          <div><dt><CountUp to={playCount} /></dt><dd>Live on Google Play</dd></div>
          <div><dt><CountUp to={clientCount} /></dt><dd>Organisations</dd></div>
        </dl>
      </motion.header>

      {/* ── Filters ── */}
      <div className={styles.filters} role="tablist" aria-label="Filter projects">
        {PROJECT_GROUPS.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={filter === g.id}
            className={filter === g.id ? styles.filterActive : styles.filter}
            onClick={() => changeFilter(g.id)}
          >
            {g.label}
            <span className={styles.filterCount}>
              {g.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.group === g.id).length}
            </span>
          </button>
        ))}
      </div>

      {/* ── Showcase ── */}
      <motion.div
        className={styles.showcase}
        style={{ "--accent": project.accent } as CSSProperties}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          ref={stageRef}
          className={styles.stage}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) go(info.offset.x < 0 ? 1 : -1);
          }}
        >
          <div className={styles.stageGlow} aria-hidden="true" />
          <div className={styles.stageTop}>
            <span className={styles.counter}>
              <b>{pad(list.indexOf(project) + 1)}</b> / {pad(list.length)}
            </span>
            {switchable ? (
              <div className={styles.viewSwitch} role="group" aria-label="Choose what to show">
                <button aria-pressed={view === "mobile"} onClick={() => setPicked({ id: project.id, view: "mobile" })}>
                  <PhoneIcon /> App
                </button>
                <button aria-pressed={view === "laptop"} onClick={() => setPicked({ id: project.id, view: "laptop" })}>
                  <LaptopIcon /> Web admin
                </button>
              </div>
            ) : (
              <span className={styles.platformChip}>
                {view === "laptop" ? <LaptopIcon /> : <PhoneIcon />}
                {platform}
              </span>
            )}
          </div>

          <div
            className={styles.deviceArea}
            onPointerMove={(e) => {
              if (reduce || e.pointerType !== "mouse" || !tiltRef.current) return;
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width - 0.5;
              const y = (e.clientY - r.top) / r.height - 0.5;
              tiltRef.current.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
              tiltRef.current.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
            }}
            onPointerLeave={() => {
              tiltRef.current?.style.setProperty("--ry", "0deg");
              tiltRef.current?.style.setProperty("--rx", "0deg");
            }}
          >
            <div ref={tiltRef} className={styles.tilt}>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={`${project.id}-${view}`}
                className={styles.deviceInner}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Stage project={project} view={view} explored={explored} onExplore={() => setExplored(true)} />
              </motion.div>
            </AnimatePresence>
            </div>
          </div>

          {/* Phones: open the project right under the device, no scrolling to the details card. */}
          {narrow && (project.playStoreUrl || project.liveUrl || project.status) && (
            <div className={styles.quickActions}>
              {project.playStoreUrl ? (
                <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className={styles.quickPrimary}>
                  <PlayStoreIcon /> Get it on Google Play
                </a>
              ) : project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.quickPrimary}>
                  <ExternalIcon /> Open {hostOf(project.liveUrl)}
                </a>
              ) : (
                <span className={styles.quickStatus}>{project.status}</span>
              )}
              {project.playStoreUrl && project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.quickGhost} aria-label={`Open ${hostOf(project.liveUrl)}`}>
                  <ExternalIcon /> Web
                </a>
              )}
            </div>
          )}

          <div className={styles.stageNav}>
            <button className={styles.navBtn} onClick={() => go(-1)} aria-label="Previous project"><Chevron dir="left" /></button>
            <div className={styles.dots}>
              {list.map((p, i) => (
                <button
                  key={p.id}
                  className={p.id === project.id ? styles.dotActive : styles.dot}
                  onClick={() => select(i)}
                  aria-label={`Show ${p.title}`}
                  aria-current={p.id === project.id}
                />
              ))}
            </div>
            <button className={styles.navBtn} onClick={() => go(1)} aria-label="Next project"><Chevron dir="right" /></button>
          </div>
        </motion.div>

        {/* ── Details ── */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={project.id}
            className={`${styles.details} ${styles.spot}`}
            onPointerMove={trackSpotlight}
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.metaRow}>
              <span className={styles.clientChip}><i aria-hidden="true" />{project.client}</span>
              {project.badge && (
                <span className={project.inProgress ? styles.badgeLive : styles.badge}>
                  {project.inProgress && <i className={styles.liveDot} aria-hidden="true" />}
                  {project.badge}
                </span>
              )}
            </div>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.metaLine}>
              {project.category} <span aria-hidden="true">·</span> {project.role} <span aria-hidden="true">·</span> {project.year}
            </p>
            <p className={styles.desc}>{project.description}</p>

            {narrow && (
              <button
                className={styles.featuresToggle}
                onClick={() => setFeaturesOpen((o) => !o)}
                aria-expanded={featuresOpen}
              >
                Key features
                <span className={styles.featuresCount}>{project.highlights.length}</span>
                <span className={featuresOpen ? styles.caretOpen : styles.caret}><Chevron dir="down" /></span>
              </button>
            )}
            <AnimatePresence initial={false}>
              {(!narrow || featuresOpen) && (
                <motion.ul
                  className={styles.highlights}
                  initial={narrow ? { height: 0, opacity: 0 } : false}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {project.highlights.map((h) => (
                    <li key={h}><span className={styles.tick}><Check /></span>{h}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <div className={styles.techTags}>
              {project.tech.map((t) => <span key={t} className={styles.techTag}>{t}</span>)}
            </div>

            <div className={styles.actions}>
              {project.playStoreUrl && (
                <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                  <PlayStoreIcon /> Get it on Google Play
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={project.playStoreUrl ? styles.ghostBtn : styles.primaryBtn}>
                  <ExternalIcon /> {project.playStoreUrl ? "Web version" : "Visit live site"}
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.ghostBtn}>
                  <GithubIcon /> Source
                </a>
              )}
              {project.status && <span className={styles.statusPill}>{project.status}</span>}
            </div>
          </motion.article>
        </AnimatePresence>
      </motion.div>

      {/* ── Project rail ── */}
      <div className={styles.rail} role="tablist" aria-label="Projects">
        {list.map((p, i) => {
          const thumb = firstPart(p.screens.phones?.[0] ?? p.screens.laptop?.[0] ?? p.image);
          const active = p.id === project.id;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={active}
              className={`${active ? styles.railItemActive : styles.railItem} ${styles.spot}`}
              style={{ "--accent": p.accent } as CSSProperties}
              onClick={() => select(i)}
              onPointerMove={trackSpotlight}
            >
              <span className={styles.railThumb}>
                <img src={thumb} alt="" loading="lazy" decoding="async" />
              </span>
              <span className={styles.railText}>
                <span className={styles.railNum}>{pad(i + 1)}</span>
                <span className={styles.railTitle}>{p.title}</span>
                <span className={styles.railClient}>{p.client}</span>
              </span>
              {active && <motion.span layoutId="railActive" className={styles.railBar} transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            </button>
          );
        })}
      </div>

      <button className={styles.arrowBtn} onClick={() => scrollToSection("certificates")} aria-label="Scroll to Certificates">
        <img src="/assets/arrow.webp" alt="" className={styles.arrowImg} />
      </button>
    </section>
    </NearContext.Provider>
  );
}
