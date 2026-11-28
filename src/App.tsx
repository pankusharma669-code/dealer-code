import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CATEGORY_META,
  DAILY_TIP,
  TECHNIQUE_META,
  TRICKS,
  type Category,
  type Technique,
  type TrickCard,
} from "./data/tricks";

type Tab = "home" | "explore" | "quiz" | "methods";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const ALL_CATEGORIES = Object.keys(CATEGORY_META) as Category[];

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator &&
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

function isIos(): boolean {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeOptions(card: TrickCard): string[] {
  const sameCat = TRICKS.filter(
    (t) => t.id !== card.id && t.category === card.category,
  ).map((t) => t.answer);
  const others = TRICKS.filter(
    (t) => t.id !== card.id && t.category !== card.category,
  ).map((t) => t.answer);
  const pool = [...sameCat, ...others].filter(
    (a, i, all) => all.indexOf(a) === i && a !== card.answer,
  );
  return shuffle([card.answer, ...pool.slice(0, 3)]);
}

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [category, setCategory] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<TrickCard | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    setInstalled(isStandalone());
    const onBip = (e: Event) => {
      e.preventDefault();
      deferredPrompt.current = e as BeforeInstallPromptEvent;
      setCanInstall(true);
    };
    const onInstalled = () => {
      setInstalled(true);
      setCanInstall(false);
      deferredPrompt.current = null;
    };
    window.addEventListener("beforeinstallprompt", onBip);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBip);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const filtered = useMemo(() => {
    if (category === "all") return TRICKS;
    return TRICKS.filter((t) => t.category === category);
  }, [category]);

  const openTrick = (card: TrickCard) => {
    setSelected(card);
    setRevealed(false);
  };

  const goTab = (next: Tab) => {
    setSelected(null);
    setTab(next);
  };

  const installOnPhone = async () => {
    if (deferredPrompt.current) {
      await deferredPrompt.current.prompt();
      const choice = await deferredPrompt.current.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setCanInstall(false);
      }
      deferredPrompt.current = null;
      return;
    }
    if (isIos()) {
      setShowIosHelp(true);
      return;
    }
    setShowIosHelp(true);
  };

  return (
    <div className="app-shell">
      <div className="app-scroll">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <TrickDetail
                card={selected}
                revealed={revealed}
                onReveal={() => setRevealed(true)}
                onBack={() => setSelected(null)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {tab === "home" && (
                <Home
                  onExplore={() => goTab("explore")}
                  onQuiz={() => goTab("quiz")}
                  onOpen={openTrick}
                  installed={installed}
                  canInstall={canInstall || isIos()}
                  onInstall={installOnPhone}
                  showIosHelp={showIosHelp}
                  onCloseIosHelp={() => setShowIosHelp(false)}
                />
              )}
              {tab === "explore" && (
                <Explore
                  category={category}
                  setCategory={setCategory}
                  items={filtered}
                  onOpen={openTrick}
                />
              )}
              {tab === "quiz" && <Quiz />}
              {tab === "methods" && <Methods />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!selected && (
        <nav className="bottom-nav" aria-label="Main">
          <NavButton
            active={tab === "home"}
            icon="✦"
            label="Home"
            onClick={() => goTab("home")}
          />
          <NavButton
            active={tab === "explore"}
            icon="◎"
            label="Tricks"
            onClick={() => goTab("explore")}
          />
          <NavButton
            active={tab === "quiz"}
            icon="⚡"
            label="Quiz"
            onClick={() => goTab("quiz")}
          />
          <NavButton
            active={tab === "methods"}
            icon="◈"
            label="Methods"
            onClick={() => goTab("methods")}
          />
        </nav>
      )}
    </div>
  );
}

function NavButton({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`nav-btn${active ? " active" : ""}`}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      <span className="icon">{icon}</span>
      {label}
    </button>
  );
}

