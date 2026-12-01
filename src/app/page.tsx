import { ai, aiStat, experience, profile, projects, skills, uses } from "@/data/site";
import { Craft } from "@/components/Craft";
import { CopyEmail } from "@/components/CopyEmail";
import { Lanes } from "@/components/Lanes";
import { Projects } from "@/components/Projects";
import { Rail, type Section } from "@/components/Rail";
import { Reveal } from "@/components/Reveal";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { World } from "@/components/World";

const SECTIONS: Section[] = [
  { id: "top", name: "Intro" },
  { id: "craft", name: "How I work" },
  { id: "work", name: "Work" },
  { id: "skills", name: "Skills" },
  { id: "ai", name: "AI" },
  { id: "experience", name: "Experience" },
  { id: "contact", name: "Contact" },
];

const SWATCH: Record<string, string> = { petufit: "#cfe5cb", learnit: "#cfdcf7", saanjali: "#0b0912" };

export default function Home() {
  return (
    <>
      <Rail sections={SECTIONS} />

      <main id="main">
        <section id="top" data-w="home" className="hero wrap">
          <span className="eb ln"><span>{profile.role} · Delhi NCR</span></span>
          <h1>
            <span className="ln"><span style={{ animationDelay: ".05s" }}>I build interfaces</span></span>
            <span className="ln"><span style={{ animationDelay: ".12s" }}>people use <em>every day.</em></span></span>
          </h1>
          <p className="fade" style={{ animationDelay: ".22s" }}>{profile.intro}</p>
          <span className="chip fade" style={{ animationDelay: ".28s" }}><i />Frontend at Sigma World · open to senior roles</span>
          <div className="worlds fade" style={{ animationDelay: ".34s" }}>
            {projects.map((p) => (
              <a key={p.slug} className="world" href={`#p-${p.slug}`}>
                <i style={{ background: SWATCH[p.slug] }} />
                <span><b>{p.name}</b><small>{p.kind}</small></span>
              </a>
            ))}
          </div>
          <div className="row fade" style={{ animationDelay: ".4s" }}>
            <a className="btn primary" href="#work">See my work</a>
            <a className="btn" href="/resume.pdf">Résumé (PDF)</a>
          </div>
        </section>

        <section id="craft" data-w="care" className="craft">
          <Craft belief={profile.belief} />
        </section>

        <section id="work" className="sec wrap">
          <div className="head" data-w={projects[0].slug}>
            <div><span className="kick mono">Selected work</span><h2>Three products I built and shipped</h2></div>
            <p>Each one opens into the full story: the decisions, what they cost, and how to check them yourself.</p>
          </div>
          <Projects projects={projects} />
        </section>

        <section id="skills" data-w="skills" className="sec">
          <div className="wrap">
            <div className="head">
              <div><span className="kick mono">Skills</span><h2>What I&rsquo;m good with</h2></div>
              <p>Tap any skill to see where I used it, at work or in my own projects.</p>
            </div>
            <Skills skills={skills} uses={uses} />
          </div>
        </section>

        <section id="ai" data-w="ai" className="sec">
          <div className="wrap aiband">
            <div className="reveal">
              <span className="kick mono">Working with AI</span>
              <h2>Agents draft. Tests decide. <em>I ship.</em></h2>
              <p className="sub">AI makes me faster. It doesn&rsquo;t make the call.</p>
              <Lanes />
              <div className="stat"><b>{aiStat.v}</b><p>{aiStat.l}</p></div>
            </div>
            <ol className="ail">
              {ai.map((a) => <li key={a.t} className="reveal"><b>{a.t}</b><p>{a.d}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="experience" data-w="exp" className="sec">
          <div className="wrap">
            <div className="head">
              <div><span className="kick mono">Experience</span><h2>Where I&rsquo;ve worked</h2></div>
              <p>5+ years with React, Next.js and TypeScript, newest first.</p>
            </div>
            <Timeline jobs={experience} />
          </div>
        </section>

        <section id="contact" data-w="contact">
          <div className="wrap contact">
            <span className="kick mono">Contact</span>
            <h2>Building something people rely on? Let&rsquo;s talk.</h2>
            <p className="lead">I&rsquo;m open to senior frontend roles. Email is the quickest way to reach me.</p>
            <div className="mailrow">
              <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail email={profile.email} />
            </div>
            <div className="links">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="/resume.pdf">Résumé ↗</a>
            </div>
          </div>
          <footer className="foot wrap">© 2026 {profile.name} · Delhi NCR</footer>
        </section>
      </main>

      <World />
      <Reveal />
    </>
  );
}
