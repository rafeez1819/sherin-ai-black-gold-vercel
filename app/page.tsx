import Image from "next/image";
import Link from "next/link";

const metrics = [
  ["8,192", "Token context"],
  ["4 GB", "RAM target"],
  ["0.5 GB", "GPU target"],
  ["1 GB", "OS footprint"],
  ["24/7", "Real-world vision"],
  ["60 sec", "Heartbeat cycle"]
];

const architecture = [
  ["01", "Classification", "Understand incoming intent, context and signals."],
  ["02", "Memory", "Maintain structured context and audit trails."],
  ["03", "Reasoning", "Turn raw context into policy-aware decisions."],
  ["04", "Execution", "Route tasks into modular, traceable actions."]
];

const capabilities = [
  ["ZERO PAYLOAD", "Designed around keeping user data local while network communication carries identifiers/signals."],
  ["SELF-DEVELOPING", "The site describes a model designed to evolve through trusted, policy-compliant update flows."],
  ["SHERIN OS", "A lightweight AI-first environment described as a universal execution layer."],
  ["SHFS", "Content-addressed storage with encryption, signatures and tamper-evident audit chains."],
  ["REAL-WORLD VISION", "Heartbeat-based camera awareness with safety and privacy controls."],
  ["ZERO-SIGNAL", "The platform describes device-to-device connectivity and offline rescue concepts."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <Link href="#top" className="brand">
          <Image src="/sherin-logo.jpg" alt="Sherin" width={110} height={72} priority />
          <span>SHERIN <b>AI</b></span>
        </Link>
        <div className="navlinks">
          <a href="#architecture">Architecture</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#security">Security</a>
          <Link href="/investors">Investor Portal</Link>
        </div>
        <a className="navcta" href="#connect">Explore Sherin <span>↗</span></a>
      </nav>

      <section id="top" className="hero">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><i /> PRIVATE INTELLIGENCE SYSTEM</div>
          <h1>
            Intelligence that
            <span> stays yours.</span>
          </h1>
          <p>
            Sherin AI presents a privacy-first architecture combining memory,
            reasoning, execution, security and real-world awareness into one
            connected intelligence layer.
          </p>
          <div className="actions">
            <a className="goldbtn" href="#architecture">Explore Architecture <span>→</span></a>
            <a className="ghostbtn" href="#capabilities">View Capabilities</a>
          </div>
          <div className="hero-note"><span>◈</span> ZERO-PAYLOAD • AUDITABLE • POLICY-AWARE</div>
        </div>

        <div className="hero-mark">
          <div className="orb outer" />
          <div className="orb middle" />
          <div className="orb inner" />
          <Image src="/sherin-logo.jpg" alt="" width={640} height={360} className="logo-hero" priority />
        </div>
      </section>

      <section className="metrics">
        {metrics.map(([value, label]) => (
          <div className="metric" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section id="architecture" className="section">
        <div className="section-kicker">01 / CORE ARCHITECTURE</div>
        <div className="section-head">
          <h2>One intelligence layer.<br /><span>Four coordinated stages.</span></h2>
          <p>Sherin’s public site describes a layered model + OS + file-system ecosystem spanning classification, memory, reasoning and execution.</p>
        </div>
        <div className="arch-grid">
          {architecture.map(([num, title, copy]) => (
            <article className="arch-card" key={num}>
              <span className="num">{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className="line" />
            </article>
          ))}
        </div>
      </section>

      <section id="capabilities" className="section dark-panel">
        <div className="section-kicker">02 / SYSTEM CAPABILITIES</div>
        <div className="cap-grid">
          {capabilities.map(([title, copy], i) => (
            <article className="cap-card" key={title}>
              <span className="cap-index">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className="arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section id="security" className="security section">
        <div>
          <div className="section-kicker">03 / SHFS SECURITY</div>
          <h2>Every change leaves<br /><span>a cryptographic trail.</span></h2>
          <p>
            The public Sherin specification describes AES-256-GCM encryption,
            Ed25519 signatures, SHA-256 hash chains and Merkle-style audit
            structures for tamper-evident integrity.
          </p>
        </div>
        <div className="security-stack">
          <div><b>AES-256-GCM</b><span>Encrypted data at rest</span></div>
          <div><b>Ed25519</b><span>Signed updates & modules</span></div>
          <div><b>SHA-256</b><span>Hash-linked audit records</span></div>
          <div><b>TPM</b><span>Hardware-rooted trust concept</span></div>
        </div>
      </section>

      <section id="connect" className="connect">
        <div className="connect-glow" />
        <div className="section-kicker">04 / THE SHERIN LAYER</div>
        <h2>Build the intelligence layer<br /><span>around the human.</span></h2>
        <p>Architecture, security and automation — presented as one living system.</p>
        <div className="actions center">
          <a className="goldbtn" href="mailto:info@sherin.com">Contact Sherin <span>→</span></a>
          <Link className="ghostbtn" href="/investors">Investor Portal</Link>
        </div>
      </section>

      <footer>
        <div>© 2026 SHERIN AI</div>
        <div>SECURE INTELLIGENCE • PRIVACY FIRST</div>
      </footer>
    </main>
  );
}
