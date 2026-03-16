import { useState, useEffect } from 'react'
import './App.css'

// --- Interactive Widgets ---

function UrlBarDemo() {
  const [mode, setMode] = useState('file')

  return (
    <div className="demo-box">
      <div className="toggle-group">
        <button
          className={`toggle-btn ${mode === 'file' ? 'active' : ''}`}
          onClick={() => setMode('file')}
        >
          file://
        </button>
        <button
          className={`toggle-btn ${mode === 'http' ? 'active' : ''}`}
          onClick={() => setMode('http')}
        >
          http://
        </button>
      </div>
      <div className={`url-bar ${mode === 'http' ? 'active' : ''}`}>
        {mode === 'http' && <span className="lock">🔒</span>}
        <span className="protocol">{mode === 'file' ? 'file:///' : 'http://'}</span>
        <span className="path">
          {mode === 'file'
            ? 'Users/you/projects/site/index.html'
            : 'localhost:5173'}
        </span>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
        {mode === 'file'
          ? 'Reading directly from your hard drive. Simple but limited.'
          : 'Served by a local server — just like a real website, but only you can see it.'}
      </p>
    </div>
  )
}

function ServerDemo() {
  const [running, setRunning] = useState(false)

  return (
    <div className="demo-box">
      <div className="server-demo">
        <div className="computer">
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>💻</div>
          <div>Your Computer</div>
          <div className={`status ${running ? 'on' : 'off'}`}>
            {running ? '● server running' : '○ idle'}
          </div>
        </div>
        <div className="arrow">{running ? '→ http →' : '· · ·'}</div>
        <div className="browser">
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌐</div>
          <div>Browser</div>
          <div className={`status ${running ? 'on' : 'off'}`}>
            {running ? '● connected' : '○ waiting'}
          </div>
        </div>
      </div>
      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button
          className="toggle-btn"
          onClick={() => setRunning(!running)}
          style={running ? { borderColor: 'var(--success)', color: 'var(--success)' } : {}}
        >
          {running ? 'Stop Server' : 'Start Server'}
        </button>
      </div>
    </div>
  )
}

function HtmlVsReactDemo() {
  const [activeTab, setActiveTab] = useState('html')

  return (
    <div className="demo-box">
      <div className="toggle-group">
        <button
          className={`toggle-btn ${activeTab === 'html' ? 'active' : ''}`}
          onClick={() => setActiveTab('html')}
        >
          HTML
        </button>
        <button
          className={`toggle-btn ${activeTab === 'react' ? 'active' : ''}`}
          onClick={() => setActiveTab('react')}
        >
          React
        </button>
      </div>
      <div className="code-compare" style={{ gridTemplateColumns: '1fr' }}>
        <div className="code-panel">
          <div className="panel-header">
            {activeTab === 'html' ? 'index.html' : 'App.jsx'}
          </div>
          <pre>
            {activeTab === 'html'
              ? `<h1>Hello</h1>
<p>Count: 0</p>
<button>Click me</button>

<!-- Static. Nothing happens
     when you click. You'd need
     to write JavaScript separately
     to make it interactive. -->`
              : `function App() {
  const [count, setCount] = useState(0)

  return (
    <h1>Hello</h1>
    <p>Count: {count}</p>
    <button onClick={() => setCount(count + 1)}>
      Click me
    </button>
  )
}
// Interactive! The count updates
// when you click. Logic and UI
// live together.`}
          </pre>
        </div>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '12px' }}>
        {activeTab === 'html'
          ? 'HTML is like a printed page — it describes what things look like, but nothing responds to you.'
          : 'React combines structure and behavior. Your UI reacts to what you do. That\'s literally why it\'s called React.'}
      </p>
    </div>
  )
}

function ViteDemo() {
  const [step, setStep] = useState(0)
  const steps = [
    { label: 'You save a file', boxes: [true, false, false] },
    { label: 'Vite detects the change', boxes: [true, true, false] },
    { label: 'Browser updates instantly', boxes: [true, true, true] },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 3)
    }, 1500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="demo-box">
      <div className="vite-diagram">
        <div className={`vite-box ${steps[step].boxes[0] ? 'active' : ''}`}>
          Your Code
        </div>
        <span className="vite-arrow">→</span>
        <div className={`vite-box ${steps[step].boxes[1] ? 'active' : ''}`}>
          Vite
        </div>
        <span className="vite-arrow">→</span>
        <div className={`vite-box ${steps[step].boxes[2] ? 'active' : ''}`}>
          Browser
        </div>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
        {steps[step].label}
      </p>
    </div>
  )
}

