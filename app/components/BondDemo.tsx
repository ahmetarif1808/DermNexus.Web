"use client";

import { useState } from "react";

// Örnek ürünler gerçek bir markaya ait değildir.
type Product = { id: string; name: string; x: number; y: number; paths: string[]; tint: string };

const PRODUCTS: Product[] = [
  { id: "retinol", name: "Retinol serumu", x: 210, y: 78, tint: "#a88be8", paths: ["M24 8h12v12H24z", "M20 20h20v8H20z", "M16 28h28v42H16z"] },
  { id: "tonik", name: "Glikolik tonik", x: 342, y: 210, tint: "#57c3cf", paths: ["M24 6h12v12H24z", "M16 18h28v52H16z"] },
  { id: "krem", name: "Nemlendirici", x: 210, y: 342, tint: "#7fb2ea", paths: ["M10 24h40v14H10z", "M13 38h34v28H13z"] },
  { id: "cvit", name: "C vitamini", x: 78, y: 210, tint: "#f2b45c", paths: ["M24 8h12v12H24z", "M20 20h20v8H20z", "M16 28h28v42H16z"] },
];

type Bond = { a: string; b: string; level: "high" | "medium"; advice: string };

const BONDS: Bond[] = [
  { a: "retinol", b: "tonik", level: "high", advice: "Retinol ile glikolik asidi aynı gece kullanma, farklı gecelere ayır. İkisi birlikte tahriş riskini artırabilir." },
  { a: "retinol", b: "cvit", level: "medium", advice: "C vitaminini sabah, retinolü gece kullan." },
];

export default function BondDemo() {
  const [shelf, setShelf] = useState<string[]>(["retinol", "tonik", "krem"]);
  const on = PRODUCTS.filter((p) => shelf.includes(p.id));
  const found = BONDS.filter((b) => shelf.includes(b.a) && shelf.includes(b.b));
  const toggle = (id: string) => setShelf((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const pairs = on.flatMap((a, i) => on.slice(i + 1).map((b) => {
    const bond = BONDS.find((x) => (x.a === a.id && x.b === b.id) || (x.a === b.id && x.b === a.id));
    return { a, b, level: bond?.level ?? "clear" };
  })).sort((x, y) => Number(x.level !== "clear") - Number(y.level !== "clear"));

  return (
    <div className="demo">
      <svg viewBox="0 0 420 420" aria-hidden="true">
        {pairs.map(({ a, b, level }) => (
          <path key={`${a.id}-${b.id}`} className={`bond ${level}`} pathLength={1}
            d={`M${a.x} ${a.y}Q${(a.x + b.x) / 2 + (210 - (a.x + b.x) / 2) * 0.3} ${(a.y + b.y) / 2 + (210 - (a.y + b.y) / 2) * 0.3} ${b.x} ${b.y}`} />
        ))}
        {PRODUCTS.map((p) => (
          <g key={p.id} className={shelf.includes(p.id) ? "disc" : "disc off"} transform={`translate(${p.x} ${p.y})`}>
            <circle r="46" />
            <g transform="translate(-24 -31) scale(.8)" stroke={p.tint} fill={p.tint}>
              {p.paths.map((d, i) => <path key={d} d={d} fillOpacity={i === p.paths.length - 1 ? 0.35 : 0.12} strokeWidth="2.4" strokeLinejoin="round" />)}
            </g>
          </g>
        ))}
      </svg>
      <div className="demo-text">
        <div className="chips" role="group" aria-label="Örnek raftaki ürünler">
          {PRODUCTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={shelf.includes(p.id)} onClick={() => toggle(p.id)}>{p.name}</button>
          ))}
        </div>
        <div aria-live="polite" className="advice">
          {found.length ? found.map((b) => (
            <p key={b.a + b.b}><b className={b.level}>{b.level === "high" ? "Önemli uyarı" : "Dikkat"}</b> {b.advice}</p>
          )) : <p>{on.length < 2 ? "Karşılaştırmak için en az iki ürün seç." : "Bu ürünler arasında bilinen bir uyarı yok."}</p>}
        </div>
      </div>
    </div>
  );
}
