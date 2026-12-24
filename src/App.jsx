import { useEffect, useRef, useState } from "react";

const BRAND = "Saqlain LIMSA AQSA";

// Change names, prices, notes and colors here
const PERFUMES = [
  { name: "Natural Oud Saqlain Perfumes", line: "Deep, smoky and royal.", price: "PKR 8,500",
    notes: ["Saffron", "Agarwood", "Leather"], bg: "#1f120c", glow: "#c8862f", liquid: "#7a3d12", radius: "18px" },
  { name: "Aqsa Rose", line: "Fresh petals after evening rain.", price: "PKR 7,200",
    notes: ["Pink pepper", "Taif rose", "White musk"], bg: "#3b0a22", glow: "#f08aaa", liquid: "#c23b68", radius: "90px 90px 28px 28px" },
  { name: "Limsa Ocean", line: "Cool air from an open coast.", price: "PKR 6,800",
    notes: ["Bergamot", "Sea salt", "Cedar"], bg: "#052b36", glow: "#5fd4d0", liquid: "#12808c", radius: "50%" },
  { name: "Amber Noor", line: "Warm light that stays on the skin.", price: "PKR 7,900",
    notes: ["Mandarin", "Amber", "Vanilla"], bg: "#2a1245", glow: "#e7c36a", liquid: "#b07a1e", radius: "8px 70px" },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap');
html{scroll-behavior:smooth}
.zl{font-family:Jost,sans-serif}
.serif{font-family:'Cormorant Garamond',serif}
.curtain{transition:transform 1.2s cubic-bezier(.77,0,.18,1)}
.bottle{transition:transform .6s,filter .6s;animation:float 6s ease-in-out infinite}
.stage:hover .bottle,.stage:focus .bottle{transform:scale(1.08) rotate(-4deg);filter:brightness(1.2)}
.mist,.notes{opacity:0;transition:opacity .6s,transform .6s;transform:translateY(16px)}
.stage:hover .mist,.stage:focus .mist,.stage:hover .notes,.stage:focus .notes{opacity:1;transform:none}
.btn{border:1px solid currentColor;transition:background .3s,color .3s}
.btn:hover{background:#fff;color:#111}
.spark{animation:burst 1.8s ease-out forwards}
@keyframes float{50%{translate:0 -14px}}
@keyframes burst{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--x),var(--y)) scale(0);opacity:0}}
@media (hover:none){.notes{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.bottle,.spark{animation:none}.spark{display:none}}
`;

function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (n < 100) { const t = setTimeout(() => setN(n + 2), 50); return () => clearTimeout(t); }
    setOpen(true);
    const t = setTimeout(onDone, 1900);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="fixed inset-0 z-50 overflow-hidden" style={{ color: "#e7c36a" }}>
      {[0, 1].map(i => (
        <div key={i} className="curtain absolute top-0 bottom-0 w-1/2"
          style={{ background: "#0f0a14", left: i ? "50%" : 0, transform: open ? `translateX(${i ? 101 : -101}%)` : "none" }} />
      ))}
      {!open && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="serif text-4xl md:text-6xl">{BRAND}</h1>
          <p className="mt-2 text-lg font-light">Perfumes</p>
          <div className="mt-10 w-56 h-px bg-gray-700"><div className="h-px" style={{ width: `${n}%`, background: "#e7c36a" }} /></div>
          <p className="mt-3 text-sm">{n}%</p>
        </div>
      )}
      {open && Array.from({ length: 50 }, (_, i) => (
        <span key={i} className="spark absolute rounded-full w-2 h-2"
          style={{ left: "50%", top: "50%", background: PERFUMES[i % 4].glow,
            "--x": `${Math.cos(i * 2.4) * (15 + (i % 7) * 6)}vw`, "--y": `${Math.sin(i * 2.4) * (15 + (i % 7) * 6)}vh` }} />
      ))}
    </div>
  );
}

function Bottle({ p }) {
  return (
    <div className="bottle relative flex flex-col items-center">
      <div className="w-16 h-14 rounded-t-lg" style={{ background: "linear-gradient(90deg,#8a6a25,#fbe7a8,#8a6a25)" }} />
      <div className="w-8 h-5" style={{ background: "#c9a551" }} />
      <div className="relative w-52 h-64 overflow-hidden border-2"
        style={{ borderRadius: p.radius, borderColor: "rgba(255,255,255,.4)", boxShadow: `0 30px 80px ${p.glow}66, inset 0 0 30px rgba(255,255,255,.35)` }}>
        <div className="absolute bottom-0 w-full" style={{ height: "75%", background: `linear-gradient(${p.glow},${p.liquid})` }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="serif text-center text-2xl text-white px-4">{p.name}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [bag, setBag] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { threshold: 0.5 }
    );
    refs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = i => refs.current[i].scrollIntoView({ behavior: "smooth" });
  const theme = PERFUMES[active];

  return (
    <div className="zl text-white" style={{ background: theme.bg, transition: "background 1s" }}>
      <style>{CSS}</style>
      {!ready && <Loader onDone={() => setReady(true)} />}

      <header className="fixed top-0 inset-x-0 z-40 flex justify-between items-center px-6 py-4" style={{ background: theme.bg }}>
        <span className="serif text-2xl" style={{ color: theme.glow }}>{BRAND}</span>
        <span className="text-sm">Bag ({bag})</span>
      </header>

      <nav className="fixed right-4 top-1/2 z-40 flex flex-col gap-3">
        {PERFUMES.map((p, i) => (
          <button key={p.name} aria-label={`Show ${p.name}`} onClick={() => go(i)}
            className="w-3 h-3 rounded-full border border-white" style={{ background: i === active ? p.glow : "transparent" }} />
        ))}
      </nav>

      {PERFUMES.map((p, i) => (
        <section key={p.name} data-i={i} ref={el => (refs.current[i] = el)}
          className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 md:gap-24 px-8 py-24"
          style={{ background: `radial-gradient(circle at 50% 45%, ${p.liquid}55, transparent 65%)` }}>
          <div tabIndex={0} className={`stage relative flex flex-col items-center cursor-pointer outline-none ${i % 2 ? "md:order-2" : ""}`}>
            <div className="mist absolute -top-6 w-72 h-32 rounded-full blur-3xl" style={{ background: p.glow }} />
            <Bottle p={p} />
            <ul className="notes mt-6 flex gap-4 text-sm" style={{ color: p.glow }}>
              {p.notes.map(x => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="max-w-md text-center md:text-left">
            <h2 className="serif text-5xl md:text-7xl">{p.name}</h2>
            <p className="mt-4 text-xl font-light">{p.line}</p>
            <p className="mt-6 text-2xl" style={{ color: p.glow }}>{p.price}</p>
            <button className="btn mt-8 px-8 py-3 rounded-full" onClick={() => setBag(bag + 1)}>Add to bag</button>
          </div>
        </section>
      ))}

      <footer className="text-center py-12 px-6">
        <p className="serif text-3xl">{BRAND} Perfumes</p>
        <p className="mt-2 font-light">Crafted to be remembered.</p>
      </footer>
    </div>
  );
}
