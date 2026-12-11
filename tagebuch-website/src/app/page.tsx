import Link from "next/link";
import { alleTage, formatiereDatum } from "@/lib/tagebuch";

export default function Startseite() {
  const tage = alleTage();

  return (
    <>
      <header className="hero">
        <p className="kicker">Mein Lerntagebuch</p>
        <h1>7-Tage-Entwicklertagebuch</h1>
        <p className="untertitel">
          Was habe ich gelernt? Welches Problem hatte ich? Wie habe ich es
          gelöst?
        </p>
      </header>

      <section>
        <h2 className="abschnitt">Verzeichnis</h2>
        <ol className="verzeichnis">
          {tage.map((tag) =>
            tag.vorhanden ? (
              <li key={tag.datum}>
                <Link href={`/tag/${tag.datum}`} className="karte">
                  <span className="nummer">Tag {tag.nummer}</span>
                  <span className="datum">{formatiereDatum(tag.datum)}</span>
                  <span className="pfeil" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ) : (
              <li key={tag.datum}>
                <div className="karte leer" aria-disabled>
                  <span className="nummer">Tag {tag.nummer}</span>
                  <span className="datum">{formatiereDatum(tag.datum)}</span>
                  <span className="hinweis">noch kein Eintrag</span>
                </div>
              </li>
            ),
          )}
        </ol>
      </section>
    </>
  );
}
