import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Photo from "@/components/Photo";
import Ph from "@/components/Ph";
import QuoteForm from "@/components/QuoteForm";
import ScrollInit from "@/components/ScrollInit";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { colors, cv, palette, paints, portfolio, processPhoto, reviews, services, site, waLink } from "@/lib/site";

const dark = [colors.verde, colors.amarelo]; // chips com texto escuro

export default function Home() {
  const a = site.address;
  const chips = [...paints, ...paints];
  return (
    <>
      <ScrollInit />
      <Header />
      <Hero />

      <div className="rib" aria-hidden="true"><div>
        {chips.map((t, i) => { const c = palette[i % palette.length]; return <span key={i} className={"chip" + (dark.includes(c) ? " k" : "")} style={cv(c)}>{t}</span>; })}
      </div></div>

      <section className="sec" id="servicos"><div className="wrap">
        <h2 style={cv(colors.rosa)}>Da preparação ao acabamento final</h2>
        <p className="intro">Cuidamos de cada etapa da pintura do seu imóvel, da parede lixada ao efeito decorativo, com o acabamento que o ambiente pede.</p>
        <div className="grid">
          {services.map((s, i) => <div className="card" key={s.title} style={cv(palette[i % palette.length])}><h3>{s.title}</h3><p>{s.text}</p></div>)}
        </div>
      </div></section>

      <div className="stats"><div className="wrap"><div className="grid">
        <div><b>3</b>tipos de obra: residencial, comercial e industrial</div>
        <div><b>2</b>ambientes: pintura interna e externa</div>
        <div><b> 100% </b>garantia do serviço</div>
        <div><b>1000+</b>obras entregues</div>
      </div></div></div>

      <section className="sec" id="portfolio"><div className="wrap">
        <h2 style={cv(colors.amarelo)}>Trabalhos que falam por nós</h2>
        <p className="intro">Veja como ficam as obras da Splash Pinturas.</p>
        <div className="pf">{portfolio.map((p, i) => (
          <figure className="fig" key={i} style={cv(palette[i % palette.length])}>
            <Photo src={p.src} alt={p.alt} label="Foto do trabalho" />
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        ))}</div>
      </div></section>

      <section className="sec" id="processo" style={{ background: "#fff" }}><div className="wrap two">
        <div>
          <h2 style={cv(colors.azul)}>Do orçamento à entrega</h2>
          <p className="intro">Cada obra segue um processo cuidadoso, para a parede ficar bem acabada e o contrato bem fechado.</p>
          {[
            [colors.rosa, "Orçamento", "Você envia a metragem e os detalhes pelo WhatsApp e a equipe monta o orçamento. Quando for preciso, fazemos visita ao local."],
            [colors.azul, "Preparação da parede", "Lixamento, massa corrida e correções, para a tinta assentar uniforme."],
            [colors.laranja, "Pintura e acabamento", "Aplicação da tinta, textura ou efeito escolhido, com limpeza e entrega da obra."],
          ].map(([c, t, d], i) => (
            <div className="step" key={t} style={cv(c)}><div className="n">{i + 1}</div><div><b>{t}</b><p>{d}</p></div></div>
          ))}
          <a className="btn" href="#orcamento">Falar com a equipe</a>
        </div>
        <Photo src={processPhoto.src} alt={processPhoto.alt} label="Foto de obra" ratio="4/5">
          <div className="badge">Garantia no serviço<br />100%</div>
        </Photo>
      </div></section>

      <section className="sec" id="depoimentos"><div className="wrap">
        <h2 style={cv(colors.verde)}>O que dizem nossos clientes</h2>
        <p className="intro">Avaliações reais do Google, assim que o perfil da empresa estiver ativo.</p>
        <div className="grid">
          {reviews.map((r, i) => (
            <div className="card" key={i} style={cv(palette[(i + 2) % palette.length])}>
              <div className="stars" aria-hidden="true">★★★★★</div>
              <p className="q">“{r.text ?? <Ph />}”</p>
              <div className="who">{r.author ?? <Ph />}<small>Avaliação do Google</small></div>
            </div>
          ))}
        </div>
      </div></section>

      <section className="sec" id="orcamento" style={{ background: "#fff" }}><div className="wrap two">
        <div>
          <h2 style={cv(colors.laranja)}>Peça seu orçamento</h2>
          <p className="intro">Preencha os dados da obra. Ao enviar, abrimos o WhatsApp com tudo preenchido e a equipe responde com o orçamento.</p>
          <p className="intro" style={{ margin: 0 }}>Resposta rápida pelo WhatsApp: <b>{site.whatsappLabel} (92) 99864-6174</b></p>
        </div>
        <QuoteForm />
      </div></section>

      <section className="sec" id="contato"><div className="wrap">
        <h2 style={cv(colors.petroleo)}>Venha nos visitar</h2>
        <p className="intro">Sedes em Manaus e São Paulo.</p>
        <div className="grid info">
          <div className="card" style={cv(colors.rosa)}><h3>Manaus</h3><p>{a.street}</p><p>{a.district}, {a.city} – {a.state}</p><p>CEP {a.zip}</p></div>
          <div className="card" style={cv(colors.azul)}><h3>São Paulo</h3><p> Rua das Margaridas, 94</p><p>Itaquara Parque, Pirapora do Bom Jesus - SP</p><p>CEP 06550-000</p></div>
          <div className="card" style={cv(colors.verde)}><h3>WhatsApp</h3><p>{site.whatsappLabel}</p><p>(92) 99864-6174</p><p>Resposta rápida pelo WhatsApp</p></div>
          <div className="card" style={cv(colors.amarelo)}><h3>Horário</h3><p>{site.hours}</p><p>Dias de atendimento: Segunda a Sábado</p></div>
          <div className="card" style={cv(colors.azulescuro)}><h3>Email</h3><p>{site.email}</p><p>Mande sua dúvida pelo email</p></div>
        </div>
        {/* Mapa: quando o endereço estiver confirmado no Google Meu Negócio, troque este bloco por um <iframe> do Google Maps (Compartilhar > Incorporar mapa). */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.324427998157!2d-59.98867392527002!3d-3.007121596968823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c19a5dba91be7%3A0x772a765bf9fe4937!2sAv.%20Me.%20Tereza%2C%20285%20-%20Nova%20Cidade%2C%20Manaus%20-%20AM%2C%2069092-130!5e0!3m2!1sen!2sbr!4v1796491217828!5m2!1sen!2sbr"
          title="Mapa da Splash Pinturas em Manaus"
          width="100%"
          height="320"
          style={{ border: 0, borderRadius: 16, marginTop: 18 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div></section>

      <section className="cta"><div className="wrap">
        <h2>Peça seu orçamento agora</h2>
        <p>Pintura com acabamento profissional, do início ao fim. Fale com a nossa equipe.</p>
        <a className="btn w" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Chamar no WhatsApp</a>
      </div></section>

      <footer><div className="wrap">
        <p>© {new Date().getFullYear()} Splash Pinturas. Todos os direitos reservados.</p>
        <p>{a.street} – {a.district}, {a.city}/{a.state} · CNPJ: 69.667.095/0001-06</p>
      </div></footer>

      <a className="fab" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"><WhatsAppIcon size={32} /></a>
    </>
  );
}
