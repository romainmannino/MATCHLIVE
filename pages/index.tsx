import Head from 'next/head';
import { useEffect, useMemo, useRef, useState } from 'react';

type Visitor = {
  id: string;
  country: string;
  city: string;
  lat: number;
  lng: number;
  glow: number;
  delay: number;
  size: number;
  isUser?: boolean;
};

const simulatedVisitors: Visitor[] = [
  { id: 'nyc', country: 'États-Unis', city: 'New York', lat: 40.7, lng: -74, glow: 0.9, delay: 0.1, size: 7 },
  { id: 'mex', country: 'Mexique', city: 'Mexico', lat: 19.4, lng: -99.1, glow: 0.7, delay: 1.4, size: 5 },
  { id: 'rio', country: 'Brésil', city: 'Rio', lat: -22.9, lng: -43.2, glow: 0.8, delay: 0.7, size: 6 },
  { id: 'lon', country: 'Royaume-Uni', city: 'Londres', lat: 51.5, lng: -0.1, glow: 0.95, delay: 0.4, size: 7 },
  { id: 'par', country: 'France', city: 'Paris', lat: 48.8, lng: 2.3, glow: 0.85, delay: 1.1, size: 6 },
  { id: 'lag', country: 'Nigeria', city: 'Lagos', lat: 6.5, lng: 3.4, glow: 0.72, delay: 0.9, size: 5 },
  { id: 'dub', country: 'Émirats arabes unis', city: 'Dubaï', lat: 25.2, lng: 55.3, glow: 0.8, delay: 1.7, size: 6 },
  { id: 'mum', country: 'Inde', city: 'Mumbai', lat: 19, lng: 72.8, glow: 0.9, delay: 0.3, size: 7 },
  { id: 'sin', country: 'Singapour', city: 'Singapour', lat: 1.3, lng: 103.8, glow: 0.78, delay: 1.9, size: 5 },
  { id: 'tok', country: 'Japon', city: 'Tokyo', lat: 35.6, lng: 139.7, glow: 0.92, delay: 0.6, size: 7 },
  { id: 'syd', country: 'Australie', city: 'Sydney', lat: -33.8, lng: 151.2, glow: 0.7, delay: 1.2, size: 5 },
  { id: 'ct', country: 'Afrique du Sud', city: 'Le Cap', lat: -33.9, lng: 18.4, glow: 0.74, delay: 1.5, size: 5 },
];

const userVisitor: Visitor = {
  id: 'you',
  country: 'Position approximative',
  city: 'Votre lumière',
  lat: 37.8,
  lng: -96.9,
  glow: 1,
  delay: 0,
  size: 10,
  isUser: true,
};

function projectPoint(lat: number, lng: number) {
  return { x: ((lng + 180) / 360) * 100, y: ((90 - lat) / 180) * 100 };
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('fr-FR').format(value);
}

function padUtc(date: Date) {
  return date.toISOString().slice(11, 19);
}

