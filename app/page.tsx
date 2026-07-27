import EnergyCalculator from "./energy-calculator";

const roadmap = [
  {
    number: "01",
    title: "The foundations",
    description:
      "Make electrical and digital-systems fundamentals clear enough to use, not just memorize.",
    topics: ["Power vs. energy", "Binary systems", "Circuit fundamentals"],
    status: "Building now",
  },
  {
    number: "02",
    title: "The systems",
    description:
      "Connect the fundamentals to the equipment and systems that power real buildings.",
    topics: ["Building loads", "Distribution", "Energy use"],
    status: "Up next",
  },
  {
    number: "03",
    title: "The projects",
    description:
      "Turn each lesson into a documented, software-based engineering case study.",
    topics: ["Energy models", "Retrofit concepts", "Project reports"],
    status: "In progress",
  },
  {
    number: "04",
    title: "The future",
    description:
      "Build toward power systems, solar, batteries, and more efficient energy infrastructure.",
    topics: ["Solar", "Storage", "Generation"],
    status: "On the horizon",
  },
];

const videos = [
  {
    eyebrow: "Digital systems 101",
    title: "Binary arithmetic made easy",
    description:
      "Add, subtract, multiply, and divide binary numbers through clear, worked examples.",
    href: "https://www.youtube.com/watch?v=R3G0mjN8PBs",
    className: "video-arithmetic",
    visual: (
      <img
        className="video-thumbnail"
        src="https://i.ytimg.com/vi/R3G0mjN8PBs/hqdefault.jpg"
        alt=""
      />
    ),
  },
  {
    eyebrow: "Digital systems 101",
    title: "Why computers use 0s and 1s",
    description:
      "A beginner-first walkthrough of binary numbers and the logic underneath modern computers.",
    href: "https://www.youtube.com/watch?v=u122SNT3mh4",
    className: "video-binary",
    visual: (
      <div className="binary-visual" aria-hidden="true">
        <span>13</span>
        <small>10</small>
        <b>→</b>
        <span>1101</span>
        <small>2</small>
      </div>
    ),
  },
  {
    eyebrow: "Electrical fundamentals",
    title: "Power vs. energy",
    description:
      "The practical difference between kW and kWh, explained without hiding behind jargon.",
    href: "https://www.youtube.com/watch?v=cKtaFFwXw1o",
    className: "video-energy",
    visual: (
      <div className="energy-visual" aria-hidden="true">
        <span className="mini-bolt">ϟ</span>
        <b>POWER</b>
        <em>≠</em>
        <strong>ENERGY</strong>
        <span className="battery">
          <i />
          <i />
          <i />
        </span>
      </div>
    ),
  },
];

const featuredResource = {
  number: "001",
  title: "Binary arithmetic made easy",
  description:
    "Download this four-page challenge worksheet to practice binary addition, subtraction, multiplication, division, and complements.",
  href: "https://www.youtube.com/watch?v=R3G0mjN8PBs",
  worksheetHref: "/resources/binary-arithmetic-challenge-worksheet.pdf",
};

