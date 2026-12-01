import HomebuyerSlideshow from "@/components/HomebuyerSlideshow";
import Image from "next/image";
import Camera from "@/components/Camera";
import Doily from "@/components/Doily";
import Reveal from "@/components/Reveal";
import ToolkitTin from "@/components/ToolkitTin";
import { about, caseStudy, credit, contact, moodboard, nav, projects, runway, scrapbook, site, toolkit, workContent } from "@/lib/content";

/** Black band with scattered cream circles, used by the toolkit and projects sections. */
function Dots() {
  return (
    <>
      <span className="dot d1" /><span className="dot d2" /><span className="dot d3" />
      <span className="dot d4" /><span className="dot d5" />
    </>
  );
}

/** Heading with a big script first letter, e.g. "Work content". */
function DropCap({ text }: { text: string }) {
  return (
    <h2 className="dropcap">
      <span>{text[0]}</span>{text.slice(1)}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <nav className="nav">
        <a href="#top" className="monogram">{site.monogram}</a>
        <ul>
          {nav.map((item) => (
            <li key={item.href}><a href={item.href}>{item.label}</a></li>
          ))}
        </ul>
      </nav>

      {/* ============ HERO ============ */}
      <header id="top" className="hero">
        <div className="doily">
          <Doily />
          <div className="doily-text">
            <h1>{site.name}</h1>
            <p>{site.tagline}</p>
          </div>
        </div>
        <a className="scroll-cue" href="#about">scroll</a>
      </header>

      <main>
        {/* ============ ABOUT ============ */}
        <section id="about" className="about">
          <div className="polaroid-stack" data-reveal>
            <h2 className="tab">about me</h2>
            <div className="photo-backing" aria-hidden="true" />
            <figure className="polaroid back">
              <Image src={about.back} alt="" width={400} height={500} />
            </figure>
            <div className="folder-papers" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="folder-cover" aria-hidden="true" />
            <figure className="polaroid front">
              <Image src={about.front} alt="Maya Lulu taking a mirror selfie" width={1096} height={760} unoptimized />
            </figure>
          </div>

          <div className="note" data-reveal>
            <span className="lace-tape" aria-hidden="true" />
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <a className="sticky" href={site.resumeUrl} target="_blank" rel="noopener">TO DO:<br />click <u>here</u> for resume</a>
          </div>
        </section>

        {/* ============ DESIGN TOOLKIT ============ */}
        <section id="toolkit" className="band toolkit">
          <Dots />
          <h2 className="band-title" data-reveal>
            <span className="kicker">My</span> <span className="pill">Marketing</span> <span className="kicker">Toolkit</span>
          </h2>
          <ToolkitTin apps={toolkit.apps} />
        </section>

        {/* ============ WORK CONTENT ============ */}
        <section id="work" className="work">
          <div className="work-text" data-reveal>
            <DropCap text="Work content" />
            <p>{workContent.copy}</p>
          </div>
          <div className="phones">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="phone" data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="notch" />
                {i === 0 ? (
                  <div className="phone-media phone-media-visa">
                    <video src="/open-your.mp4" aria-label="Ardent Visa Platinum credit card campaign" autoPlay muted loop playsInline />
                  </div>
                ) : i === 1 ? (
                  <Image className="phone-graphic" src="/gold-star-behavior.jpg" alt="Gold Star Behavior, Ardent edition. Six habits for saving money and building credit." width={1080} height={1350} />
                ) : i === 2 ? (
                  <div className="phone-media phone-media-refinance">
                    <video src="/ardent-expert-refinance.mp4" aria-label="Ask an Ardent Expert. Why refinance a car loan?" autoPlay muted loop playsInline />
                  </div>
                ) : (
                  <HomebuyerSlideshow />
                )}
                <span className="phone-bar" aria-hidden="true"><i /><i /><b /><i /><i /></span>
              </div>
            ))}
          </div>
        </section>

        {/* ============ CAMPUS SCRAPBOOK ============ */}
        <section id="campus" className="scrapbook">
          <div className="scrap-left" data-reveal>
            <DropCap text="Campus scrapbook" />
            <p>{scrapbook.copy}</p>
          </div>
          <div className="campus-monitor" data-reveal>
            <div className="screen">
              <div className="campus-board">
                <div className="campus-carousel">
                  <HomebuyerSlideshow label="Meet the Board · Drexel Real Estate Club" sourcePrefix="/campus-" slideCount={11} />
                </div>
                {scrapbook.flyers.map(({ src, title }) => (
                  <a key={src} className="campus-flyer" href={src} target="_blank" rel="noreferrer" aria-label={`View ${title} flyer full size`}>
                    <Image src={src} alt={title} width={720} height={900} />
                  </a>
                ))}
                <div className="campus-flyer campus-video">
                  <video src="/chabad-sukkah.mp4" aria-label="Chabad sukkah-building reel" muted playsInline controls preload="metadata" />
                </div>
              </div>
            </div>
            <div className="monitor-stand" aria-hidden="true" />
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" className="band projects">
          <Dots />
          <h2 className="band-title left" data-reveal>
            <span className="kicker">My recent</span> <span className="pill">Projects</span>
          </h2>

          <div className="project-row">
            {/* magazine */}
            <div className="proj magazine" data-reveal>
              <span className="label-circle">{projects.magazine.label}</span>
              <div className="mag-cover">
                <Image src={projects.magazine.cover} alt="Magazine cover" width={420} height={560} />
                <strong>{projects.magazine.coverTitle}</strong>
                <ul><li>love</li><li>travel</li><li>lifestyle</li><li>friendship</li></ul>
              </div>
              <div className="mag-spread">
                <p className="contents">CONTENTS</p>
                <div className="spread-grid">
                  {projects.magazine.spread.map((src, i) => (
                    <figure key={src}>
                      <Image src={src} alt="" width={200} height={200} />
                      <figcaption>{String(i * 7 + 4).padStart(2, "0")}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <a className="proj-note" href={projects.magazine.href}>{projects.magazine.note}</a>
            </div>

            {/* invites */}
            <div className="proj invites" data-reveal>
              <span className="envelope" />
              <div className="card c-left">
                <svg viewBox="0 0 60 80" aria-hidden="true"><path d="M8 10 L52 10 L30 40 Z M30 40 L30 68 M18 70 L42 70" fill="none" stroke="#2b2622" strokeWidth="1.6" /><circle cx="36" cy="18" r="3" fill="#7a8b4c" /></svg>
                <span>cocktails<br />at eight</span>
              </div>
              <div className="card c-mid">
                <Image src={projects.invites.photo} alt="" width={300} height={400} />
                <span>the 25th</span>
              </div>
              <div className="card c-right">
                <span className="script-sm">Something Blue</span>
                <svg viewBox="0 0 40 90" aria-hidden="true"><path d="M12 6 L28 6 L26 44 Q20 50 14 44 Z M20 48 L20 78 M12 80 L28 80" fill="none" stroke="#2b2622" strokeWidth="1.5" /><path d="M14 24 L26 24 L25.5 42 Q20 47 14.5 42 Z" fill="#e9dca6" /></svg>
              </div>
              <span className="label-circle">{projects.invites.label}</span>
            </div>

            {/* couples print */}
            <div className="proj print" data-reveal>
              <span className="label-circle">{projects.print.label}</span>
              <div className="print-frame">
                <p>our story</p>
                <div className="print-grid">
                  {projects.print.photos.map((src) => <Image key={src} src={src} alt="" width={160} height={160} />)}
                </div>
                <small>est. 2021 · philadelphia</small>
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHERE IT ALL BEGAN ============ */}
        <section id="case-study" className="case">
          <div className="case-head" data-reveal>
            <p className="small-caps">where it all</p>
            <h2 className="began"><span>B</span>egan</h2>
            <p className="script">some early beginnings</p>
          </div>

          <div className="case-body">
            <div className="group-shot" data-reveal>
              <Image src={caseStudy.group} alt="Fashion week coverage" width={900} height={630} />
              <div className="filmstrip">
                {caseStudy.filmstrip.map((src) => <Image key={src} src={src} alt="" width={200} height={150} />)}
              </div>
            </div>

            <div className="bow-col" data-reveal>
              <svg className="bow" viewBox="0 0 120 130" aria-hidden="true">
                <path d="M60 50 C32 18 4 26 12 54 C18 72 44 64 60 50 Z M60 50 C88 18 116 26 108 54 C102 72 76 64 60 50 Z" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
                <path d="M57 54 Q48 90 34 124 M63 54 Q74 90 88 122" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                <ellipse cx="60" cy="51" rx="8" ry="7" fill="currentColor" />
              </svg>
              <p className="stamp-text">{caseStudy.stamp.map((w) => <span key={w}>{w}</span>)}</p>
            </div>

            <div className="frames-col" data-reveal>
              <div className="frames">
                {caseStudy.frames.map((frame, i) => (
                  <figure key={frame.caption} className={`frame ${i % 2 ? "tilt" : ""}`}>
                    <Image src={frame.image} alt={frame.caption} width={400} height={530} />
                    <figcaption>{frame.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="case-copy">{caseStudy.copy}</p>
            </div>
          </div>
        </section>

        {/* ============ MOODBOARD ============ */}
        <section id="moodboard" className="moodboard">
          <h2 className="script-title" data-reveal>moodboard</h2>
          <div className="collage" data-reveal>
            {moodboard.images.map((src, i) => (
              <Image key={src} className={`c c${i + 1}`} src={src} alt="" width={400} height={500} />
            ))}
            <div className="tv">
              <div className="tv-screen"><Image src={moodboard.tv} alt="" width={480} height={360} /></div>
              <div className="tv-knobs"><span /><span /></div>
              <span className="tv-legs" />
            </div>
            <span className="sticker">{site.monogram[0]}</span>
            {moodboard.words.map((word, i) => (
              <span key={word} className={`word w${i + 1}`}>{word}</span>
            ))}
          </div>
        </section>

        {/* ============ RUNWAY ============ */}
        <section id="runway" className="runway">
          <div className="runway-head" data-reveal>
            <p>{runway.title}</p>
            <span>{runway.looks.length} looks</span>
          </div>
          <div className="lineup" data-reveal>
            {runway.looks.map((src, i) => (
              <figure key={src}>
                <Image src={src} alt={`Look ${i + 1}`} width={300} height={510} />
                <figcaption>look {String(i + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="contact">
          <div className="camera-pile" data-reveal>
            {contact.pile.map((src, i) => (
              <Image key={src} className={`p p${i + 1}`} src={src} alt="" width={240} height={240} />
            ))}
            <Camera />
          </div>

          <div className="postcard" data-reveal>
            <div className="pc-left"><h2>Let&rsquo;s<br />Connect!</h2></div>
            <div className="pc-right">
              <div className="stamp"><Image src={contact.stamp} alt="" width={140} height={175} /></div>
              <span className="postmark" aria-hidden="true">with love</span>
              <p><span>email</span><a href={`mailto:${site.email}`}>{site.email}</a></p>
              <p><span>insta</span>{site.instagram}</p>
              <p><span>tiktok</span>{site.tiktok}</p>
            </div>
          </div>
          <span className="flower" aria-hidden="true">✿</span>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 {site.name}</span>
        <a className="credit" href={credit.href} target="_blank" rel="noopener noreferrer">
          <Image src={credit.logo} alt={credit.alt} width={52} height={52} />
        </a>
      </footer>

      <Reveal />
    </>
  );
}
