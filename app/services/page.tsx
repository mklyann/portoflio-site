import type { Metadata } from "next";

const email = "yannmoukoulou@yahoo.com";
const mail = `mailto:${email}?subject=${encodeURIComponent("Projet d'automatisation")}`;

export const metadata: Metadata = {
  title: "Automatisations en marque blanche | Yann Moukoulou",
  description: "Outils d'automatisation livrés au nom et aux couleurs de votre agence : relances, lecture de documents, tableaux de bord.",
};

const offers = [
  {
    title: "Relances automatiques",
    text: "Devis, factures ou dossiers restés sans réponse : l'outil les repère, prépare les relances et les envoie au bon rythme, avec un texte rédigé par l'IA et relu par votre client.",
  },
  {
    title: "Lecture de mails et de documents",
    text: "Un mail ou un PDF collé dans l'outil devient une fiche remplie, prête à valider. Fini la saisie à la main.",
  },
  {
    title: "Tableaux de bord et prévisions",
    text: "Les données de votre client nettoyées, regroupées et suivies dans le temps, avec une prévision quand l'historique le permet.",
  },
];

const steps = [
  { label: "Échange", detail: "Vous me décrivez la tâche à automatiser et l'outil que vos clients utilisent déjà." },
  { label: "Proposition", detail: "Je vous envoie par écrit ce que je livre, le délai et le prix." },
  { label: "Démo", detail: "Vous testez une première version sur des données d'exemple." },
  { label: "Mise en ligne", detail: "L'outil est livré à votre nom, avec votre logo et vos couleurs. Aucune mention de moi chez vos clients." },
];

export default function Services() {
  return (
    <>
      <nav className="nav">
        <a href="/" className="nav-name">YM</a>
        <a href="/" className="nav-cv">Portfolio</a>
      </nav>

      <main className="services">
        <section>
          <h1 className="services-title">Automatisations en marque blanche pour les agences</h1>
          <p className="services-lead">
            Je construis des outils qui font à la place de vos clients une tâche répétitive.
            Vous les revendez sous votre marque, je m&apos;occupe du code et de la mise en ligne.
          </p>
          <a href={mail} className="btn btn-solid magnetic">Parler d&apos;un projet</a>
        </section>

        <section>
          <div className="section-head"><h2>Ce que je fais</h2></div>
          <dl className="skills">
            {offers.map((o) => (
              <div key={o.title}><dt>{o.title}</dt><dd>{o.text}</dd></div>
            ))}
          </dl>
        </section>

        <section>
          <div className="section-head"><h2>Exemples</h2></div>
          <dl className="skills">
            <div>
              <dt>ÉchoDevis</dt>
              <dd>
                Relance des devis sans réponse pour les artisans, en marque blanche : e-mails au logo et aux couleurs de l&apos;entreprise.{" "}
                <a href="https://echodevis.fr/agences" className="more" target="_blank" rel="noopener">Voir l&apos;offre pour les agences</a>
              </dd>
            </div>
            <div>
              <dt>Suivi des candidatures</dt>
              <dd>
                Import de mails et de PDF qui remplit les fiches tout seul, tableau de bord et relances.{" "}
                <a href="https://suivi-candidatures-ivory.vercel.app" className="more" target="_blank" rel="noopener">Tester la démo</a>
              </dd>
            </div>
          </dl>
        </section>

        <section>
          <div className="section-head"><h2>Déroulé et délais</h2></div>
          <ol className="card-visual steps">
            {steps.map((s) => <li key={s.label}><b>{s.label}</b><span>{s.detail}</span></li>)}
          </ol>
          <p className="sub-note services-note">Le délai dépend de l&apos;outil : il est écrit dans la proposition, avant tout engagement.</p>
        </section>

        <section className="contact">
          <div className="section-head"><h2>Contact</h2></div>
          <p>Écrivez-moi avec l&apos;objet « Projet d&apos;automatisation », en décrivant la tâche à automatiser.</p>
          <div className="contact-actions">
            <a href={mail} className="btn btn-solid btn-big magnetic">{email}</a>
          </div>
        </section>
      </main>

      <footer>
        <span>Yann Moukoulou, Île-de-France</span>
        <a href="/">Portfolio</a>
      </footer>
    </>
  );
}
