import Effects from "@/components/Effects";
import CopyButton from "@/components/CopyButton";
import { getBanner, getExperiences, getProjects, getSkills, type Project } from "@/lib/db";

const email = "yannmoukoulou@yahoo.com";
const interests = ["le développement web", "la data", "le machine learning", "les réseaux", "la cybersécurité"];

function Letters({ text }: { text: string }) {
  return (
    <span className="line">
      {[...text].map((c, i) => (
        <span key={i} className="char" style={{ "--i": i } as React.CSSProperties}>{c}</span>
      ))}
    </span>
  );
}

function ProjectRow({ project, reverse }: { project: Project; reverse: boolean }) {
  const { result } = project;
  return (
    <article className={reverse ? "project reverse" : "project"}>
      <div className="card-text">
        <h3>{project.repo_url ? <a href={project.repo_url}>{project.title}</a> : project.title}</h3>
        <p>{project.description}</p>
        <p className="stack">{project.stack.join(", ")}</p>
        {project.demo_url ? (
          <>
            <p className="demo-note">L&apos;application s&apos;ouvre avec des candidatures d&apos;exemple. Tout reste enregistré dans votre navigateur, rien n&apos;est envoyé.</p>
            <div className="demo-links">
              <a href={project.demo_url} className="btn btn-solid magnetic" target="_blank" rel="noopener">Tester le site</a>
              {project.repo_url && <a href={project.repo_url} className="more">Voir le code</a>}
            </div>
          </>
        ) : (
          project.repo_url && <a href={project.repo_url} className="more">Voir le code</a>
        )}
      </div>
      {project.screenshot && (
        <div className="card-visual shot">
          <img src={project.screenshot} alt={project.screenshot_alt ?? ""} width={556} height={486} loading="lazy" />
        </div>
      )}
      {result && (
        <div className="card-visual chart" data-chart>
          <p className="big"><span data-count={result.value}>0</span><small>{result.unit}</small></p>
          <p className="big-label">{result.label}</p>
          <div className="bars">
            {result.bars.map((bar) => (
              <div key={bar.label} className={bar.highlighted ? "bar-row accent" : "bar-row"}>
                <span>{bar.label}</span>
                <div className="bar"><i style={{ "--w": `${bar.width}%` } as React.CSSProperties}></i></div>
                <b>{bar.value}</b>
              </div>
            ))}
          </div>
          {result.note && <p className="bars-note">{result.note}</p>}
        </div>
      )}
    </article>
  );
}

export default async function Home() {
  const [{ personal, school }, banner, experiences, skills] = await Promise.all([
    getProjects(), getBanner(), getExperiences(), getSkills(),
  ]);

  return (
    <>
      <div className="progress" aria-hidden></div>

      <nav className="nav">
        <a href="#top" className="nav-name">YM</a>
        <div className="nav-links">
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#competences">Compétences</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="/CV_Yann_MOUKOULOU.pdf" className="nav-cv">CV</a>
      </nav>

      <header className="hero" id="top">
        <div>
          <h1 className="hero-name" aria-label="Yann Moukoulou">
            <Letters text="Yann" />
            <Letters text="Moukoulou" />
          </h1>
          <p className="hero-lead">
            Étudiant en informatique à SUPINFO, à Paris.<br />
            Ce qui m&apos;intéresse :{" "}
            <span className="rotator">
              {interests.map((w, i) => <span key={w} className={i ? undefined : "on"} aria-hidden={i > 0}>{w}</span>)}
            </span>
          </p>
          <div className="hero-actions">
            <a href="#projets" className="btn btn-solid magnetic">Voir mes projets</a>
            <a href="https://github.com/mklyann" className="btn btn-line magnetic">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
              GitHub
            </a>
            <a href="https://linkedin.com/in/yann-moukoulou" className="btn btn-line magnetic">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden><path fill="currentColor" d="M0 1.15C0 .52.52 0 1.18 0h13.64C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.18 1.15H1.18C.52 16 0 15.48 0 14.85V1.15zm4.94 12.24V6.17H2.54v7.22h2.4zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.33 1.25h.01zm4.91 8.21V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.64v3.86h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.19v.02h-.02l.02-.02V6.17h-2.4c.03.68 0 7.22 0 7.22h2.4z"/></svg>
              LinkedIn
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <img src="/photo.webp" alt="Yann Moukoulou" width={220} height={220} />
        </div>
        <a href="#projets" className="scroll-hint" aria-label="Descendre"><span></span></a>
      </header>

      <main>
        <section id="projets">
          <div className="section-head"><h2>Projets</h2></div>
          {personal.map((p, i) => <ProjectRow key={p.slug} project={p} reverse={i % 2 === 1} />)}

          <h3 className="sub">Projets d&apos;école</h3>
          <div className="grid">
            {school.map((p) => (
              <article key={p.slug} className="mini">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                <p className="stack">{p.stack.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...banner, ...banner].map((name, i) => <span key={i}>{name}</span>)}
          </div>
        </div>

        <section id="parcours">
          <div className="section-head"><h2>Parcours</h2></div>
          <ol className="timeline">
            {experiences.map((e) => (
              <li key={e.id}>
                <span className="date">{e.period}</span>
                <div>
                  <h4>{e.title} <span>{e.place}</span></h4>
                  {e.description && <p>{e.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="competences">
          <div className="section-head"><h2>Compétences</h2></div>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.name}><dt>{s.name}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact">
          <div className="section-head"><h2>Contact</h2></div>
          <p className="contact-title">Je cherche une alternance pour l&apos;année 2027-2028.</p>
          <p>Développement, data ou cybersécurité : si vous avez un poste, écrivez-moi.</p>
          <div className="contact-actions">
            <a href={`mailto:${email}`} className="btn btn-solid btn-big magnetic">{email}</a>
            <CopyButton email={email} />
          </div>
          <p className="contact-alt">
            <a href="tel:+33669935148" className="nowrap">06 69 93 51 48</a><br />
            <a href="/CV_Yann_MOUKOULOU.pdf">Télécharger le CV</a>
          </p>
        </section>
      </main>

      <footer>
        <span>Yann Moukoulou, Île-de-France</span>
        <a href="#top">Haut de page</a>
      </footer>

      <Effects />
    </>
  );
}
