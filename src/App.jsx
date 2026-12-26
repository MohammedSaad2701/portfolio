import preview from './assets/portfolio-preview.jpg'

const tools = [
  ['React', 'Building the page from components and keeping related content together.'],
  ['CSS', 'Setting type, spacing, and color, then adapting the layout for smaller screens.'],
  ['Vite', 'Previewing changes locally and producing the final site build.'],
]

export default function App() {
  return (
    <div className="portfolio" id="top">
      <main>
        <div className="landing">
          <section className="intro" aria-labelledby="intro-title">
            <a className="wordmark" href="#top">
              <span className="wordmark__initials" aria-hidden="true">MS</span>
              Mohammed
            </a>
            <h1 className="intro-name" id="intro-title">
              <span className="intro-name__first">Mohammed</span>{' '}
              <span className="intro-name__last">
                <span className="visually-hidden">Saad</span>
                <svg aria-hidden="true" viewBox="0 0 620 390" fill="none">
                  <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path strokeWidth="8" d="M606 56 C588 -13 312 -4 155 50 C28 94 -20 151 41 218 C81 262 192 324 210 357 C233 403 53 370 68 340 C80 316 121 307 145 322" />
                    <path strokeWidth="12" d="M247 252 C226 229 182 284 199 287 C211 290 234 265 243 255 C225 287 238 295 258 280 L273 266 M314 252 C293 229 249 284 266 287 C278 290 301 265 310 255 C292 287 305 295 325 280 L340 266 M386 254 C362 230 320 284 337 288 C361 294 414 201 441 153 C419 200 386 264 382 279 C379 297 401 289 427 264" />
                  </g>
                </svg>
              </span>
            </h1>

            <div className="intro__action">
              <p className="eyebrow intro__role">Third-year CS student</p>
              <a className="work-link" href="#work">
                View my work <span aria-hidden="true">→</span>
              </a>
              <a className="intro__profile-link" href="#profile">My profile</a>
            </div>
          </section>

          <section className="about" id="about" aria-labelledby="about-title">
            <nav className="site-nav" aria-label="Portfolio">
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#toolkit">Toolkit</a>
              <a href="#profile">Profile</a>
            </nav>
            <div className="about__intro">
              <h2 id="about-title">Hi, I’m <span>Mohammed.</span> I’m a third-year computer science student building my portfolio with <span>React.</span></h2>
              <ul className="about__skills eyebrow">
                <li>Component-based development</li>
                <li>Responsive layouts</li>
                <li>Web typography</li>
              </ul>
            </div>

            <div className="about__bottom">
              <p className="eyebrow">Student profile</p>
              <div className="about__card">
                <strong>Mohammed Saad</strong>
                <p>Computer science · Third year</p>
                <button onClick={() => window.print()}>Print profile <span aria-hidden="true">↗</span></button>
              </div>
              <a className="about__current" href="#work">Currently building · Personal portfolio ↘</a>
            </div>
          </section>
        </div>

        <section className="statement" aria-labelledby="statement-title">
          <p className="eyebrow">My approach</p>
          <h2 id="statement-title">From a painting to a <em>React portfolio.</em></h2>
          <p>The starting point was a detail in a painting. I wanted its sweeping calligraphy to fill the screen, with my name layered over it.</p>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <h2 id="work-title">My work</h2>
          <article className="project">
            <img className="project__preview" src={preview} alt="The portfolio landing page with oversized ivory lettering over wine calligraphy" loading="lazy" />
            <div className="project__body">
              <h3>Personal portfolio</h3>
              <p>A responsive site built with React, with a wine-colored background inspired by calligraphic brushwork.</p>
              <ul className="project__stack" aria-label="Technologies">
                <li>React</li>
                <li>CSS</li>
                <li>Vite</li>
              </ul>
              <details className="project-notes">
                <summary>Read project notes</summary>
                <p>The desktop layout pairs the artwork with a narrow introduction panel. On phones, that panel moves below the name so the lettering has room to breathe.</p>
              </details>
            </div>
          </article>
        </section>
        <section className="chapter toolbox" id="toolkit">
          <div className="chapter-heading"><p className="eyebrow">Web development</p><h2>My toolkit</h2></div>
          <dl className="tool-list">{tools.map(([name, description]) => (
            <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
          ))}</dl>
        </section>

        <section className="chapter process">
          <div className="chapter-heading"><p className="eyebrow">Behind this project</p><h2>How it came together</h2></div>
          <ol className="steps">
            <li><h3>Find the visual direction</h3><p>Start with the painting’s brushwork and choose two wine tones for the background.</p></li>
            <li><h3>Shape the lettering</h3><p>Pair tall capitals with a handwritten signature that sweeps across the last few letters.</p></li>
            <li><h3>Test the layout</h3><p>Check the type, panel spacing, and navigation from a narrow phone to a desktop screen.</p></li>
          </ol>
        </section>

        <section className="chapter profile" id="profile">
          <div className="chapter-heading"><p className="eyebrow">Student profile</p><h2>Mohammed Saad</h2></div>
          <div>
            <dl className="profile-facts">
              <div><dt>Studies</dt><dd>Computer science, third year</dd></div>
              <div><dt>Current focus</dt><dd>Frontend web development</dd></div>
              <div><dt>Project</dt><dd>A personal portfolio built with React</dd></div>
            </dl>
            <button className="print-link" onClick={() => window.print()}>Print profile</button>
          </div>
        </section>

        <section className="chapter questions" id="faq">
          <div className="chapter-heading"><p className="eyebrow">FAQ</p><h2>A few questions</h2></div>
          <div>
            <details><summary>What inspired the colors?</summary><p>The background of a calligraphy painting inspired the pattern. Deep wine and muted red keep the brushstrokes visible behind the ivory lettering.</p></details>
            <details><summary>What are you working on now?</summary><p>I’m building this portfolio step by step as a third-year CS student. You can see the design and implementation in <a href="#work">my project notes</a>.</p></details>
          </div>
        </section>
      </main>
      <footer className="closing">
        <strong>Mohammed Saad</strong>
        <nav aria-label="Footer"><a href="#work">My work</a><a href="#profile">Profile</a><a href="#top">Back to top ↑</a></nav>
      </footer>
    </div>
  )
}
