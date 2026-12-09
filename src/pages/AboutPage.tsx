import { PageTransition, SectionHeading } from '../components/EditorialPrimitives';

export function AboutPage() {
  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Intellectual Biography"
          title="Byung-Chul Han"
          description="Contemporary Korean-German philosopher and cultural theorist known for his incisive diagnoses of neoliberalism, digital media, exhaustion, and contemplative life."
        />

        <div className="mt-10 space-y-10 font-editorial-body text-lg leading-relaxed text-[var(--color-ink-muted)] dark:text-[#B5B0A8]">
          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Biography & Academic Background
            </h2>
            <p className="mt-3">
              Born in Seoul, South Korea, Byung-Chul Han initially studied metallurgy at Korea
              University before moving to Germany in the 1980s to study philosophy, German
              literature, and Catholic theology in Freiburg and Munich. He completed his doctorate
              at the University of Freiburg in 1994 with a dissertation on Martin Heidegger&apos;s
              concept of mood (<em>Stimmung</em>).
            </p>
            <p className="mt-4">
              Han subsequently taught philosophy at the University of Basel, the Karlsruhe
              University of Arts and Design, and the Berlin University of the Arts (UdK), where he
              served as Professor of Philosophy and Cultural Studies.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Philosophical Approach
            </h2>
            <p className="mt-3">
              Writing in concise, aphoristic German essays, Han synthesizes continental
              phenomenology (Heidegger, Husserl), critical theory (Walter Benjamin, Theodor
              Adorno), and French post-structuralism (Michel Foucault, Jean Baudrillard, Roland
              Barthes). Rather than constructing closed academic treatises, his books function as
              compressed diagnostic probes into the pathologies of late-modern digital capitalism.
            </p>
          </section>

          <section>
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Core Intellectual Contributions
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-6 text-base">
              <li>
                <strong className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                  From Disciplinary to Achievement Society:
                </strong>{' '}
                Argued that twenty-first-century subjects are no longer governed primarily by
                external prohibition, but by internal imperatives to optimize and perform—producing
                burnout and depression.
              </li>
              <li>
                <strong className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                  Psychopolitics & Digital Panopticism:
                </strong>{' '}
                Diagnosed how neoliberalism and Big Data govern the human psyche through seduction
                and voluntary self-exposure rather than bodily coercion.
              </li>
              <li>
                <strong className="font-medium text-[var(--color-ink)] dark:text-[#EAE7E1]">
                  Defense of Alterity, Ritual & Stillness:
                </strong>{' '}
                Championed the recovery of the Other, shared symbolic rituals, narrative coherence,
                and the <em>vita contemplativa</em> against hyper-acceleration.
              </li>
            </ul>
          </section>

          <section className="rounded-xl border border-[var(--color-rule)] bg-[var(--color-ivory-muted)]/50 p-6 sm:p-8 dark:border-[var(--color-rule-dark)] dark:bg-[var(--color-obsidian-surface)]">
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--color-ink)] dark:text-[#F2EFE9]">
              Archive Verification & Editorial Policy
            </h2>
            <p className="mt-3 text-base">
              This archive strictly separates <em>direct quotations</em>, <em>author arguments</em>,{' '}
              <em>editorial interpretations</em>, and <em>scholarly commentary</em>. All page
              numbers, chapter-wise analyses, and verbatim quotations are marked as awaiting source
              until verified directly against uploaded primary editions.
            </p>
          </section>
        </div>
      </article>
    </PageTransition>
  );
}
