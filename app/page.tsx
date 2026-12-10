"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { categories, words, type Word } from "./words";

type Stats = Record<string, { seen: number[]; correct: number; answers: number }>;
type Round = { deck: Word[]; index: number; choices: string[]; selected: string | null; score: number };
type IconName = "arrow" | "back" | "book" | "grid" | "chart" | "check" | "close" | "shuffle" | "bank" | "coin" | "globe";
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    back: <path d="M19 12H5m5-5-5 5 5 5" />,
    book: <><path d="M12 5v15M3 4c4-1 6 0 9 2 3-2 5-3 9-2v15c-4-1-6 0-9 2-3-2-5-3-9-2Z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
    chart: <><path d="M4 19h16M7 15v-4m5 4V5m5 10V8" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    shuffle: <><path d="m3 6 3 0c5 0 7 12 12 12h3m-4-4 4 4-4 3M3 18h3c2 0 4-3 5-5m3-5c1-1 2-2 4-2h3m-4-3 4 3-4 4" /></>,
    bank: <><path d="m3 8 9-5 9 5H3Zm2 3v6m7-6v6m7-6v6M3 21h18M4 18h16" /></>,
    coin: <><circle cx="12" cy="12" r="9" /><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function shuffle<T,>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
}
function options(word: Word) {
  const pool = [...new Set(words.filter(w => w.category === word.category && w.mn !== word.mn).map(w => w.mn))];
  return shuffle([word.mn, ...shuffle(pool).slice(0, 3)]);
}
const categoryIcons: IconName[] = ["coin", "bank", "globe", "chart"];
export default function Home() {
  const correctSound = useRef<HTMLAudioElement>(null);
  const wrongSound = useRef<HTMLAudioElement>(null);
  const welcomeDialog = useRef<HTMLDialogElement>(null);
  const qrDialog = useRef<HTMLDialogElement>(null);
  const qrPreviousOverflow = useRef("");
  function showQr() {
    const dialog = qrDialog.current;
    if (!dialog || dialog.open) return;
    qrPreviousOverflow.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  const previousOverflow = useRef("");
  const [view, setView] = useState<"home" | "words" | "stats">("home");
  const [stats, setStats] = useState<Stats>({});
  const [active, setActive] = useState<number | null>(null);
  const [round, setRound] = useState<Round | null>(null);
  const [complete, setComplete] = useState(false);
  const [streak, setStreak] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(0);
  const [storageNotice, setStorageNotice] = useState(false);
  function showWelcome() {
    const dialog = welcomeDialog.current;
    if (!dialog || dialog.open) return;
    previousOverflow.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  function dismissWelcome() {
    document.body.style.overflow = previousOverflow.current;
    try { localStorage.setItem("twogo-welcome-v1", "seen"); } catch { /* Welcome remains usable without storage. */ }
  }
  useEffect(() => {
    const dialog = welcomeDialog.current;
    const frame = requestAnimationFrame(() => {
      try { if (localStorage.getItem("twogo-welcome-v1") === "seen") return; } catch { /* Show the welcome when storage is unavailable. */ }
      showWelcome();
    });
    return () => {
      cancelAnimationFrame(frame);
      if (dialog?.open) document.body.style.overflow = previousOverflow.current;
    };
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("memo-fin122-v1") || "{}");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        const safe: Stats = {};
        for (const cat of categories) {
          const s = saved[cat.id];
          if (s && Array.isArray(s.seen) && s.seen.every((n: unknown) => Number.isInteger(n)) && Number.isInteger(s.correct) && Number.isInteger(s.answers) && s.correct >= 0 && s.answers >= s.correct) safe[cat.id] = { seen: [...new Set<number>(s.seen)].filter(id => words.some(w => w.id === id && w.category === cat.id)), correct: s.correct, answers: s.answers };
        }
        setStats(safe);
      }
    } catch { setStorageNotice(true); }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const seen = Object.values(stats).reduce((n, s) => n + s.seen.length, 0);
  const answers = Object.values(stats).reduce((n, s) => n + s.answers, 0);
  const correct = Object.values(stats).reduce((n, s) => n + s.correct, 0);
  const accuracy = answers ? Math.round(correct / answers * 100) : 0;
  function start(category: number) {
    const deck = shuffle(words.filter(w => w.category === category));
    setActive(category); setComplete(false); setStreak(0);
    setRound({ deck, index: 0, choices: options(deck[0]), selected: null, score: 0 });
    window.scrollTo({ top: 0 });
  }
  function answer(choice: string) {
    if (!round || round.selected !== null || active === null) return;
    const word = round.deck[round.index];
    const right = choice === word.mn;
    setStreak(previous => right ? previous + 1 : 0);
    for (const audio of [correctSound.current, wrongSound.current]) {
      if (audio) { audio.pause(); audio.currentTime = 0; }
    }
    const sound = right ? correctSound.current : wrongSound.current;
    if (sound) { sound.volume = 0.65; void sound.play().catch(() => {}); }
    setRound({ ...round, selected: choice, score: round.score + Number(right) });
    const prev = stats[active] || { seen: [], correct: 0, answers: 0 };
    const next = { ...stats, [active]: { seen: [...new Set([...prev.seen, word.id])], correct: prev.correct + Number(right), answers: prev.answers + 1 } };
    setStats(next);
    try { localStorage.setItem("memo-fin122-v1", JSON.stringify(next)); } catch { setStorageNotice(true); }
  }
  function next() {
    if (!round) return;
    if (round.index + 1 === round.deck.length) { setComplete(true); return; }
    const index = round.index + 1;
    setRound({ ...round, index, choices: options(round.deck[index]), selected: null });
  }
  function leave() { setRound(null); setActive(null); setComplete(false); }
  const category = categories.find(c => c.id === active);
  const word = round?.deck[round.index];
  const filtered = words.filter(w => (!filter || w.category === filter) && `${w.en} ${w.mn}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));

  return <div className={`app-shell${round ? " is-playing" : ""}`}>
    <dialog ref={welcomeDialog} className="welcome-dialog" aria-labelledby="welcome-title" aria-describedby="welcome-description" onClose={dismissWelcome} onClick={event => { if (event.target === event.currentTarget) welcomeDialog.current?.close(); }}>
      <div className="welcome-content">
        <button className="welcome-close" aria-label="Мэндчилгээг хаах" onClick={() => welcomeDialog.current?.close()}><Icon name="close" size={18} /></button>
        <div className="welcome-art" aria-hidden="true"><span className="welcome-logo"><b>TWO</b><b>GO</b></span><span className="welcome-note">a little thing,<br />made for you.</span></div>
        <h2 id="welcome-title">Сайн уу,<br />тавтай морил!</h2>
        <p id="welcome-description">Үгээ цээжлэхэд чинь жаахан ч гэсэн тус болоосой гээд энэ жижиг сайтыг хийлээ.</p>
        <p className="welcome-wish">Үгээ сайн цээжлээрэй.<br />Шалгалтад нь амжилт!</p>
        <a className="welcome-instagram" href="https://www.instagram.com/two_go_11/" target="_blank" rel="noopener noreferrer" aria-label="two_go_11 Instagram"><span className="author-monogram">TG</span><span><strong>@two_go_11</strong><small>Сайтыг хийсэн хүн нь би.</small></span><Icon name="arrow" size={18} /></a>
        <button className="primary welcome-start" autoFocus onClick={() => welcomeDialog.current?.close()}>За, эхэлцгээе!<Icon name="arrow" size={18} /></button>
      </div>
    </dialog>
    <dialog ref={qrDialog} className="welcome-dialog qr-dialog" aria-labelledby="qr-title" onClose={() => { document.body.style.overflow = qrPreviousOverflow.current; }} onClick={event => { if (event.target === event.currentTarget) qrDialog.current?.close(); }}>
      <div className="welcome-content qr-content">
        <button className="welcome-close" aria-label="QR кодыг хаах" autoFocus onClick={() => qrDialog.current?.close()}><Icon name="close" size={18} /></button>
        <h2 id="qr-title">QR код</h2>
        <Image className="qr-image" src="/images/flashcard-qr.png" width={888} height={888} unoptimized alt="Flashcard FIN122 сайтыг нээх QR код" />
      </div>
    </dialog>
    <audio ref={correctSound} src="/sounds/correct.wav" preload="auto" />
    <audio ref={wrongSound} src="/sounds/wrong.wav" preload="auto" />
    <header className="app-header"><button className="brand" onClick={() => { leave(); setView("home"); }} aria-label="TWOGO нүүр"><span className="brand-word"><span>TWO</span><span>GO</span></span></button><span className="course-chip">FIN122 <span /> Flashcards</span></header>
    {round && category && word ? <main className="play-main">
      <div className="play-top"><button className="round-button" onClick={leave} aria-label="Сэдвүүд рүү буцах"><Icon name="back" /></button><span>{category.short}</span><span className="question-count">{complete ? round.deck.length : round.index + 1}<span> / {round.deck.length}</span></span></div>
      <div className="progress-track"><span style={{ width: `${(round.index + Number(round.selected !== null)) / round.deck.length * 100}%` }} /></div>
      {complete ? <section className="result"><span className="result-icon"><Icon name="check" size={32} /></span><h1>Нэг сэдэв, нэг алхам урагш.</h1><p>{category.name}</p><div className="result-score">{round.score}<span> / {round.deck.length}</span></div><p>үгийг зөв таалаа · {Math.round(round.score / round.deck.length * 100)}%</p><button className="primary" onClick={() => start(category.id)}>Дахин тоглох <Icon name="shuffle" /></button><button className="text-button" onClick={leave}>Бусад сэдвийг үзэх <Icon name="arrow" /></button></section> : <>
        <div className="question-heading"><h1>Энэ үгийг мэдэх үү?</h1><p>Зөв монгол орчуулгыг сонгоорой.</p><span className="session-mark" aria-label={`${round.score} зөв хариулт`}><Icon name="check" size={13} />{round.score}</span></div>
        <div className="flashcard-stack" key={word.id}><section className={`word-card tone-${category.id}${round.selected === word.mn ? " word-known" : ""}`}><div className="word-card-top"><span>ENGLISH</span><span className="card-id">#{String(word.id).padStart(3, "0")}</span></div><h2 lang="en">{word.en}</h2><div className="word-card-bottom"><span className={round.selected === word.mn ? "known-stamp" : ""}>{round.selected === word.mn ? <><Icon name="check" size={12} />Мэдлээ!</> : "FIN122"}</span><span>Англи → Монгол</span></div>{round.selected === word.mn && <span className="answer-spark" aria-hidden="true"><i /><i /><i /><i /><i /></span>}</section></div>
        <div className="answer-list" aria-label="Хариултын сонголтууд">{round.choices.map((choice, i) => {
          const revealed = round.selected !== null;
          const isCorrect = revealed && choice === word.mn;
          const isWrong = revealed && round.selected === choice && choice !== word.mn;
          return <button key={choice} disabled={revealed} className={`answer ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`} onClick={() => answer(choice)}><span className="answer-letter">{"ABCD"[i]}</span><span>{choice}</span>{isCorrect ? <Icon name="check" /> : isWrong ? <Icon name="close" /> : null}</button>;
        })}</div>
        <div className="answer-footer" aria-live="polite">{round.selected !== null ? <><p className={round.selected === word.mn ? "success-text" : ""}>{round.selected === word.mn ? streak >= 2 ? `${streak} дараалан зөв! Эрчээ хадгалаарай.` : "Яг зөв! Нэг үг өөрийн боллоо." : `Зөв хариулт: ${word.mn}`}</p><button className="primary" onClick={next}>{round.index + 1 === round.deck.length ? "Үр дүнг харах" : "Дараагийн үг"}<Icon name="arrow" /></button></> : <p className="quiet-hint"><span className="hint-dots" aria-hidden="true"><i /><i /><i /></span>Яарах хэрэггүй. Бодоод сонгоорой.</p>}</div>
      </>}
    </main> : <main className="home-main">
      {view === "home" ? <>
        <section className="welcome"><h1>Бага багаар.<br /><span>Баттай цээжил.</span></h1><p>Санхүүгийн үгсээ тоглонгоо өөрийн болго.</p></section>
        <section className="study-card"><div className="study-card-top"><span><span className="live-dot" />Таны суралцах аялал</span><Icon name="book" /></div><div className="study-card-title"><div><strong>{seen}<span> / 238</span></strong><p>үзсэн нэр томьёо</p></div><span className="little-deck" aria-hidden="true"><i /><i /><i><b>Aa</b><span>үг бүр нэг алхам</span></i></span></div><div className="study-track"><span style={{ width: `${seen / 238 * 100}%` }} /></div><div className="study-card-bottom"><span>Өдөр бүр нэг алхам урагш.</span><span>{Math.round(seen / 238 * 100)}% · 4 сэдэв</span></div></section>
        <section className="topics"><div className="section-heading"><h2>Юунаас эхлэх вэ?</h2><span>Сэдвээ сонгоорой</span></div><div className="topic-list">{categories.map((c, i) => {
          const count = words.filter(w => w.category === c.id).length;
          const visited = stats[c.id]?.seen.length || 0;
          return <button className="topic" key={c.id} onClick={() => start(c.id)}><span className={`topic-icon tone-${c.id}`}><Icon name={categoryIcons[i]} size={23} /></span><span className="topic-copy"><strong>{c.name}</strong><span>Сэдэв {c.topics}<i />{count} үг{visited > 0 ? ` · ${visited} үзсэн` : ""}</span></span><span className="topic-arrow"><Icon name="arrow" size={18} /></span></button>;
        })}</div></section>
        <div className="small-note"><Icon name="shuffle" size={16} /><p>Нэг үг. Дөрвөн сонголт. Шинэ мэдлэг.</p></div>
      </> : view === "words" ? <section className="library"><h1>Таны үгийн сан.</h1><p className="subtitle">238 нэр томьёо, нэг дор.</p><label className="search-label">Нэр томьёо хайх<input type="search" placeholder="Англи эсвэл монгол үг…" value={search} onChange={e => setSearch(e.target.value)} /></label><label className="select-label">Сэдэв<select value={filter} onChange={e => setFilter(Number(e.target.value))}><option value={0}>Бүх сэдэв</option>{categories.map(c => <option value={c.id} key={c.id}>{c.name}</option>)}</select></label><p className="word-count">{filtered.length} нэр томьёо</p><div className="vocabulary">{filtered.map(w => <article key={w.id}><span lang="en">{w.en}</span><p>{w.mn}</p></article>)}</div>{filtered.length === 0 && <p className="empty">Үг олдсонгүй. Өөр үгээр хайгаарай.</p>}</section> : <section className="stats-page"><h1>Таны ахиц.</h1><p className="subtitle">Жижиг алхам бүр тооцогдоно.</p><div className="stats-summary"><div><strong>{seen}</strong><span>үзсэн үг</span></div><div><strong>{answers ? `${accuracy}%` : "—"}</strong><span>зөв хариулт</span></div><div><strong>{answers}</strong><span>нийт оролдлого</span></div></div><h2>Сэдэв бүрээр</h2>{categories.map(c => { const s = stats[c.id]; const count = words.filter(w => w.category === c.id).length; return <article className="category-stat" key={c.id}><div><h3>{c.name}</h3><span>{s?.seen.length || 0} / {count}</span></div><div className="progress-track"><span style={{ width: `${(s?.seen.length || 0) / count * 100}%` }} /></div><button className="text-button" onClick={() => start(c.id)}>Давтаж тоглох<Icon name="arrow" size={16} /></button></article>; })}{answers === 0 && <p className="quiet-hint">Эхний сэдвээ тоглоод ахицаа хараарай.</p>}</section>}
    </main>}
    <footer className="creator-credit"><a href="https://www.instagram.com/two_go_11/" target="_blank" rel="noopener noreferrer" aria-label="Бүтээсэн two_go_11 — Instagram">made by <strong>@two_go_11</strong><Icon name="arrow" size={13} /></a><div className="footer-actions"><button className="welcome-reopen" onClick={showWelcome}>Мэндчилгээ</button><button className="welcome-reopen" aria-haspopup="dialog" onClick={showQr}>QR</button></div></footer>
    {storageNotice && <p className="storage-notice" role="status">Ахиц энэ хөтөч дээр хадгалагдахгүй байна. Тоглож болно.</p>}
    {!round && <nav className="bottom-nav" aria-label="Үндсэн цэс">{([ ["home", "grid", "Сэдвүүд"], ["words", "book", "Үгийн сан"], ["stats", "chart", "Миний ахиц"] ] as const).map(([id, icon, label]) => <button key={id} className={view === id ? "active" : ""} aria-current={view === id ? "page" : undefined} onClick={() => { setView(id); window.scrollTo({ top: 0 }); }}><Icon name={icon} size={21} /><span>{label}</span></button>)}</nav>}
  </div>;
}