function LogoMark({
  compact = false,
  full = false,
}: {
  compact?: boolean;
  full?: boolean;
}) {
  return (
    <span
      className={`logo-mark${compact ? " compact" : ""}${full ? " full" : ""}`}
      aria-hidden="true"
    >
      <img src="/jperc-logo.png" alt="" />
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="jperc home">
          <LogoMark compact />
          <span>jperc</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#videos">Videos</a>
          <a href="#resources">Resources</a>
          <a href="#tools">Tools</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#current-build">Current build</a>
        </nav>

        <a
          className="header-link"
          href="https://www.youtube.com/@jperc5"
          target="_blank"
          rel="noreferrer"
        >
          YouTube
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="live-dot" aria-hidden="true" />
            EE · Power · Energy systems
          </p>
          <h1>
            Building knowledge.
            <br />
            <span>Brick by brick.</span>
          </h1>
          <p className="hero-intro">
            jperc is where electrical engineering becomes understandable:
            clear lessons, practical tools, and real project thinking—all built
            in public as the channel grows.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="https://www.youtube.com/@jperc5"
              target="_blank"
              rel="noreferrer"
            >
              Watch the channel
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#roadmap">
              See the build plan
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-system" aria-label="Electrical circuit illustration">
          <div className="system-label top">
            <span>JPRC—001</span>
            <span>60 HZ</span>
          </div>
          <div className="system-line line-left" />
          <div className="system-line line-right" />
          <LogoMark full />
          <div className="cell-symbol" aria-hidden="true">
            <i className="cell-long" />
            <i className="cell-short" />
            <i className="cell-long" />
            <i className="cell-short" />
          </div>
          <div className="system-label bottom">
            <span>LEARN</span>
            <span>BUILD</span>
            <span>SHARE</span>
          </div>
        </div>

        <p className="hero-index" aria-hidden="true">
          01 <span>/</span> 04
        </p>
      </section>

      <section className="manifesto section-shell">
        <p className="section-kicker">The idea</p>
        <div>
          <p>
            Don&apos;t wait until you know everything.
            <br />
            <strong>Learn one thing. Explain it clearly. Build the next thing.</strong>
          </p>
          <span>
            The website and the channel grow together—one lesson, one project,
            and one useful brick at a time.
          </span>
        </div>
      </section>

      <section className="videos section-shell" id="videos">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Latest lessons</p>
            <h2>Start with the fundamentals.</h2>
          </div>
          <a
            href="https://www.youtube.com/@jperc5"
            target="_blank"
            rel="noreferrer"
          >
            View all on YouTube <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="video-grid">
          {videos.map((video, index) => (
            <a
              className="video-card"
              href={video.href}
              target="_blank"
              rel="noreferrer"
              key={video.title}
              aria-label={`${video.title} on the jperc YouTube channel`}
            >
              <div className={`video-art ${video.className}`}>
                <span className="video-number">0{index + 1}</span>
                {video.visual}
                <span className="play-mark" aria-hidden="true">
                  ▶
                </span>
              </div>
              <div className="video-copy">
                <p>{video.eyebrow}</p>
                <h3>{video.title}</h3>
                <span>{video.description}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="resources section-shell" id="resources">
        <div className="section-heading resources-heading">
          <div>
            <p className="section-kicker">jperc resources</p>
            <h2>Worksheets that follow the lessons.</h2>
          </div>
          <p>
            This section will grow as new resources are created. The first
            worksheet will support the newest binary arithmetic lesson.
          </p>
        </div>

        <article className="resource-card">
          <div className="resource-copy">
            <div className="resource-meta">
              <span>Resource {featuredResource.number}</span>
              <span className="resource-status">Free PDF · 4 pages</span>
            </div>
            <h3>{featuredResource.title}</h3>
            <p>{featuredResource.description}</p>
          </div>
          <div className="resource-actions">
            <a
              className="resource-download"
              href={featuredResource.worksheetHref}
              download
            >
              Download worksheet <span aria-hidden="true">↓</span>
            </a>
            <a
              className="resource-watch"
              href={featuredResource.href}
              target="_blank"
              rel="noreferrer"
            >
              Watch lesson <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </section>

      <section className="tools section-shell" id="tools">
        <div className="section-heading tools-heading">
          <div>
            <p className="section-kicker">Tool 001 · Energy fundamentals</p>
            <h2>Power × time = energy.</h2>
          </div>
          <p>
            Turn watts and time into watt-hours and kilowatt-hours. It runs
            entirely in your browser—no downloads and no data collection.
          </p>
        </div>

        <div className="tool-layout">
          <div className="tool-intro">
            <span className="tool-index">PES—001</span>
            <h3>Energy calculator</h3>
            <p>
              Power tells you the rate electricity is being used. Energy tells
              you how much was used over time.
            </p>
            <div className="tool-example">
              <span>Example</span>
              <strong>1 kW × 3 hours = 3 kWh</strong>
            </div>
          </div>

          <EnergyCalculator />
        </div>
      </section>

      <section className="roadmap section-shell" id="roadmap">
        <div className="section-heading roadmap-heading">
          <div>
            <p className="section-kicker">The roadmap</p>
            <h2>How jperc gets built.</h2>
          </div>
          <p>
            Each stage supports the next, so the channel becomes a record of
            real learning—not a highlight reel made after the work is done.
          </p>
        </div>

        <div className="roadmap-list">
          {roadmap.map((step) => (
            <article className="roadmap-step" key={step.number}>
              <span className="roadmap-number">{step.number}</span>
              <div className="roadmap-copy">
                <div className="roadmap-title-row">
                  <h3>{step.title}</h3>
                  <span className="status">{step.status}</span>
                </div>
                <p>{step.description}</p>
                <ul aria-label={`${step.title} topics`}>
                  {step.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="current-build section-shell" id="current-build">
        <div className="build-card">
          <div className="build-copy">
            <p className="section-kicker">Current build · Project 001</p>
            <h2>Commercial office energy model</h2>
            <p>
              A self-directed student project exploring how a fictional
              commercial building uses electricity, what creates peak demand,
              and which retrofit ideas could be worth investigating.
            </p>
            <aside className="project-note" aria-label="Project scope">
              <strong>Student personal project</strong>
              <span>
                Conceptual and educational only—not professional engineering
                advice and not for construction or permitting.
              </span>
            </aside>
            <div className="build-status">
              <span className="live-dot" aria-hidden="true" />
              In progress
            </div>
          </div>

          <div className="build-map" aria-label="Project workflow">
            <div className="build-node complete">
              <span>01</span>
              <p>
                Utility data
                <small>Foundation set</small>
              </p>
              <b>✓</b>
            </div>
            <div className="build-node active">
              <span>02</span>
              <p>
                Baseline analysis
                <small>Building now</small>
              </p>
              <b>→</b>
            </div>
            <div className="build-node">
              <span>03</span>
              <p>
                Retrofit ideas
                <small>Next brick</small>
              </p>
              <b>·</b>
            </div>
            <div className="build-node">
              <span>04</span>
              <p>
                Case study + video
                <small>Share the result</small>
              </p>
              <b>·</b>
            </div>
          </div>
        </div>
      </section>

      <section className="closing section-shell">
        <LogoMark full />
        <p className="section-kicker">Follow the build</p>
        <h2>The first brick is already down.</h2>
        <p>
          Follow jperc as the lessons get clearer, the projects get deeper, and
          this site grows alongside the channel.
        </p>
        <a
          className="button button-primary"
          href="https://www.youtube.com/@jperc5"
          target="_blank"
          rel="noreferrer"
        >
          Continue on YouTube
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer>
        <a className="brand" href="#top">
          <LogoMark compact />
          <span>jperc</span>
        </a>
        <p>Electrical engineering, explained and built in public.</p>
        <span>© 2026 jperc</span>
      </footer>
    </main>
  );
}
