import Effects from "@/components/Effects";
import CopyButton from "@/components/CopyButton";
import { getExperiences, getProjects, getSkills, type Project } from "@/lib/db";

const email = "yannmoukoulou@yahoo.com";

function Steps({ steps }: { steps: Project["steps"] }) {
  if (!steps.length) return null;
  return (
    <ol className="card-visual steps">
      {steps.map((s) => <li key={s.label}><b>{s.label}</b><span>{s.detail}</span></li>)}
    </ol>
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
            <p className="demo-note">La démo s&apos;ouvre avec des données d&apos;exemple.</p>
            <div className="demo-links">
              <a href={project.demo_url} className="btn btn-solid magnetic" target="_blank" rel="noopener">Tester le site</a>
              {project.repo_url && <a href={project.repo_url} className="more">Voir le code</a>}
            </div>
          </>
        ) : (
          project.repo_url && <a href={project.repo_url} className="more">Voir le code</a>
        )}
      </div>
      <Steps steps={project.steps} />
      {result && (
        <div className="card-visual chart" data-chart>
          {result.featured ? (
            <>
              <p className="big">{result.value}<small>{result.unit}</small></p>
              <p className="big-label">{result.label}</p>
            </>
          ) : (
            <p className="result-line"><b>{result.value} {result.unit}</b> {result.label}</p>
          )}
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
  const [{ product, personal, exercises, school }, experiences, skills] = await Promise.all([
    getProjects(), getExperiences(), getSkills(),
  ]);

  return (
    <>
      <div className="progress" aria-hidden></div>

      <nav className="nav">
        <a href="#top" className="nav-name">YM</a>
        <div className="nav-links">
          <a href="#echodevis" className="wide">ÉchoDevis</a>
          <a href="#projets">Projets</a>
          <a href="#parcours">Parcours</a>
          <a href="#competences" className="wide">Compétences</a>
          <a href="#contact">Contact</a>
          <a href="/services" className="wide">Services</a>
        </div>
        <a href="/CV_Yann_MOUKOULOU.pdf" className="nav-cv">CV</a>
      </nav>

      <header className="hero" id="top">
        <div>
          <h1 className="hero-name">
            <span className="line">Yann</span>
            <span className="line">Moukoulou</span>
          </h1>
          <p className="hero-lead">
            <span className="hero-goal">Alternant Data / IA, rentrée 2027</span><br />
            En dernière année du Bachelor Data et IA à l&apos;ECE Paris.<br />
            Je cherche une alternance en Île-de-France à partir de septembre 2027.
          </p>
          <div className="hero-actions">
            <a href="#projets" className="btn btn-solid magnetic">Voir mes projets</a>
            <a href="#contact" className="btn btn-line magnetic">Me contacter</a>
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
      </header>

      <main>
        <section id="echodevis">
          <div className="section-head"><h2>ÉchoDevis</h2></div>
          <article className="project">
            <div className="card-text">
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <p className="offer">Gratuit pendant la phase de test, puis 19 € par mois, sans engagement.</p>
              <div className="demo-links">
                <a href={product.demo_url!} className="btn btn-solid magnetic" target="_blank" rel="noopener">Essayer la démo, sans compte</a>
                <a href="https://echodevis.fr" className="btn btn-line magnetic" target="_blank" rel="noopener">Découvrir ÉchoDevis</a>
              </div>
              <p>Vous êtes une agence ? <a href="https://echodevis.fr/agences" className="more" target="_blank" rel="noopener">Proposez-le à vos clients sous leur marque</a></p>
              <p className="stack">Mon produit, développé avec {product.stack.join(", ")}</p>
            </div>
            <Steps steps={product.steps} />
          </article>
        </section>

        <section id="projets">
          <div className="section-head"><h2>Projets</h2></div>
          {personal.map((p, i) => <ProjectRow key={p.slug} project={p} reverse={i % 2 === 1} />)}

          <h3 className="sub">Exercices classiques</h3>
          <p className="sub-note">Deux jeux de données connus, pour pratiquer la démarche complète.</p>
          {exercises.map((p, i) => <ProjectRow key={p.slug} project={p} reverse={i % 2 === 1} />)}

        </section>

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
          <h3 className="sub">Projets d&apos;école</h3>
          <ul className="school">
            {school.map((p) => (
              <li key={p.slug}><b>{p.title}</b> {p.description}</li>
            ))}
          </ul>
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
          <p>Un poste en data ou en IA : écrivez-moi.</p>
          <p>Vous êtes une agence ? <a href="/services" className="more">Voir les automatisations en marque blanche</a></p>
          <div className="contact-actions">
            <a href={`mailto:${email}`} className="btn btn-solid btn-big magnetic">{email}</a>
            <CopyButton email={email} />
            <a href="/CV_Yann_MOUKOULOU.pdf" className="btn btn-line magnetic">Télécharger le CV</a>
          </div>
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
