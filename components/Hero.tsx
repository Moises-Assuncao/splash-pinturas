"use client";
import { useEffect, useRef, type PointerEvent } from "react";
import "./hero.css";
import { palette } from "@/lib/site";
import Ph from "./Ph";
import WhatsAppIcon from "./WhatsAppIcon";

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
  const vid = useRef<HTMLVideoElement>(null);

  // Toca só quando está na tela (economiza bateria) e não toca para quem pediu "reduzir movimento".
  useEffect(() => {
    const v = vid.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section className="hero" id="inicio" onPointerDown={splash}>
      <div className="hero-media" aria-hidden="true">
        <video ref={vid} muted loop playsInline preload="metadata" poster="/hero/poster.webp" tabIndex={-1}>
          <source src="/hero/hero.mp4" type="video/mp4" />
          <source src="/hero/hero.webm" type="video/webm" />
        </video>
      </div>
      <div className="hero-shade" />
      <div className="wrap"><div className="in">
        <h1><span>Sua parede</span><span className="c1">com mais cor,</span><span className="c2">acabamento</span><span>de verdade.</span></h1>
        <p className="lead">Pintura interna e externa, residencial, comercial e industrial. Texturas, grafiato e efeitos decorativos, com preparação de parede incluída.</p>
        <div className="acts"><a className="btn" href="#orcamento"><WhatsAppIcon />Peça seu orçamento</a><span className="hint">Toque na tela e solte um respingo.</span></div>
        <div className="hs"><div><b>3</b><span>tipos de obra</span></div><div><b>Interna e externa</b><span>pintura completa</span></div><div><b><Ph /></b><span>garantia do serviço</span></div></div>
      </div></div>
    </section>
  );
}
