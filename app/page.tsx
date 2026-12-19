"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Sun,
  Moon,
  Mail,
  MapPin,
  Layers,
  Terminal,
  Database,
  Network,
  Brain,
  Smartphone,
  Code,
  ChevronRight,
  Box,
  Activity,
  Radio,
  Hand,
  ShoppingBag,
  Calendar,
  Check,
  X,
} from "lucide-react";
import Rail from "./rail";
import Trace from "./trace";
import Terrain from "./terrain";
import { projects, categories, skills, timeline } from "./data";
import stats from "./github.json";
const git = "https://github.com/ayoubouahidi",
  pdf = "/Ayoub-OUAHIDI-CV.pdf",
  email = "ouahidi.ayoub2002@gmail.com";
function Preview({ i, fr }: { i: number; fr: boolean }) {
  return (
    <div aria-hidden="true" className={"preview p" + i}>
      {i === 0 ? (
        <div className="browser">
          <small>● ● ●　 campus.hub</small>
          <b>
            <Calendar size={15} />{" "}
            {fr ? "Calendrier des clubs" : "Club calendar"}
          </b>
          <div className="event">
            <strong>42</strong>
            <span>
              Campus Hackathon
              <br />
              <small>1337 · Benguerir</small>
            </span>
            <Check size={15} />
          </div>
        </div>
      ) : i === 1 ? (
        <div className="nodes">
          {["NGINX", "PHP-FPM", "MariaDB"].map((v, j) => (
            <span key={v}>
              {j === 2 ? <Database /> : <Box />}
              {v}
            </span>
          ))}
        </div>
      ) : i === 2 ? (
        <div className="console">
          <span>●　irc / #1337</span>
          <code>
            → JOIN #1337
            <br />← 353 :ayoub guest
            <br />→ PRIVMSG #1337 :hello
          </code>
        </div>
      ) : i === 3 ? (
        <div className="signScan"><Hand size={46}/><span>FHAMNI · TFLite</span></div>
      ) : (
        <div className="store"><small>VIGOUR</small><b><ShoppingBag size={17}/> {fr ? "Boutique" : "Shop"}</b><span>{fr ? "Réserver une session" : "Book a session"} ↗</span></div>
      )}
    </div>
  );
}
export default function Home() {
  const [lang, L] = useState(0),
    [light, T] = useState(false),
    [filter, F] = useState(-1),
    [active, A] = useState(-1);
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    L(Number(localStorage.getItem("ao-lang") === "fr"));
    T(localStorage.getItem("ao-theme") === "light");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang ? "fr" : "en";
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [lang, light]);
  useEffect(() => {
    if (active >= 0) dlg.current?.showModal();
    else dlg.current?.close();
  }, [active]);
  const t = (a: string, b: string) => (lang ? b : a);
  const icons = [Code, Terminal, Smartphone, Brain, Layers, Database, Network];
  const chosen = projects[active];
  return (
    <>
      <a className="skip" href="#main">
        {t("Skip to content", "Aller au contenu")}
      </a>
      <header>
        <nav>
          <a className="brand" href="#main">
            <strong>
              ao<span>.</span>
            </strong>
            <span>Ayoub Ouahidi</span>
          </a>
          <div className="links">
            <a href="#work">{t("Work", "Projets")}</a>
            <a href="#about">{t("About", "Profil")}</a>
            <a href="#path">{t("Journey", "Parcours")}</a>
          </div>
          <div className="controls">
            <button
              aria-label={t("FR · Passer en français", "EN · Switch to English")}
              onClick={() => {
                L(1 - lang);
                localStorage.setItem("ao-lang", lang ? "en" : "fr");
              }}
            >
              {lang ? "EN" : "FR"}
            </button>
            <button
              aria-label={t("Switch theme", "Changer de thème")}
              onClick={() => {
                T(!light);
                localStorage.setItem("ao-theme", light ? "dark" : "light");
              }}
            >
              {light ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <a href="#contact">
              Contact <ArrowUpRight size={13} />
            </a>
          </div>
        </nav>
      </header>
      <main id="main">
        <section className="hero">
          <div className="intro">
            <div className="eyebrow">
              <i />
              {t("ENGINEERING PORTFOLIO", "PORTFOLIO D’INGÉNIERIE")}
            </div>
            <h1>
              Ayoub
              <br />
              Ouahidi<span>.</span>
            </h1>
            <h2>
              {t("Software developer", "Développeur logiciel")} <em>/</em> AI &
              Full-stack
            </h2>
            <p>
              {t(
                "From on-device intelligence to the systems behind connected applications.",
                "De l’intelligence embarquée aux systèmes qui font fonctionner les applications connectées.",
              )}
            </p>
            <div className="actions">
              <a className="primary" href="#work">
                {t("Explore projects", "Voir les projets")}{" "}
                <ArrowDown size={16} />
              </a>
              <a className="secondary" href={pdf} download>
                <Download size={15} /> {t("Download CV", "Télécharger le CV")}
              </a>
            </div>
            <div className="minor">
              <MapPin size={14} /> Benguerir, {t("Morocco", "Maroc")}{" "}
              <a href={git}>GitHub ↗</a>
            </div>
          </div>
          <div
            className="instrument"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--tilt",
                ((e.clientX - r.left) / r.width) * 5 - 2.5 + "deg",
              );
            }}
          >
            <div className="readout">
              <span>
                <Activity size={15} /> SIGNAL FIELD
              </span>
              <span>FIG. 01</span>
            </div>
            <div className="plot">
              <Terrain />
            </div>
            <div className="motto">
              <span>“The future is loading.”</span>
              <b>▮▮▮▮▮▯▯</b>
            </div>
          </div>
        </section>
        <section id="work">
          <div className="eyebrow">
            <i />
            {t("PROJECT ARCHIVE", "ARCHIVES")}
          </div>
          <div className="heading">
            <h2>
              {t("Selected work", "Projets choisis")}
              <em>.</em>
            </h2>
            <span className="mono">01 — 05</span>
          </div>
          <div className="filters">
            {[[t("All projects", "Tous les projets")], ...categories].map(
              (c, i) => (
                <button
                  aria-pressed={filter === i - 1}
                  key={i}
                  onClick={() => F(i - 1)}
                >
                  {c[lang] || c[0]}
                </button>
              ),
            )}
          </div>
          <Rail key={filter} lang={lang}>
            {projects.map(
              (p, i) =>
                (filter === -1 || p.cat === filter || (p.name === "FHAMNI" && filter === 1)) && (
                  <article key={p.name}>
                    <button className="card" onClick={() => A(i)}>
                      <Preview i={p.previewId} fr={!!lang} />
                      <div className="cardbody">
                        <small>
                          {categories[p.cat][lang]}　/　0{i + 1}
                        </small>
                        <h3>
                          {p.name}
                          <ArrowUpRight />
                        </h3>
                        <p>{p.desc[lang]}</p>
                        <label>{p.stack}</label>
                      </div>
                    </button>
                  </article>
                ),
            )}
          </Rail>
        </section>
        <section id="about">
          <div className="eyebrow">
            <i />
            {t("PROFILE", "PROFIL")}
          </div>
          <h2>
            {t("About me", "À propos")}
            <em>.</em>
          </h2>
          <p className="lead">
            {t(
              "I study at 1337 / UM6P in Benguerir and develop web and mobile applications. My work connects three interests: machine learning on smartphones, identity and permissions in web APIs, and the Linux services underneath them.",
              "Étudiant à 1337 / UM6P à Benguerir, je développe des applications web et mobiles. Mes projets relient trois centres d’intérêt : l’apprentissage automatique sur smartphone, la gestion des identités dans les API web et les services Linux sous-jacents.",
            )}
          </p>
          <h3>{t("Technical skills", "Compétences techniques")}</h3>
          <div className="skills">
            {skills.map((s, i) => {
              const Icon = icons[i];
              return (
                <details key={s[0]}>
                  <summary>
                    <Icon size={17} />
                    {s[lang]}
                    <ChevronRight size={14} />
                  </summary>
                  <p>{s[2]}</p>
                </details>
              );
            })}
          </div>
        </section>
        <section id="path">
          <div className="eyebrow">
            <i />
            {t("EXPERIENCE & EDUCATION", "EXPÉRIENCE ET FORMATION")}
          </div>
          <h2>
            {t("My journey", "Mon parcours")}
            <em>.</em>
          </h2>
          {timeline.map((x) => (
            <details className="row" key={x[1]}>
              <summary>
                <time>{x[0]}</time>
                {x[1]}
                <ChevronRight size={16} />
              </summary>
              <p>{x[2 + lang]}</p>
            </details>
          ))}
        </section>
        <section>
          <div className="eyebrow">
            <Radio size={14} /> GITHUB
          </div>
          <h2>
            {stats.total} {t("public repositories", "dépôts publics")}
            <em>.</em>
          </h2>
          <p>
            {t(
              "Primary languages and file types across public repositories",
              "Langages principaux et formats des dépôts publics",
            )}{" "}
            · {stats.date}
          </p>
          <p>{stats.languages.join("　/　")}</p>
          <a className="secondary" href={git}>
            @ayoubouahidi <ArrowUpRight size={16} />
          </a>
        </section>
        <section id="contact">
          <div className="eyebrow">
            <i /> CONTACT
          </div>
          <h2>
            {t("Get in touch", "Prenons contact")}
            <em>.</em>
          </h2>
          <a className="secondary" href={"mailto:" + email}>
            <Mail size={17} />
            {email}
          </a>
        </section>
      </main>
      <footer>
        ao.　/　Ayoub OUAHIDI{" "}
        <a href="#main">↑ {t("Back to top", "Haut de page")}</a>
      </footer>
      <dialog ref={dlg} onClose={() => A(-1)} aria-labelledby="case-title">
        <button
          className="close"
          aria-label={t("Close", "Fermer")}
          onClick={() => A(-1)}
        >
          <X />
        </button>
        {chosen && (
          <>
            <Preview i={chosen.previewId} fr={!!lang} />
            <small>
              {t("Illustrative preview", "Illustration du fonctionnement")}
            </small>
            <h2 id="case-title">{chosen.name}</h2>
            <label>{chosen.stack}</label>
            <Trace key={active} index={chosen.previewId} lang={lang} />
            <p>{chosen.detail[lang]}</p>
            {chosen.repo && <a className="primary" href={git + "/" + chosen.repo}>
              GitHub <ArrowUpRight size={16} />
            </a>}
          </>
        )}
      </dialog>
    </>
  );
}

