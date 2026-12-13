import type { CSSProperties } from "react";

/** Texto padrão para tudo que ainda falta definir com o cliente. Procure por <Ph /> ou "campo a inserir". */
export const PH = "100%";

export const site = {
  name: "Splash Pinturas",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://splashpinturas.com.br", // troque pelo domínio final
  whatsapp: "5511991621079",
  whatsappLabel: "(11) 99162-1079",
  hours: "07h às 16h",
  email: "splashpinturas.oficial@gmail.com",
  address: { street: "Av. Madre Tereza, 285", district: "Nova Cidade", city: "Manaus", state: "AM", zip: "69092-130" },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Av.+Madre+Tereza+285+Nova+Cidade+Manaus",
  defaultMessage: "Olá, Splash Pinturas! Quero pedir um orçamento de pintura.",
};

export const waLink = (text: string = site.defaultMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const colors = {
  rosa: "#fe006a", azul: "#0497f2", verde: "#7ceb0c", vermelho: "#e71216",
  laranja: "#e8300c", petroleo: "#0be3dc", amarelo: "#f0b70a", azulescuro: "#0a0af0",
};
export const palette = Object.values(colors);
export const cv = (c: string) => ({ "--c": c }) as CSSProperties;

export const services = [
  { title: "Pintura interna", text: "Paredes e tetos de casas, apartamentos e escritórios, com tinta látex, esmalte ou fosca." },
  { title: "Pintura externa", text: "Fachadas e muros com tinta resistente ao sol e à chuva de Manaus." },
  { title: "Texturas e grafiato", text: "Acabamentos texturizados que dão personalidade e escondem pequenas imperfeições." },
  { title: "Efeitos decorativos", text: "Acabamentos especiais para valorizar salas, fachadas e áreas comerciais." },
  { title: "Preparação de paredes", text: "Lixamento, massa corrida e correções antes da tinta, para um acabamento uniforme." },
  { title: "Obras comerciais e industriais", text: "Pintura de lojas, galpões e estruturas, inclusive tinta automotiva quando necessário." },
];

export const paints = ["Tinta látex", "Esmalte", "Sem brilho", "Automotiva", "Grafiato", "Textura", "Massa corrida", "Massa acrílica", "Efeitos decorativos"];

/**
 * PORTFÓLIO: para trocar um bloco em branco por foto, coloque o arquivo em /public/portfolio
 * (de preferência .webp, até 1600 px de largura) e preencha o "src". Ex.: src: "/portfolio/obra-1.webp"
 */
export const portfolio: { src?: string; alt: string; caption?: string }[] = [
  { src: "/portfolio/obra-1.webp", alt: "Limpeza de piso industrial com lavadora", caption: "Limpeza de Piso" },
  { src: "/portfolio/obra-2.webp", alt: "Aplicação de tinta azul no piso de um galpão", caption: "Tratamento de Piso" },
  { src: "/portfolio/obra-3.webp", alt: "Pintura de fachada em altura", caption: "Pintura em Altura" },
  { src: "/portfolio/obra-4.webp", alt: "Pintura de piso industrial com rolo", caption: "Pintura de Piso Industrial" },
  { src: "/portfolio/obra-5.webp", alt: "Limpeza pesada com lavadora de alta pressão", caption: "Limpeza Pesada" },
  { src: "/portfolio/obra-9.webp", alt: "Tinta Epoxi", caption: "Époxi Pintura" },
  { src: "/portfolio/obra-6.webp", alt: "Acabamento final de piso pintado", caption: "Acabamento Final" },
];

/** Foto ao lado de "Como funciona" (opcional). */
export const processPhoto: { src?: string; alt: string } = { src: "/portfolio/obra-7.webp", alt: "Obra finalizada pela Splash Pinturas" };
/** **/
/** Depoimentos: troque pelos reais quando o perfil do Google tiver avaliações. */
export const reviews: { text?: string; author?: string }[] = [{text: "Excelente serviço! Recomendo!", author: "Maria Silva"}, {text: "Pintura perfeita, muito satisfeita com o resultado.", author: "João Oliveira"}, {text: "Profissionalismo e qualidade no trabalho.", author: "Ana Costa"}];
