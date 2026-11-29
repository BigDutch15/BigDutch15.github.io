const linkedInUrl = 'https://www.linkedin.com/in/waynevandervelde/'
const githubUrl = 'https://github.com/BigDutch15'

const headline =
  'Engineering & Technology Leader | Platform, DevOps & Systems Integration | Modernizing Enterprise Systems | Building the Right Thing, the Right Way'

const highlights = [
  'At a national multi-brand healthcare services organization, re-platformed the commercial website off a legacy CMS onto a TypeScript front end and headless GraphQL CMS, cutting hundreds of thousands of dollars a year and moving releases from monthly to weekly.',
  "Rolled out iPad-based patient check-in to that organization's 1,100+ dental offices across 45 states, integrated with the practice management system.",
  'Replaced an OCR platform, cutting more than a hundred thousand dollars a year in licensing.',
  'Led a 14-person team of developers, architects, and DevOps engineers building a locomotive IoT platform.',
]

const focus = [
  'Modernizing legacy enterprise systems without disrupting the business',
  'Cloud-native architecture, event-driven microservices, and Infrastructure as Code',
  'DevOps maturity through CI/CD and platform engineering',
  'Building and coaching high-performing engineering teams',
  'Bridging product vision and technical execution',
]

function ExternalLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

function skipToAbout(event) {
  const heading = document.getElementById('about-heading')
  if (!heading) return
  event.preventDefault()
  history.pushState(null, '', '#about')
  heading.focus()
  heading.scrollIntoView({ block: 'start' })
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about" onClick={skipToAbout}>
        Skip to about
      </a>
      <main className="home">
        <header className="hero">
          <h1>Wayne VanderVelde</h1>
          <p className="headline">{headline}</p>
          <nav aria-label="Primary">
            <ul className="actions">
              <li>
                <ExternalLink className="button primary" href={linkedInUrl}>
                  View LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink className="button secondary" href={githubUrl}>
                  GitHub
                </ExternalLink>
              </li>
            </ul>
          </nav>
        </header>

        <section className="about" id="about" aria-labelledby="about-heading">
          <h2 id="about-heading" tabIndex={-1}>
            About
          </h2>
          <p>I help companies build the right thing, the right way.</p>
          <p>
            I started my career on the front lines, supporting the systems that run trucking
            terminals and logistics operations, then moved into business analysis, product
            ownership, and engineering leadership. That path means I see technology from every side:
            the user, the business, and the team building it.
          </p>

          <h3>A few highlights</h3>
          <ul>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3>What I focus on</h3>
          <ul>
            {focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p>I'm in my current role as a Principal Solutions Engineer.</p>
          <p>
            I've done this across healthcare, logistics, and IoT, and I'm always glad to connect
            with fellow technology leaders and people tackling hard modernization problems.
          </p>
        </section>

        <footer className="site-footer">
          <nav aria-label="Footer">
            <ul className="footer-links">
              <li>
                <ExternalLink href={linkedInUrl}>LinkedIn</ExternalLink>
              </li>
              <li>
                <ExternalLink href={githubUrl}>GitHub</ExternalLink>
              </li>
            </ul>
          </nav>
        </footer>
      </main>
    </>
  )
}
