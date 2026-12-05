"use client";
import type { FormEvent } from "react";
import { waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

/** Não precisa de servidor: monta a mensagem e abre o WhatsApp da Splash com tudo preenchido. */
export default function QuoteForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = new FormData(e.currentTarget), g = (k: string) => String(v.get(k) ?? "").trim();
    const text = ["Olá, Splash Pinturas! Quero um orçamento.", `Nome: ${g("nome")}`, `Obra: ${g("obra")}`, `Ambiente: ${g("amb")}`,
      `Serviço: ${g("serv")}`, `Metragem: ${g("m2") || "não informada"} m²`, `Local: ${g("local") || "não informado"}`, `Detalhes: ${g("det") || "-"}`].join("\n");
    window.open(waLink(text), "_blank", "noopener");
  }
  return (
    <form onSubmit={onSubmit}>
      <label>Seu nome<input name="nome" required autoComplete="name" /></label>
      <label>Tipo de obra<select name="obra"><option>Residencial</option><option>Comercial</option><option>Industrial</option></select></label>
      <label>Ambiente<select name="amb"><option>Pintura interna</option><option>Pintura externa</option><option>Interna e externa</option></select></label>
      <label>Serviço<select name="serv"><option>Pintura simples</option><option>Textura ou grafiato</option><option>Efeito decorativo</option><option>Preparação de parede e massa corrida</option></select></label>
      <label>Metragem aproximada (m²)<input name="m2" inputMode="decimal" placeholder="Ex.: 80" /></label>
      <label>Bairro e cidade<input name="local" placeholder="Ex.: Nova Cidade, Manaus" /></label>
      <label className="full">Detalhes da obra<textarea name="det" rows={3} placeholder="Cores, estado atual da parede, prazo desejado..." /></label>
      <button className="btn full" type="submit" style={{ justifyContent: "center" }}><WhatsAppIcon />Enviar pelo WhatsApp</button>
    </form>
  );
}
