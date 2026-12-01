import { Suspense } from "react";
import { aiBuilt, aiHelps, aiOwn, aiStat, craft, experience, profile, projects, skills, uses } from "@/data/site";
import { Craft } from "@/components/Craft";
import { CopyEmail } from "@/components/CopyEmail";
import { Lanes } from "@/components/Lanes";
import { Projects } from "@/components/Projects";
import { Rail, type Section } from "@/components/Rail";
import { Shell } from "@/components/Shell";
import { Reveal } from "@/components/Reveal";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { World } from "@/components/World";

const SECTIONS: Section[] = [
  { id: "top", name: "Intro" },
  { id: "work", name: "Work" },
  { id: "craft", name: "How I work" },
  { id: "experience", name: "Experience" },
  { id: "ai", name: "AI" },
  { id: "skills", name: "Skills" },
  { id: "contact", name: "Contact" },
];

export default function Home() {
  return (
    <>
      <Suspense fallback={null}><Rail sections={SECTIONS} /></Suspense>

      <main id="main" tabIndex={-1}>
        <section id="top" data-w="home" className="hero wrap">
          <div className="hero-l">
            <div className="in-head">
              <span className="eb">{profile.role} · Delhi NCR</span>
              <h1>I build interfaces <br />people use <em className="nw">every day.</em></h1>
            </div>
            <div className="in-desc">
              <p>{profile.intro}</p>
              <span className="chip"><i />Frontend at Sigma World · open to senior roles</span>
            </div>
            <div className="row in-cta">
              <a className="btn primary" href="#work">See my work</a>
              <a className="btn" href="/resume.pdf">Resume</a>
            </div>
          </div>
          <div className="in-term">
            <Suspense fallback={null}><Shell /></Suspense>
          </div>
        </section>

        <section id="work" className="sec">
          <div className="wrap" data-enter>
          <div className="head" data-w={projects[0].slug}>
            <div><span className="kick mono">Selected work</span><h2>Three products I built and shipped</h2></div>
            <p>Each one opens into the full story: the decisions, what they cost, and how to check them yourself.</p>
          </div>
          <Suspense fallback={null}><Projects projects={projects} /></Suspense>
          </div>
        </section>

        <section id="craft" data-w="care" className="craft">
          <Suspense fallback={null}><Craft belief={profile.belief} items={craft} /></Suspense>
        </section>

        <section id="experience" data-w="exp" className="sec">
          <div className="wrap" data-enter>
            <div className="head">
              <div><span className="kick mono">Experience</span><h2>Where I&rsquo;ve worked</h2></div>
              <p>5+ years with React, Next.js and TypeScript, newest first.</p>
            </div>
            <Suspense fallback={null}><Timeline jobs={experience} /></Suspense>
          </div>
        </section>

        <section id="ai" data-w="ai" className="sec">
          <div className="wrap" data-enter>
            <div className="aiband">
              <div>
                <span className="kick mono">Working with AI</span>
                <h2>Agents draft. Tests decide. <em>I ship.</em></h2>
                <p className="sub">I design the system and own the decisions. AI speeds up the drafting, inside boundaries I set.</p>
                <Suspense fallback={null}><Lanes /></Suspense>
                <div className="stat"><b>{aiStat.v}</b><p>{aiStat.l}</p></div>
              </div>
              <div className="owns">
                <div className="own-me">
                  <h3 className="mono">What I own</h3>
                  <ul>{aiOwn.map((a) => <li key={a.t}><b>{a.t}</b><span>{a.d}</span></li>)}</ul>
                </div>
                <div className="own-ai">
                  <h3 className="mono">Where AI helps</h3>
                  <ul>{aiHelps.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
              </div>
            </div>
            <div className="built">
              <h3 className="mono">AI I built into products, with guardrails</h3>
              <div className="built-row">
                {aiBuilt.map((a) => (
                  <article key={a.where} className="built-card">
                    <span className="mono">{a.where}</span>
                    <h4>{a.t}</h4>
                    <p>{a.d}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" data-w="skills" className="sec">
          <div className="wrap" data-enter>
            <div className="head">
              <div><span className="kick mono">Skills</span><h2>What I&rsquo;m good with</h2></div>
              <p>Tap any skill to see where I used it, at work or in my own projects.</p>
            </div>
            <Suspense fallback={null}><Skills skills={skills} uses={uses} /></Suspense>
          </div>
        </section>

        <section id="contact" data-w="contact">
          <div className="wrap contact" data-enter>
            <span className="kick mono">Contact</span>
            <h2>Building something people rely on? Let&rsquo;s talk.</h2>
            <p className="lead">I&rsquo;m open to senior frontend roles. Email is the quickest way to reach me.</p>
            <div className="mailrow">
              <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
              <Suspense fallback={null}><CopyEmail email={profile.email} /></Suspense>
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

      <Suspense fallback={null}><World /></Suspense>
      <Suspense fallback={null}><Reveal /></Suspense>
    </>
  );
}
