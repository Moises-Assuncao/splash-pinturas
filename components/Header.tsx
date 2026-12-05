"use client";
import Image from "next/image";
import { useState } from "react";

const links = [["#inicio", "Início"], ["#servicos", "Serviços"], ["#portfolio", "Portfólio"], ["#processo", "Como funciona"], ["#contato", "Contato"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top"><div className="wrap bar">
      <a className="logo" href="#inicio"><Image src="/logo.webp" width={768} height={486} priority alt="Splash Pinturas" /></a>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
      <nav id="nav" className={open ? "open" : ""} onClick={(e) => { if ((e.target as HTMLElement).tagName === "A") setOpen(false); }}>
        {links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        <a className="btn sm" href="#orcamento">Orçamento</a>
      </nav>
    </div></header>
  );
}
