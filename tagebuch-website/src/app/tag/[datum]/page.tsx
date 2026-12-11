import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  formatiereDatum,
  leseEintrag,
  vorhandeneEintraege,
} from "@/lib/tagebuch";

// Für jede vorhandene .md-Datei wird eine Seite erzeugt.
// Tage ohne Datei ergeben eine 404-Seite.
export const dynamicParams = false;

export function generateStaticParams() {
  return vorhandeneEintraege().map((datum) => ({ datum }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tag/[datum]">) {
  const { datum } = await params;
  return { title: `${formatiereDatum(datum)} · 7-Tage-Entwicklertagebuch` };
}

export default async function TagSeite({ params }: PageProps<"/tag/[datum]">) {
  const { datum } = await params;
  const eintrag = leseEintrag(datum);
  if (!eintrag) notFound();

  return (
    <article>
      <Link href="/" className="zurueck">
        ◂ Zum Verzeichnis
      </Link>

      <header className="eintrag-kopf">
        <p className="kicker">Tag {eintrag.nummer}</p>
        <h1>{formatiereDatum(eintrag.datum)}</h1>
      </header>

      <div className="markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {eintrag.inhalt}
        </ReactMarkdown>
      </div>

      <nav className="blaettern" aria-label="Zwischen Tagen blättern">
        {eintrag.vorheriger ? (
          <Link href={`/tag/${eintrag.vorheriger}`} className="button">
            <span className="richtung">◂ Vorheriger Tag</span>
            <span className="ziel">
              {formatiereDatum(eintrag.vorheriger, false)}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {eintrag.naechster ? (
          <Link
            href={`/tag/${eintrag.naechster}`}
            className="button rechts"
          >
            <span className="richtung">Nächster Tag ▸</span>
            <span className="ziel">
              {formatiereDatum(eintrag.naechster, false)}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