export default function TelliumPrototype() {
  const captureRef = useRef(null);
  const [now, setNow] = useState(() => new Date());
  const [connected, setConnected] = useState(12847);
  const visitors = useMemo(() => [...simulatedVisitors, userVisitor], []);
  const countryCount = useMemo(() => new Set(visitors.map((visitor) => visitor.country)).size, [visitors]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
      setConnected((count) => count + Math.floor(Math.random() * 7) - 2);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const generateCleanImage = async () => {
    const node = captureRef.current as HTMLDivElement | null;
    if (!node) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">${node.outerHTML}</div></foreignObject></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tellium-instant-${Date.now()}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Head>
        <title>Tellium — prototype vivant</title>
        <meta name="description" content="Prototype Tellium : une carte mondiale vivante de lumières connectées." />
      </Head>
      <main className="min-h-screen overflow-hidden bg-[#020202] text-amber-50">
        <section ref={captureRef} className="relative flex min-h-screen flex-col justify-between bg-[radial-gradient(circle_at_50%_20%,rgba(128,90,25,0.22),transparent_32%),linear-gradient(180deg,#080705,#010101_70%)] p-5 sm:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(#f8d889_1px,transparent_1px)] [background-size:54px_54px] animate-[starfield_18s_linear_infinite]" />
          <header className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.55em] text-amber-200/60">Tellium</p>
              <h1 className="mt-2 max-w-2xl text-4xl font-semibold tracking-[-0.06em] text-white sm:text-6xl">La présence humaine, en lumière.</h1>
            </div>
            <button onClick={generateCleanImage} className="rounded-full border border-amber-200/25 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-amber-100 backdrop-blur transition hover:bg-amber-200/10">Image propre</button>
          </header>

          <div className="relative z-10 mx-auto my-8 aspect-[1.9/1] w-full max-w-6xl rounded-[2rem] border border-amber-100/10 bg-[#050503] shadow-[0_0_90px_rgba(221,164,55,0.12)]">
            <div className="absolute inset-6 rounded-[1.5rem] bg-[radial-gradient(ellipse_at_center,rgba(48,40,24,0.34),rgba(0,0,0,0)_62%)]" />
            <svg viewBox="0 0 1000 520" className="absolute inset-0 h-full w-full opacity-35" aria-hidden="true">
              <path d="M134 181 205 142l92 14 44 39-29 49-105 20-76-29Zm279-33 95-29 76 37 31 70-68 36-101-17-47-47Zm240 17 95-34 109 23 62 55-40 61-119 4-89-38ZM183 315l120-21 92 45 10 58-79 30-125-26Zm314-6 95-35 105 33 44 77-83 48-129-24Zm296 0 86 6 49 52-28 62-95 23-61-52Z" fill="#352d1d" />
              <path d="M76 250h848M500 44v432" stroke="#8a6a2a" strokeOpacity=".16" strokeWidth="1" />
            </svg>
            {visitors.map((visitor) => {
              const point = projectPoint(visitor.lat, visitor.lng);
              return (
                <div key={visitor.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${point.x}%`, top: `${point.y}%` }}>
                  <span className={`absolute inset-0 rounded-full ${visitor.isUser ? 'animate-[userPulse_1.8s_ease-in-out_infinite] bg-cyan-200/40' : 'animate-ping bg-amber-200/25'}`} style={{ width: visitor.size * 5, height: visitor.size * 5, marginLeft: visitor.size * -2.5, marginTop: visitor.size * -2.5, animationDelay: `${visitor.delay}s` }} />
                  <span className={`block rounded-full ${visitor.isUser ? 'bg-cyan-100 shadow-[0_0_28px_#67e8f9]' : 'bg-amber-200 shadow-[0_0_22px_rgba(252,211,77,.9)]'} animate-[twinkle_2.6s_ease-in-out_infinite]`} style={{ width: visitor.size, height: visitor.size, opacity: visitor.glow, animationDelay: `${visitor.delay}s` }} />
                  {visitor.isUser && <span className="absolute left-4 top-3 whitespace-nowrap rounded-full border border-cyan-200/30 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-cyan-100">Vous</span>}
                </div>
              );
            })}
          </div>

          <footer className="relative z-10 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-amber-100/10 bg-white/[0.04] p-5 backdrop-blur"><p className="text-xs uppercase tracking-[0.35em] text-amber-200/45">Connectés</p><p className="mt-2 font-mono text-4xl tabular-nums text-white sm:text-6xl animate-[mechanical_1s_steps(8)_infinite]">{formatNumber(connected)}</p></div>
            <div className="rounded-3xl border border-amber-100/10 bg-white/[0.04] p-5 backdrop-blur"><p className="text-xs uppercase tracking-[0.35em] text-amber-200/45">Pays</p><p className="mt-2 font-mono text-4xl tabular-nums text-white sm:text-6xl">{countryCount}</p></div>
            <div className="rounded-3xl border border-amber-100/10 bg-white/[0.04] p-5 backdrop-blur"><p className="text-xs uppercase tracking-[0.35em] text-amber-200/45">UTC live</p><p className="mt-2 font-mono text-4xl tabular-nums text-white sm:text-6xl">{padUtc(now)}</p></div>
          </footer>
        </section>
      </main>
    </>
  );
}
