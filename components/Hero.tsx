"use client";
import type { CSSProperties, PointerEvent } from "react";
import { palette } from "@/lib/site";
import Ph from "./Ph";
import WhatsAppIcon from "./WhatsAppIcon";

const strokes: [string, number, string, string][] = [
  ["#CC3C79", 110, ".1s", "M-60 150 C300 40 600 310 900 170 S1180 100 1280 140"],
  ["#DBAF28", 95, ".3s", "M-60 300 C260 400 520 190 820 320 S1100 400 1280 290"],
  ["#2D7BAC", 105, ".5s", "M-60 450 C240 360 560 560 860 440 S1120 370 1280 460"],
  ["#92BF66", 105, ".7s", "M-60 590 C240 500 560 700 860 590 S1120 520 1280 600"],
  ["#CB5139", 95, ".9s", "M-60 730 C300 650 600 800 900 720 S1150 660 1280 730"],
  ["#1E9591", 65, "1.1s", "M520 20 C700 110 800 -20 1000 80 S1200 60 1280 40"],
];

function splash(e: PointerEvent<HTMLElement>) {
  if ((e.target as HTMLElement).closest("a,button")) return;
  const hero = e.currentTarget, b = hero.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    const d = document.createElement("i"), s = 8 + Math.random() * 26, a = Math.random() * 6.283, r = 20 + Math.random() * 90;
    d.className = "drop";
    d.style.cssText = `left:${e.clientX - b.left}px;top:${e.clientY - b.top}px;width:${s}px;height:${s}px;background:${palette[(Math.random() * palette.length) | 0]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r}px`;
    hero.appendChild(d);
    setTimeout(() => d.remove(), 4800);
  }
}

export default function Hero() {
  return (
    <section className="hero" id="inicio" onPointerDown={splash}>
      <svg className="paint" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035 .5" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="14" /></filter></defs>
        <g filter="url(#rough)">
          {strokes.map(([c, w, d, p]) => <path key={d} pathLength={1} style={{ "--d": d } as CSSProperties} stroke={c} strokeWidth={w} d={p} />)}
        </g>
      </svg>
      <div className="shade" />
      <div className="wrap"><div className="in">
        <h1><span>Sua parede</span><span className="c1">com mais cor,</span><span className="c2">acabamento</span><span>de verdade.</span></h1>
        <p className="lead">Pintura interna e externa, residencial, comercial e industrial. Texturas, grafiato e efeitos decorativos, com preparação de parede incluída.</p>
        <div className="acts"><a className="btn" href="#orcamento"><WhatsAppIcon />Peça seu orçamento</a><span className="hint">Toque na tela e solte um respingo.</span></div>
        <div className="hs"><div><b>3</b><span>tipos de obra</span></div><div><b>Interna e externa</b><span>pintura completa</span></div><div><b><Ph /></b><span>garantia do serviço</span></div></div>
      </div></div>
    </section>
  );
}
