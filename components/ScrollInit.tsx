"use client";
import { useEffect } from "react";

/** Ativa o "traço de pincel" embaixo dos títulos quando a seção aparece na tela. */
export default function ScrollInit() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    document.querySelectorAll(".sec").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
