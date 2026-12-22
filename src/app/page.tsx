import { Suspense } from "react";
import { craft, experience, profile, projects, skills, uses } from "@/data/site";
import { Craft } from "@/components/Craft";
import { CopyEmail } from "@/components/CopyEmail";
import { Rail, type Section } from "@/components/Rail";
import { Reach } from "@/components/Reach";
import { Reveal } from "@/components/Reveal";
import { Skills } from "@/components/Skills";
import { StackChips } from "@/components/StackChips";
import { Stage } from "@/components/Stage";
import { Timeline } from "@/components/Timeline";
import { World } from "@/components/World";
import "./home.css";

const SECTIONS: Section[] = [
  { id: "top", name: "Intro" },
  { id: "work", name: "Work" },
  { id: "experience", name: "Experience" },
  { id: "craft", name: "How I work" },
  { id: "skills", name: "Skills" },
  { id: "contact", name: "Contact" },
];

export default function Home() {
  return (
    <>
      <Suspense fallback={null}><Rail sections={SECTIONS} /></Suspense>

      <main id="main" tabIndex={-1} className="home">
        <section id="top" data-w="home" className="hero wrap">
          <div className="hero-l">
            <div className="in-head">
              <h1>Senior Frontend <em>Engineer</em></h1>
              <span className="chip"><i />Now at Sigma World</span>
            </div>
            <div className="in-desc">
              <p>{profile.intro.split("Frontend is more than layout to me:")[0]}<strong className="hi">Frontend is more than layout to me:</strong>{profile.intro.split("Frontend is more than layout to me:")[1]}</p>
            </div>
            <div className="row in-cta">
              <a className="btn accent" href="/resume.pdf">Resume<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
            </div>
            <StackChips />
          </div>
          <Suspense fallback={null}><Reach /></Suspense>
        </section>

        <section id="work" className="sec">
          <div className="wrap" data-enter>
            <div className="head" data-w={projects[0].slug}><div><span className="kick mono">Selected work</span><h2>What I build after work</h2></div></div>
            <Suspense fallback={null}><Stage projects={projects} /></Suspense>
          </div>
        </section>

        <section id="experience" data-w="exp" className="sec">
          <div className="wrap" data-enter>
            <div className="head"><div><span className="kick mono">Experience</span><h2>Where I&rsquo;ve worked</h2></div></div>
            <Suspense fallback={null}><Timeline jobs={experience.map((j) => ({ ...j, points: j.points.slice(0, 3) }))} /></Suspense>
          </div>
        </section>

        <section id="craft" data-w="care" className="craft">
          <Suspense fallback={null}><Craft belief={profile.belief} items={craft} /></Suspense>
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
            <p className="lead">I&rsquo;m based in Delhi NCR and open to senior frontend roles across India.</p>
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
          <footer className="foot wrap">© 2026 {profile.name}</footer>
        </section>
      </main>

      <Suspense fallback={null}><World /></Suspense>
      <Suspense fallback={null}><Reveal /></Suspense>
    </>
  );
}
