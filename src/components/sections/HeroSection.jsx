import React from 'react'
import {
  ArrowUpRight,
  FileText,
  ExternalLink,
  CheckCircle2,
  Terminal,
} from 'lucide-react'

export default function HeroSection({ typedText, terminalTab, setTerminalTab }) {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <h1 className="hero-reveal">
            Hi, I'm <span className="gradient-text">Muhammad Luqman</span>
          </h1>

          <div className="hero-reveal hero-typing-box">
            <span className="typing-text">&gt; {typedText}</span>
            <span className="typing-cursor" />
          </div>

          <p className="hero-reveal hero-bio">
            Passionate <strong>MERN Stack Developer</strong> &amp; Computer Science undergraduate
            from Dera Ismail Khan, Pakistan. I architect scalable full-stack web platforms,
            high-performance RESTful APIs, and responsive digital products with pixel-perfect GSAP animations.
          </p>

          <div className="hero-reveal hero-cta-group">
            <a href="#work" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title="Open Muhammad Luqman's CV"
            >
              <FileText size={18} color="var(--palette-primary)" />
              <span>Open CV</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="hero-reveal hero-tags">
            <span>
              <CheckCircle2 size={15} color="var(--palette-primary)" /> BS Computer Science (2026-Present)
            </span>
            <span>
              <CheckCircle2 size={15} color="var(--palette-gold)" /> Web Dev Trainer at Saylani
            </span>
            <span>
              <CheckCircle2 size={15} color="var(--palette-primary)" /> 1+ Yr Design at Prozila
            </span>
          </div>
        </div>

        {/* Interactive Code Terminal Sandbox */}
        <div className="hero-visual">
          <div className="code-window">
            <div className="code-window-bar">
              <div className="window-dots">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <div className="window-tabs">
                <span
                  className={`window-tab ${terminalTab === 'luqman.js' ? 'active' : ''}`}
                  onClick={() => setTerminalTab('luqman.js')}
                >
                  Luqman.js
                </span>
                <span
                  className={`window-tab ${terminalTab === 'stack.json' ? 'active' : ''}`}
                  onClick={() => setTerminalTab('stack.json')}
                >
                  Stack.json
                </span>
                <span
                  className={`window-tab ${terminalTab === 'system.sh' ? 'active' : ''}`}
                  onClick={() => setTerminalTab('system.sh')}
                >
                  terminal.sh
                </span>
              </div>
              <div className="window-badge">
                <span>● online</span>
              </div>
            </div>

            <div className="code-window-body">
              {terminalTab === 'luqman.js' && (
                <>
                  <div className="code-line">
                    <span className="line-no">1</span>
                    <span>
                      <span className="token-keyword">const</span>{' '}
                      <span className="token-var">developer</span> = &#123;
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">2</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">name</span>:{' '}
                      <span className="token-string">'Muhammad Luqman'</span>,
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">3</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">role</span>:{' '}
                      <span className="token-string">'Full-Stack MERN Developer'</span>,
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">4</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">location</span>:{' '}
                      <span className="token-string">'Dera Ismail Khan, Pakistan'</span>,
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">5</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">coreStack</span>: [
                      <span className="token-string">'MongoDB'</span>,{' '}
                      <span className="token-string">'Express'</span>,{' '}
                      <span className="token-string">'React'</span>,{' '}
                      <span className="token-string">'Node.js'</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">6</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">desktopStack</span>: [
                      <span className="token-string">'Electron.js'</span>,{' '}
                      <span className="token-string">'SQLite'</span>,{' '}
                      <span className="token-string">'Prisma'</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">7</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">passion</span>:{' '}
                      <span className="token-string">'Building high-performance software'</span>,
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">8</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">openForWork</span>:{' '}
                      <span className="token-keyword">true</span>,
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">9</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-fn">contact</span>() &#123;
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">10</span>
                    <span>
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="token-keyword">return</span>{' '}
                      <span className="token-string">'luqmandevelper@gmail.com'</span>;
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">11</span>
                    <span>&nbsp;&nbsp;&#125;</span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">12</span>
                    <span>&#125;;</span>
                  </div>
                </>
              )}

              {terminalTab === 'stack.json' && (
                <>
                  <div className="code-line">
                    <span className="line-no">1</span>
                    <span>&#123;</span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">2</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">"database"</span>: [
                      <span className="token-string">"MongoDB Atlas"</span>,{' '}
                      <span className="token-string">"Mongoose"</span>,{' '}
                      <span className="token-string">"SQLite"</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">3</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">"backend"</span>: [
                      <span className="token-string">"Node.js"</span>,{' '}
                      <span className="token-string">"Express.js"</span>,{' '}
                      <span className="token-string">"JWT Auth"</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">4</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">"frontend"</span>: [
                      <span className="token-string">"React 18"</span>,{' '}
                      <span className="token-string">"Tailwind CSS"</span>,{' '}
                      <span className="token-string">"GSAP"</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">5</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">"desktop"</span>: [
                      <span className="token-string">"Electron.js"</span>,{' '}
                      <span className="token-string">"Prisma ORM"</span>],
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">6</span>
                    <span>
                      &nbsp;&nbsp;<span className="token-property">"languages"</span>: [
                      <span className="token-string">"Pashto"</span>,{' '}
                      <span className="token-string">"Urdu"</span>,{' '}
                      <span className="token-string">"English"</span>,{' '}
                      <span className="token-string">"Saraiki"</span>]
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">7</span>
                    <span>&#125;</span>
                  </div>
                </>
              )}

              {terminalTab === 'system.sh' && (
                <>
                  <div className="code-line">
                    <span className="line-no">1</span>
                    <span>
                      <span className="token-comment"># Initializing MERN developer profile</span>
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">2</span>
                    <span>
                      <span className="token-keyword">$</span> whoami
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">3</span>
                    <span className="token-string">&gt; Muhammad Luqman (Full-Stack Engineer)</span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">4</span>
                    <span>
                      <span className="token-keyword">$</span> git status
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">5</span>
                    <span className="token-string">&gt; On branch main. Ready to ship production code!</span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">6</span>
                    <span>
                      <span className="token-keyword">$</span> npm run build
                    </span>
                  </div>
                  <div className="code-line">
                    <span className="line-no">7</span>
                    <span className="token-string" style={{ color: 'var(--palette-primary)' }}>
                      &gt; ✓ Compiled successfully in 0.42s (0 errors)
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="code-window-footer">
              <span className="terminal-indicator">
                <Terminal size={14} /> Node v20.12.0 · React 18 · Express
              </span>
              <span>UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