function Home({
  onExplore,
  onQuiz,
  onOpen,
  installed,
  canInstall,
  onInstall,
  showIosHelp,
  onCloseIosHelp,
}: {
  onExplore: () => void;
  onQuiz: () => void;
  onOpen: (card: TrickCard) => void;
  installed: boolean;
  canInstall: boolean;
  onInstall: () => void;
  showIosHelp: boolean;
  onCloseIosHelp: () => void;
}) {
  const featured = TRICKS.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="hero-orb" aria-hidden />
        <motion.h1
          className="brand"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Yaad<em>Lab</em>
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45 }}
        >
          GK ko rote nahi — chipkao.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.45 }}
        >
          Stories, rhymes, aur visual hooks se GK yaad rakho — boring lists
          nahi.
        </motion.p>
        <motion.div
          className="cta-row"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.4 }}
        >
          {!installed && (
            <button type="button" className="btn btn-accent" onClick={onInstall}>
              Phone pe Install
            </button>
          )}
          <button type="button" className="btn btn-primary" onClick={onExplore}>
            Tricks dekho
          </button>
          <button type="button" className="btn btn-ghost" onClick={onQuiz}>
            Quiz khelo
          </button>
        </motion.div>
        {!installed && canInstall && (
          <p className="install-hint">
            Home screen pe icon lagaao — WhatsApp jaisa khulega.
          </p>
        )}
        {installed && (
          <p className="install-hint done">Phone pe install ho chuka hai ✓</p>
        )}
      </section>

      {showIosHelp && (
        <div className="install-sheet" role="dialog" aria-label="Install help">
          <h3>Phone pe install kaise karein</h3>
          <ol>
            <li>
              <strong>iPhone:</strong> Safari Share (□↑) →{" "}
              <em>Add to Home Screen</em>
            </li>
            <li>
              <strong>Android:</strong> Chrome menu (⋮) →{" "}
              <em>Install app</em> / <em>Add to Home screen</em>
            </li>
          </ol>
          <button type="button" className="btn btn-primary" onClick={onCloseIosHelp}>
            Samajh gaya
          </button>
        </div>
      )}

      <div className="tip-banner">
        <div className="label">Aaj ka memory rule</div>
        <p>{DAILY_TIP}</p>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <h3>Warm-up tricks</h3>
            <p>3 quick hooks — pehle yahi try karo</p>
          </div>
        </div>
        <div className="trick-list">
          {featured.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <TrickRow card={card} onOpen={onOpen} />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function Explore({
  category,
  setCategory,
  items,
  onOpen,
}: {
  category: Category | "all";
  setCategory: (c: Category | "all") => void;
  items: TrickCard[];
  onOpen: (card: TrickCard) => void;
}) {
  return (
    <>
      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-head">
          <div>
            <h3>Trick vault</h3>
            <p>{items.length} memory hacks ready</p>
          </div>
        </div>

        <div className="chip-row" role="tablist" aria-label="Categories">
          <button
            type="button"
            className={`chip${category === "all" ? " active" : ""}`}
            onClick={() => setCategory("all")}
          >
            Sab
          </button>
          {ALL_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${category === c ? " active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {CATEGORY_META[c].hindi}
            </button>
          ))}
        </div>
      </div>

      <section className="section" style={{ marginTop: 16 }}>
        <div className="trick-list">
          {items.map((card) => (
            <TrickRow key={card.id} card={card} onOpen={onOpen} />
          ))}
          {items.length === 0 && (
            <div className="empty">Is category mein abhi trick nahi.</div>
          )}
        </div>
      </section>
    </>
  );
}

function TrickRow({
  card,
  onOpen,
}: {
  card: TrickCard;
  onOpen: (card: TrickCard) => void;
}) {
  const tech = TECHNIQUE_META[card.technique];
  const cat = CATEGORY_META[card.category];

  return (
    <button type="button" className="trick-item" onClick={() => onOpen(card)}>
      <div className="trick-top">
        <span className="badge" style={{ background: `${cat.accent}22`, color: cat.accent }}>
          {cat.hindi}
        </span>
        <span className="cue" aria-hidden>
          {card.emojiCue}
        </span>
      </div>
      <h4>{card.question}</h4>
      <p className="hook">
        <span className="badge tech">{tech.hindi}</span> {card.hook}
      </p>
    </button>
  );
}