function CounterDemo() {
  const [count, setCount] = useState(0)
  const [bumped, setBumped] = useState(false)

  const handleClick = (delta) => {
    setCount(c => c + delta)
    setBumped(true)
    setTimeout(() => setBumped(false), 120)
  }

  return (
    <div className="demo-box">
      <div className="counter-demo">
        <div className={`counter-display ${bumped ? 'bumped' : ''}`}>{count}</div>
        <div className="counter-buttons">
          <button className="counter-btn" onClick={() => handleClick(-1)}>
            -
          </button>
          <button className="counter-btn" onClick={() => handleClick(1)}>
            +
          </button>
          <button className="counter-btn" onClick={() => setCount(0)}>
            reset
          </button>
        </div>
        <div className="state-display">
          state = {'{'} count: <span>{count}</span> {'}'}
        </div>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '16px', textAlign: 'center' }}>
        Click the buttons. The number updates because React is tracking the <code>count</code> as <strong style={{ color: 'var(--text)' }}>state</strong> — a value that, when it changes, tells React to re-render.
      </p>
    </div>
  )
}

function ComponentTreeDemo() {
  const [highlighted, setHighlighted] = useState(null)

  const descriptions = {
    App: 'The root component. Everything else lives inside it.',
    Header: 'The title and subtitle at the top of the page.',
    ConceptSection: 'One concept — its title, explanation, and interactive demo.',
    InteractiveWidget: 'A mini app inside a concept. Like this one!',
  }

  return (
    <div className="demo-box">
      <div className="component-tree">
        <div
          className={`node ${highlighted === 'App' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('App')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<App>'}
        </div>
        <br />
        <div
          className={`node indent ${highlighted === 'Header' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('Header')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<Header />'}
        </div>
        <br />
        <div
          className={`node indent ${highlighted === 'ConceptSection' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('ConceptSection')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<ConceptSection>'}
        </div>
        <br />
        <div
          className={`node indent-2 ${highlighted === 'InteractiveWidget' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('InteractiveWidget')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<InteractiveWidget />'}
        </div>
        <br />
        <div
          className={`node indent ${highlighted === 'ConceptSection' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('ConceptSection')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<ConceptSection>'}
        </div>
        <br />
        <div
          className={`node indent-2 ${highlighted === 'InteractiveWidget' ? 'highlighted' : ''}`}
          onMouseEnter={() => setHighlighted('InteractiveWidget')}
          onMouseLeave={() => setHighlighted(null)}
        >
          {'<InteractiveWidget />'}
        </div>
      </div>
      <div className="component-preview">
        {highlighted
          ? descriptions[highlighted]
          : 'Hover over a component to see what it does.'}
      </div>
    </div>
  )
}

function PackageManagerDemo() {
  const [installed, setInstalled] = useState(false)
  const [lines, setLines] = useState([])

  const runInstall = () => {
    setInstalled(false)
    setLines([])
    const sequence = [
      { type: 'command', text: 'npm install react' },
      { type: 'output', text: 'Resolving dependencies...' },
      { type: 'output', text: 'Downloading react@19.0.0' },
      { type: 'output', text: 'Downloading react-dom@19.0.0' },
      { type: 'output', text: 'added 3 packages in 1.2s' },
    ]
    sequence.forEach((line, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, line])
        if (i === sequence.length - 1) setInstalled(true)
      }, (i + 1) * 500)
    })
  }

  return (
    <div className="demo-box">
      <div className="package-demo">
        <div className="terminal">
          {lines.length === 0 && (
            <div className="terminal-line" style={{ opacity: 1 }}>
              <span className="prompt">$</span>
              <span className="output" style={{ fontStyle: 'italic' }}>Click "Install" to simulate</span>
            </div>
          )}
          {lines.map((line, i) => (
            <div
              key={i}
              className="terminal-line"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {line.type === 'command' ? (
                <>
                  <span className="prompt">$</span>
                  <span className="command">{line.text}</span>
                </>
              ) : (
                <span className="output">{line.text}</span>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginTop: '12px', textAlign: 'center' }}>
          <button className="toggle-btn" onClick={runInstall}>
            {installed ? '✓ Installed' : 'Install'}
          </button>
        </div>
      </div>
    </div>
  )
}

function GitDemo() {
  const [commits, setCommits] = useState([
    { id: 'a1b2c3d', message: 'Initial commit', files: 19 },
  ])
  const [staged, setStaged] = useState([])
  const [files] = useState([
    { name: 'App.jsx', status: 'modified' },
    { name: 'concepts.md', status: 'modified' },
    { name: 'new-feature.jsx', status: 'new' },
  ])

  const stageFile = (name) => {
    if (!staged.includes(name)) {
      setStaged([...staged, name])
    }
  }

  const commitChanges = () => {
    if (staged.length === 0) return
    const newCommit = {
      id: Math.random().toString(36).substring(2, 9),
      message: `Update ${staged.length} file${staged.length > 1 ? 's' : ''}`,
      files: staged.length,
    }
    setCommits([newCommit, ...commits])
    setStaged([])
  }

  return (
    <div className="demo-box">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Changed files (click to stage)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {files.map(f => (
            <div
              key={f.name}
              onClick={() => stageFile(f.name)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '13px',
                padding: '6px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
                border: '1px solid var(--line)',
                background: staged.includes(f.name) ? 'var(--accent-strong)' : 'var(--bg-subtle)',
                color: staged.includes(f.name) ? '#fff' : 'var(--text)',
                transition: 'all 120ms ease',
              }}
            >
              <span style={{ color: staged.includes(f.name) ? '#4ade80' : (f.status === 'new' ? 'var(--accent-color)' : 'var(--text-muted)'), marginRight: '8px' }}>
                {f.status === 'new' ? '+' : '~'}
              </span>
              {f.name}
              {staged.includes(f.name) && <span style={{ float: 'right', fontSize: '11px' }}>staged</span>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button
          className="toggle-btn"
          onClick={commitChanges}
          style={staged.length > 0 ? { background: 'var(--accent-strong)', borderColor: 'var(--accent-strong)', color: '#fff' } : { opacity: 0.5 }}
        >
          {staged.length > 0 ? `Commit ${staged.length} file${staged.length > 1 ? 's' : ''}` : 'Stage files first'}
        </button>
      </div>

      <div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Commit history
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {commits.map((c, i) => (
            <div
              key={i}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '13px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--line)',
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'var(--accent-color)', minWidth: '60px' }}>{c.id}</span>
              <span style={{ color: 'var(--text)' }}>{c.message}</span>
              <span style={{ color: 'var(--text-muted)', marginLeft: 'auto', fontSize: '11px' }}>{c.files} files</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- Main App ---

function App() {
  return (
    <>
      <header className="site-header">
        <h1>Concepts</h1>
        <p className="subtitle">
          Everything I'm learning about building for the web, one concept at a time.
        </p>
      </header>

      {/* Concept 1: Webpage Files */}
      <section className="concept-section">
        <span className="section-label">files</span>
        <h2>What is a Webpage?</h2>
        <p className="explanation">
          A webpage is just a text file with a <code>.html</code> extension. Your
          browser reads it and turns the text into something visual. No app store,
          no installation — just a file.
        </p>
      </section>

      <hr className="section-divider" />

      {/* Concept 2: file:// vs http:// */}
      <section className="concept-section">
        <span className="section-label">protocols</span>
        <h2>file:// vs http://</h2>
        <p className="explanation">
          There are two ways to open a webpage. Toggle between them to see the
          difference.
        </p>
        <UrlBarDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 3: Local Server */}
      <section className="concept-section">
        <span className="section-label">servers</span>
        <h2>Local Server</h2>
        <p className="explanation">
          A local server is a tiny program running on your machine that serves
          your files over http:// — mimicking how a real website works, but only
          visible to you.
        </p>
        <ServerDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 4: HTML vs React */}
      <section className="concept-section">
        <span className="section-label">frameworks</span>
        <h2>HTML vs React</h2>
        <p className="explanation">
          HTML describes what a page looks like. React describes what a page
          <em> does</em>. Compare them side by side.
        </p>
        <HtmlVsReactDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 5: Vite */}
      <section className="concept-section">
        <span className="section-label">tools</span>
        <h2>Vite</h2>
        <p className="explanation">
          Vite is the engine that runs your React project. When you save a file,
          Vite instantly updates the browser — no manual refresh. Watch the cycle:
        </p>
        <ViteDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 6: State */}
      <section className="concept-section">
        <span className="section-label">react</span>
        <h2>State</h2>
        <p className="explanation">
          State is data that can change. When state changes, React re-renders the
          part of the page that depends on it. Try it:
        </p>
        <CounterDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 7: Components */}
      <section className="concept-section">
        <span className="section-label">react</span>
        <h2>Components</h2>
        <p className="explanation">
          In React, you build pages out of <strong>components</strong> — reusable
          pieces that each handle one job. This entire page is made of components
          nested inside each other. Hover to explore:
        </p>
        <ComponentTreeDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 8: Skills */}
      <section className="concept-section">
        <span className="section-label">ai tools</span>
        <h2>Skills</h2>
        <p className="explanation">
          A skill is a pre-built instruction set that gives your AI coding tool a new
          ability — like design, testing, or deployment. Instead of explaining what you
          want from scratch, you install a skill and the AI just knows how to do it.
          Think of them like plugins for your AI assistant.
        </p>
        <div className="demo-box">
          <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            <div style={{ marginBottom: '8px' }}><span style={{ color: 'var(--text)' }}>Without a skill:</span> "Make this look nice. Use good spacing, a clean font, light background, subtle borders..."</div>
            <div><span style={{ color: 'var(--text)' }}>With a skill:</span> "Use the frontend-design skill."</div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Concept 9: Package Managers */}
      <section className="concept-section">
        <span className="section-label">tools</span>
        <h2>Package Managers</h2>
        <p className="explanation">
          A package manager is like an app store for code. Instead of writing
          everything from scratch, you install packages — code other developers
          already built and shared.
        </p>
        <PackageManagerDemo />
      </section>

      <hr className="section-divider" />

      {/* Concept 10: Deploying */}
      <section className="concept-section">
        <span className="section-label">shipping</span>
        <h2>Deploying</h2>
        <p className="explanation">
          Deploying means putting your site on a server that's always on and always
          connected to the internet. Before deploying, your site only lives on your
          computer. After? Anyone with the URL can visit it.
        </p>
        <div className="demo-box">
          <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', lineHeight: '2', color: 'var(--text-muted)' }}>
            <div><span style={{ color: 'var(--text)' }}>Before:</span> http://localhost:5173 <span style={{ opacity: 0.5 }}>(only you)</span></div>
            <div style={{ color: 'var(--text)', fontSize: '16px' }}>↓ deploy ↓</div>
            <div><span style={{ color: 'var(--text)' }}>After:</span>{' '}
              <a href="https://emerald-cherry-qb3t.here.now/" target="_blank" rel="noopener" style={{ color: 'var(--accent-color)' }}>
                emerald-cherry-qb3t.here.now
              </a>{' '}
              <span style={{ opacity: 0.5 }}>(everyone)</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Concept 11: Static vs Dynamic */}
      <section className="concept-section">
        <span className="section-label">architecture</span>
        <h2>Static vs Dynamic</h2>
        <p className="explanation">
          A <strong>static</strong> site is just files — HTML, CSS, JavaScript — served
          as-is. No database, no server-side logic. A <strong>dynamic</strong> site
          generates pages on the fly based on data. This concepts site is static, which
          is why deploying it was so simple: just upload files.
        </p>
        <div className="demo-box">
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '140px', padding: '16px', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '12px', fontWeight: 500, marginBottom: '8px', color: 'var(--text)' }}>Static</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>Files served as-is. Blogs, portfolios, docs, this site.</div>
            </div>
            <div style={{ flex: 1, minWidth: '140px', padding: '16px', background: 'var(--bg-subtle)', borderRadius: '8px', border: '1px solid var(--line)' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '12px', fontWeight: 500, marginBottom: '8px', color: 'var(--text)' }}>Dynamic</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>Pages built on request. Social media, dashboards, e-commerce.</div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Concept 12: Git & Version Control */}
      <section className="concept-section">
        <span className="section-label">version control</span>
        <h2>Git</h2>
        <p className="explanation">
          Git tracks every change you make to your code. Think of it like "Save As"
          on steroids — it remembers not just the current version, but every version
          ever. If something breaks, you rewind.
        </p>
        <GitDemo />
      </section>
    </>
  )
}

export default App
