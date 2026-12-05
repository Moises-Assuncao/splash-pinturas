import Image from "next/image";
import Ph from "./Ph";

/** Mostra a foto se existir; senão, o bloco em branco "campo a inserir". */
export default function Photo({ src, alt, label, ratio, children }: { src?: string; alt: string; label: string; ratio?: string; children?: React.ReactNode }) {
  return (
    <div className={"shot" + (src ? " has" : "")} style={ratio ? { aspectRatio: ratio } : undefined}>
      {src ? <Image src={src} alt={alt} fill sizes="(max-width:640px) 100vw, 33vw" loading="lazy" /> : <span>{label}<br /><Ph /></span>}
      {children}
    </div>
  );
}