function TrickDetail({
  card,
  revealed,
  onReveal,
  onBack,
}: {
  card: TrickCard;
  revealed: boolean;
  onReveal: () => void;
  onBack: () => void;
}) {
  const tech = TECHNIQUE_META[card.technique];
  const cat = CATEGORY_META[card.category];

  return (
    <div>
      <button type="button" className="detail-back" onClick={onBack}>
        ← Wapas
      </button>
      <div className="detail-panel">
        <div className="emoji" aria-hidden>
          {card.emojiCue}
        </div>
        <div className="trick-top" style={{ marginBottom: 12 }}>
          <span className="badge" style={{ background: `${cat.accent}22`, color: cat.accent }}>
            {cat.label}
          </span>
          <span className="badge tech">{tech.label}</span>
        </div>
        <h2 className="q">{card.question}</h2>
        <div className="answer-pill">{card.answer}</div>

        {!revealed ? (
          <button type="button" className="btn btn-primary" onClick={onReveal}>
            Trick unlock karo
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="reveal-box">
              <h5>Memory trick</h5>
              <p>{card.trick}</p>
            </div>
            <div className="remember-line">Chipkaao: {card.remember}</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Methods() {
  return (
    <section className="section" style={{ marginTop: 8 }}>
      <div className="section-head">
        <div>
          <h3>6 memory weapons</h3>
          <p>Har trick inhi methods pe chalti hai</p>
        </div>
      </div>
      <div className="tech-grid">
        {(Object.keys(TECHNIQUE_META) as Technique[]).map((key, i) => {
          const meta = TECHNIQUE_META[key];
          return (
            <motion.div
              key={key}
              className="tech-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <h4>
                <span className="dot" style={{ background: meta.color }} />
                {meta.label}
              </h4>
              <p className="hindi">{meta.hindi}</p>
              <p>{meta.tip}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Quiz() {
  const [round, setRound] = useState(0);
  const deck = useMemo(() => shuffle(TRICKS).slice(0, 6), [round]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [done, setDone] = useState(false);
  const options = useMemo(() => deck.map((c) => makeOptions(c)), [deck]);

  const card = deck[index];
  const progress = done ? 100 : (index / deck.length) * 100;

  const choose = (answer: string) => {
    if (picked || !card) return;
    setPicked(answer);
    if (answer === card.answer) setScore((s) => s + 1);
    window.setTimeout(() => {
      if (index + 1 >= deck.length) {
        setDone(true);
      } else {
        setIndex((i) => i + 1);
        setPicked(null);
        setShowHint(false);
      }
    }, 750);
  };

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setShowHint(false);
    setDone(false);
  };

  if (done) {
    return (
      <div className="quiz-stage">
        <div className="score-board">
          <div className="label" style={{ color: "var(--muted)", fontWeight: 800 }}>
            Quiz complete
          </div>
          <div className="big">
            {score}/{deck.length}
          </div>
          <p>
            {score >= 5
              ? "Dimag on fire — tricks chipak gaye!"
              : score >= 3
                ? "Achha start. Hint wale tricks dobara dekho."
                : "Koi baat nahi — pehle tricks padho, phir quiz."}
          </p>
          <button type="button" className="btn btn-primary" onClick={restart}>
            Phir se khelo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-stage">
      <div className="section-head">
        <div>
          <h3>Speed quiz</h3>
          <p>Pehle hook socho, phir answer dabao</p>
        </div>
      </div>
      <div className="progress" aria-hidden>
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="quiz-card">
        <div className="meta">
          <span>
            Q{index + 1}/{deck.length}
          </span>
          <span>{CATEGORY_META[card.category].hindi}</span>
        </div>
        <h3>{card.question}</h3>
        <button
          type="button"
          className="hint-btn"
          onClick={() => setShowHint(true)}
        >
          {showHint ? `Hint: ${card.hook}` : "Hint chahiye?"}
        </button>
        <div className="options">
          {options[index].map((opt) => {
            let cls = "option";
            if (picked) {
              if (opt === card.answer) cls += " correct";
              else if (opt === picked) cls += " wrong";
            }
            return (
              <button
                key={opt}
                type="button"
                className={cls}
                onClick={() => choose(opt)}
                disabled={Boolean(picked)}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
