import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleHelp,
  Clock3,
  Download,
  FileText,
  Folder,
  Grid2X2,
  Languages,
  LayoutTemplate,
  Menu,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  Settings,
  Sparkles,
  Subtitles,
  UploadCloud,
  Video,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";

type Screen =
  | "landing"
  | "login"
  | "signup"
  | "dashboard"
  | "upload"
  | "processing"
  | "editor"
  | "export"
  | "billing";

const screens: { id: Screen; label: string }[] = [
  { id: "landing", label: "Landing" },
  { id: "login", label: "Login" },
  { id: "signup", label: "Sign up" },
  { id: "dashboard", label: "Dashboard" },
  { id: "upload", label: "Upload & setup" },
  { id: "processing", label: "Processing" },
  { id: "editor", label: "Editor" },
  { id: "export", label: "Export" },
  { id: "billing", label: "Billing" },
];

const videoImage = "/assets/cinematic-mumbai.png";

function Button({
  children,
  variant = "primary",
  disabled,
  loading,
  className = "",
  onClick,
}: {
  children: ReactNode;
  variant?: "primary" | "outline" | "quiet";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      className={`button button-${variant} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <span className="spinner" />}
      {children}
    </button>
  );
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Subscript home">
      <span className="logo-mark">
        <span />
        <span />
        <span />
      </span>
      SUBSCRIPT
    </button>
  );
}

function ScreenPicker({
  screen,
  setScreen,
}: {
  screen: Screen;
  setScreen: (screen: Screen) => void;
}) {
  return (
    <label className="screen-picker">
      <Grid2X2 size={15} />
      <select value={screen} onChange={(event) => setScreen(event.target.value as Screen)}>
        {screens.map((item) => (
          <option value={item.id} key={item.id}>
            {item.label}
          </option>
        ))}
      </select>
      <ChevronDown size={14} />
    </label>
  );
}

function MarketingNav({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="marketing-nav">
      <Logo onClick={() => setScreen("landing")} />
      <nav className={open ? "nav-links open" : "nav-links"}>
        <a href="#how">How it works</a>
        <a href="#templates">Templates</a>
        <a href="#pricing">Pricing</a>
      </nav>
      <div className="nav-actions">
        <ScreenPicker screen="landing" setScreen={setScreen} />
        <Button variant="quiet" onClick={() => setScreen("login")}>
          Log in
        </Button>
        <Button onClick={() => setScreen("signup")}>
          Start captioning <ArrowRight size={15} />
        </Button>
      </div>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}

function VideoFrame({ vertical = false, label }: { vertical?: boolean; label?: string }) {
  return (
    <div className={vertical ? "video-frame vertical" : "video-frame"}>
      <img src={videoImage} alt="Filmmaker walking through Mumbai at blue hour" />
      {label && <span className="video-label">{label}</span>}
      <button className="video-play" aria-label="Play video">
        <Play size={17} fill="currentColor" />
      </button>
      <div className="caption-overlay">
        Some stories deserve to be <strong>felt.</strong>
      </div>
    </div>
  );
}

function Landing({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [faq, setFaq] = useState(0);
  return (
    <div>
      <MarketingNav setScreen={setScreen} />
      <main>
        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot" /> AI captioning for professional editors
          </div>
          <h1>
            Captions with
            <br />
            <em>editorial instinct.</em>
          </h1>
          <p>
            Turn raw footage into precise, beautifully styled captions—without leaving your
            creative flow.
          </p>
          <div className="hero-actions">
            <Button onClick={() => setScreen("upload")}>
              Caption a video <ArrowRight size={15} />
            </Button>
            <Button variant="outline">
              <Play size={15} /> Watch 1:12
            </Button>
          </div>
          <div className="hero-meta">
            <span>01 / WORKFLOW</span>
            <span>Trusted by 2,400+ editors</span>
          </div>
        </section>

        <section className="comparison section-wrap">
          <div className="comparison-grid">
            <VideoFrame label="RAW FOOTAGE" />
            <VideoFrame label="WITH SUBSCRIPT" />
          </div>
          <p className="comparison-note">Drag to compare</p>
        </section>

        <section className="section-wrap section-space" id="how">
          <SectionHead number="02" title="From timeline to type, in three moves." />
          <div className="steps-grid">
            {[
              ["01", "Drop your cut", "Upload MP4, MOV or paste a Frame.io link. Up to 4K."],
              ["02", "Direct the style", "Choose language, pacing and a caption system."],
              ["03", "Refine & export", "Perfect every word, then export ready for your NLE."],
            ].map(([num, title, body]) => (
              <article className="step" key={num}>
                <span>{num}</span>
                <div className="step-icon">
                  {num === "01" ? (
                    <UploadCloud />
                  ) : num === "02" ? (
                    <WandSparkles />
                  ) : (
                    <Download />
                  )}
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="templates section-space" id="templates">
          <div className="section-wrap">
            <SectionHead number="03" title="Type that knows its role." light />
            <div className="template-row">
              {["Editorial", "Minimal", "Documentary", "Kinetic"].map((name, index) => (
                <article className="template-card" key={name}>
                  <div className={`template-preview preview-${index}`}>
                    {index === 0 && (
                      <span>
                        The city moves
                        <br />
                        <b>at its own pace.</b>
                      </span>
                    )}
                    {index === 1 && <span>Keep it simple.</span>}
                    {index === 2 && <span>“Yeh kahani abhi baaki hai.”</span>}
                    {index === 3 && (
                      <span>
                        MAKE
                        <br />
                        THE CUT.
                      </span>
                    )}
                  </div>
                  <div>
                    <span>{name}</span>
                    <small>0{index + 1}</small>
                  </div>
                </article>
              ))}
            </div>
            <Button variant="outline" className="light-button">
              Browse all 24 templates <ArrowRight size={15} />
            </Button>
          </div>
        </section>

        <section className="section-wrap section-space">
          <SectionHead number="04" title="Built for the final 10%." />
          <div className="features-grid">
            <article className="feature-main">
              <div className="feature-copy">
                <Languages size={20} />
                <span className="label">CONTEXT-AWARE TRANSCRIPTION</span>
                <h3>Hinglish, understood.</h3>
                <p>
                  Natural code-switching, proper names and industry terminology—transcribed as
                  they were meant.
                </p>
              </div>
              <div className="transcript-demo">
                <span className="time">00:12.08</span>
                <p>
                  Look, <u>brief simple tha</u>—make it feel cinematic, but not too polished.
                </p>
                <span className="confidence">96% CONFIDENCE</span>
              </div>
            </article>
            {[
              [Zap, "Frame-accurate timing", "Captions lock to speech with editable in and out points."],
              [LayoutTemplate, "Brand systems", "Save fonts, placement and motion as reusable presets."],
              [FileText, "Edit by transcript", "Cut filler words and update the timeline from the text."],
              [Subtitles, "NLE-ready exports", "MP4, ProRes 4444, SRT and XML—no awkward round trip."],
            ].map(([Icon, title, body]) => {
              const FeatureIcon = Icon as typeof Zap;
              return (
                <article className="feature-small" key={title as string}>
                  <FeatureIcon size={20} />
                  <h3>{title as string}</h3>
                  <p>{body as string}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section-wrap section-space" id="pricing">
          <SectionHead number="05" title="Pay for output, not idle time." />
          <div className="pricing-grid">
            <PricingCard
              name="Starter"
              price="₹899"
              note="120 minutes · Never expires"
              features={["Full editor access", "1080p MP4 + SRT", "12 caption templates"]}
            />
            <PricingCard
              name="Studio"
              price="₹2,499"
              note="400 minutes · Never expires"
              features={["Everything in Starter", "4K + transparent export", "Brand kits & team review"]}
              featured
            />
            <PricingCard
              name="Post house"
              price="Custom"
              note="For teams producing at scale"
              features={["Pooled token balance", "Custom terminology", "Priority processing"]}
            />
          </div>
        </section>

        <section className="section-wrap section-space faq-section">
          <SectionHead number="06" title="Questions, answered plainly." />
          <div className="faq-list">
            {[
              ["What counts as one minute?", "One minute is based on the uploaded media duration. Re-exports and edits never use more tokens."],
              ["Can I use my own fonts?", "Yes. Upload licensed OTF or TTF files to any brand kit and reuse them across projects."],
              ["Is my client footage private?", "Yes. Files are encrypted in transit and at rest, and are never used to train shared models."],
              ["Does it work with Premiere Pro?", "Yes. Export SRT, XML, transparent ProRes overlays, or a final MP4 for Premiere and Resolve."],
            ].map(([question, answer], index) => (
              <button className="faq-item" key={question} onClick={() => setFaq(index)}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{question}</strong>
                  {faq === index && <p>{answer}</p>}
                </div>
                {faq === index ? <X size={18} /> : <Plus size={18} />}
              </button>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div>
          <Logo onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
          <h2>Your captions should feel as considered as your cut.</h2>
          <Button onClick={() => setScreen("signup")}>
            Start captioning <ArrowRight size={15} />
          </Button>
        </div>
        <div className="footer-bottom">
          <span>© 2025 SUBSCRIPT</span>
          <div>
            <a href="#">Instagram</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <span>MUMBAI / 18:32 IST</span>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({
  number,
  title,
  light,
}: {
  number: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className={`section-head ${light ? "light" : ""}`}>
      <span>{number}</span>
      <h2>{title}</h2>
    </div>
  );
}

function PricingCard({
  name,
  price,
  note,
  features,
  featured,
}: {
  name: string;
  price: string;
  note: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <article className={`pricing-card ${featured ? "featured" : ""}`}>
      <div className="pricing-top">
        <span className="label">{name}</span>
        {featured && <span className="tag">BEST VALUE</span>}
      </div>
      <h3>{price}</h3>
      <p>{note}</p>
      <ul>
        {features.map((feature) => (
          <li key={feature}>
            <Check size={15} /> {feature}
          </li>
        ))}
      </ul>
      <Button variant={featured ? "primary" : "outline"}>{price === "Custom" ? "Talk to us" : "Buy tokens"}</Button>
    </article>
  );
}

function Auth({
  mode,
  setScreen,
}: {
  mode: "login" | "signup";
  setScreen: (screen: Screen) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const submit = () => {
    setLoading(true);
    setError(false);
    window.setTimeout(() => {
      setLoading(false);
      setScreen("dashboard");
    }, 650);
  };
  return (
    <div className="auth-page">
      <div className="auth-nav">
        <Logo onClick={() => setScreen("landing")} />
        <ScreenPicker screen={mode} setScreen={setScreen} />
      </div>
      <div className="auth-aside">
        <span className="label">A NOTE FOR EDITORS</span>
        <blockquote>“Finally, captions that don’t make every reel look the same.”</blockquote>
        <p>— Aisha Mehra, Film Editor</p>
      </div>
      <main className="auth-main">
        <div className="auth-form">
          <span className="label">{mode === "login" ? "WELCOME BACK" : "START YOUR FIRST CUT"}</span>
          <h1>{mode === "login" ? "Log in to your studio." : "Create your studio."}</h1>
          <p>
            {mode === "login"
              ? "Your projects, templates and brand kits are waiting."
              : "20 minutes included. No card required."}
          </p>
          <Button variant="outline" className="wide">
            <span className="google-g">G</span> Continue with Google
          </Button>
          <div className="or"><span>OR</span></div>
          <label className="field">
            <span>Email address</span>
            <input type="email" placeholder="you@studio.com" />
          </label>
          <label className={`field ${error ? "has-error" : ""}`}>
            <span>Password</span>
            <input type="password" placeholder="At least 8 characters" />
            {error && <small>Password must contain at least 8 characters.</small>}
          </label>
          {mode === "signup" && (
            <label className="check-row">
              <input type="checkbox" /> I agree to the Terms and Privacy Policy.
            </label>
          )}
          <Button className="wide" loading={loading} onClick={submit}>
            {mode === "login" ? "Log in" : "Create account"} <ArrowRight size={15} />
          </Button>
          <button className="text-link" onClick={() => setScreen(mode === "login" ? "signup" : "login")}>
            {mode === "login" ? "New here? Create an account" : "Already have an account? Log in"}
          </button>
          {mode === "signup" && (
            <button className="state-demo" onClick={() => setError(!error)}>
              Toggle error state
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

function AppShell({
  screen,
  setScreen,
  children,
}: {
  screen: Screen;
  setScreen: (screen: Screen) => void;
  children: ReactNode;
}) {
  const [menu, setMenu] = useState(false);
  return (
    <div className="app-shell">
      <aside className={menu ? "app-sidebar open" : "app-sidebar"}>
        <div className="sidebar-top">
          <Logo onClick={() => setScreen("landing")} />
          <button className="sidebar-close" onClick={() => setMenu(false)}>
            <X size={18} />
          </button>
        </div>
        <nav>
          <button className={screen === "dashboard" ? "active" : ""} onClick={() => setScreen("dashboard")}>
            <Grid2X2 size={18} /> Projects
          </button>
          <button className={screen === "upload" ? "active" : ""} onClick={() => setScreen("upload")}>
            <UploadCloud size={18} /> New caption
          </button>
          <button>
            <LayoutTemplate size={18} /> Brand kits
          </button>
          <button className={screen === "billing" ? "active" : ""} onClick={() => setScreen("billing")}>
            <Zap size={18} /> Billing
          </button>
        </nav>
        <div className="sidebar-bottom">
          <div className="token-card">
            <div><span>164 min</span><Zap size={14} /></div>
            <div className="mini-progress"><span style={{ width: "68%" }} /></div>
            <small>Token balance</small>
          </div>
          <button><CircleHelp size={18} /> Help & shortcuts</button>
          <button><Settings size={18} /> Settings</button>
          <div className="profile"><span>AM</span><div><b>Arjun Malhotra</b><small>Studio plan</small></div><MoreHorizontal size={17} /></div>
        </div>
      </aside>
      <div className="app-content">
        <div className="mobile-appbar">
          <button onClick={() => setMenu(true)}><Menu size={20} /></button>
          <Logo />
          <span>AM</span>
        </div>
        <div className="screen-switch"><ScreenPicker screen={screen} setScreen={setScreen} /></div>
        {children}
      </div>
    </div>
  );
}

function Dashboard({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [view, setView] = useState<"projects" | "empty" | "error">("projects");
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(false), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);
  return (
    <div className="app-page dashboard">
      <header className="page-header">
        <div><span className="label">GOOD EVENING, ARJUN</span><h1>Your studio</h1></div>
        <Button onClick={() => setScreen("upload")}><Plus size={16} /> New project</Button>
      </header>
      <div className="toolbar">
        <label className="search"><Search size={17} /><input placeholder="Search projects" /></label>
        <div className="tabs">
          <button className={view === "projects" ? "active" : ""} onClick={() => setView("projects")}>All projects</button>
          <button onClick={() => setView("empty")}>Empty state</button>
          <button onClick={() => setView("error")}>Errors</button>
        </div>
        <button className="filter-button">Last edited <ChevronDown size={14} /></button>
      </div>
      {view === "projects" ? (
        <>
          <section className="folders">
            <div className="subhead"><h2>Client folders</h2><button>View all <ArrowRight size={14} /></button></div>
            <div className="folder-grid">
              {[
                ["Zoya Films", "12 projects"],
                ["Sunday Studio", "8 projects"],
                ["Personal", "4 projects"],
              ].map(([name, count]) => (
                <button className="folder-card" key={name}>
                  <Folder size={20} /><div><b>{name}</b><span>{count}</span></div><ArrowRight size={16} />
                </button>
              ))}
              <button className="folder-card new-folder"><Plus size={18} /> New folder</button>
            </div>
          </section>
          <section className="projects">
            <div className="subhead"><h2>Recent projects</h2><span>8 projects</span></div>
            <div className="project-grid">
              <ProjectCard title="Monsoon in Mumbai" meta="00:48 · Edited 12 min ago" onClick={() => setScreen("editor")} />
              <ProjectCard title="Saffron House — Launch" meta="01:24 · Ready to edit" filter="warm" onClick={() => setScreen("editor")} />
              <ProjectCard title="Rhea & Kabir" meta="00:34 · Processing 62%" processing onClick={() => setScreen("processing")} />
              <ProjectCard title="Sunday Sessions — 04" meta="02:10 · Edited yesterday" filter="cool" onClick={() => setScreen("editor")} />
            </div>
          </section>
        </>
      ) : view === "empty" ? (
        <EmptyState onClick={() => setScreen("upload")} />
      ) : (
        <div className="error-state">
          <CircleAlert size={25} />
          <h2>We couldn’t load your projects.</h2>
          <p>Your work is safe. Check your connection and try again.</p>
          <Button variant="outline" onClick={() => { setView("projects"); setToast(true); }}>Try again</Button>
        </div>
      )}
      {toast && <div className="toast"><CheckCircle2 size={18} /><div><b>Back online</b><span>Your projects are up to date.</span></div><button onClick={() => setToast(false)}><X size={16} /></button></div>}
    </div>
  );
}

function ProjectCard({
  title,
  meta,
  filter,
  processing,
  onClick,
}: {
  title: string;
  meta: string;
  filter?: string;
  processing?: boolean;
  onClick: () => void;
}) {
  return (
    <button className="project-card" onClick={onClick}>
      <div className={`project-thumb ${filter || ""}`}>
        <img src={videoImage} alt="" />
        <span className="duration">00:48</span>
        {processing && <div className="processing-mask"><span>62%</span></div>}
      </div>
      {processing && <div className="progress"><span style={{ width: "62%" }} /></div>}
      <div className="project-info"><div><b>{title}</b><span>{meta}</span></div><MoreHorizontal size={18} /></div>
    </button>
  );
}

function EmptyState({ onClick }: { onClick: () => void }) {
  return (
    <div className="empty-state">
      <div className="empty-art"><Video size={25} /><span /><span /></div>
      <h2>Your first cut starts here.</h2>
      <p>Upload a video and get a polished first caption pass in a few minutes.</p>
      <Button onClick={onClick}><UploadCloud size={16} /> Upload video</Button>
      <small>MP4, MOV or WebM · Up to 4K</small>
    </div>
  );
}

function UploadSetup({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [uploaded, setUploaded] = useState(false);
  const [language, setLanguage] = useState("Hinglish");
  return (
    <div className="app-page setup-page">
      <header className="page-header compact">
        <div><span className="label">NEW PROJECT / 01</span><h1>Upload & direct</h1></div>
        <Button variant="quiet" onClick={() => setScreen("dashboard")}><X size={17} /> Close</Button>
      </header>
      <div className="setup-grid">
        <div className="setup-main">
          <section className="setup-section">
            <div className="setup-title"><span>01</span><div><h2>Add your cut</h2><p>Use the final picture lock for the best timing.</p></div></div>
            {!uploaded ? (
              <button className="dropzone" onClick={() => setUploaded(true)}>
                <span><UploadCloud size={23} /></span>
                <b>Drop your video here</b>
                <p>or click to choose a file</p>
                <small>MP4, MOV, WebM · Max 4K · Up to 5 GB</small>
              </button>
            ) : (
              <div className="uploaded-file">
                <img src={videoImage} alt="" />
                <div><b>monsoon_final_v7.mp4</b><span>184 MB · 00:48</span></div>
                <span className="upload-done"><Check size={15} /></span>
                <button onClick={() => setUploaded(false)}><X size={17} /></button>
              </div>
            )}
          </section>
          <section className="setup-section">
            <div className="setup-title"><span>02</span><div><h2>Set the context</h2><p>Help the model listen like an editor.</p></div></div>
            <div className="form-grid">
              <label className="field">
                <span>Spoken language</span>
                <div className="select-wrap"><select value={language} onChange={(e) => setLanguage(e.target.value)}><option>Hinglish</option><option>English (India)</option><option>Hindi</option></select><ChevronDown size={15} /></div>
              </label>
              <label className="field">
                <span>Caption script</span>
                <div className="select-wrap"><select><option>Auto-detect</option><option>Latin</option><option>Devanagari</option></select><ChevronDown size={15} /></div>
              </label>
              <label className="field full">
                <span>Names & useful context <small>OPTIONAL</small></span>
                <textarea placeholder="e.g. Aisha, Kala Ghoda, the film is about street photography…" />
              </label>
            </div>
          </section>
          <section className="setup-section">
            <div className="setup-title"><span>03</span><div><h2>Choose a starting style</h2><p>You can change everything in the editor.</p></div></div>
            <div className="style-options">
              {["Editorial", "Minimal", "Documentary"].map((style, index) => (
                <label className={index === 0 ? "selected" : ""} key={style}>
                  <input type="radio" name="style" defaultChecked={index === 0} />
                  <div className={`mini-style mini-${index}`}><span>{index === 2 ? "Kahani shuru." : "A story unfolds."}</span></div>
                  <b>{style}</b>
                </label>
              ))}
            </div>
          </section>
        </div>
        <aside className="order-summary">
          <span className="label">PROJECT ESTIMATE</span>
          <div className="estimate-row"><span>Video duration</span><b>{uploaded ? "00:48" : "—"}</b></div>
          <div className="estimate-row"><span>Processing</span><b>Standard</b></div>
          <div className="estimate-total"><span>Token cost</span><b>{uploaded ? "1 min" : "—"}</b></div>
          <p>You’ll have 163 minutes remaining. Re-editing and exporting are free.</p>
          <Button className="wide" disabled={!uploaded} onClick={() => setScreen("processing")}>
            Create captions <Sparkles size={15} />
          </Button>
          <small><Check size={13} /> Your video stays private</small>
        </aside>
      </div>
    </div>
  );
}

function Processing({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [progress, setProgress] = useState(68);
  useEffect(() => {
    const timer = window.setInterval(() => setProgress((value) => (value < 92 ? value + 1 : value)), 600);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="processing-page">
      <div className="processing-nav"><Logo onClick={() => setScreen("dashboard")} /><ScreenPicker screen="processing" setScreen={setScreen} /></div>
      <main>
        <div className="processing-visual">
          <img src={videoImage} alt="" />
          <div className="scan-line" />
          <span>{progress}%</span>
        </div>
        <div className="processing-copy">
          <span className="label">MONSOON IN MUMBAI</span>
          <h1>Listening for the details.</h1>
          <p>We’re transcribing speech, finding natural caption breaks and applying your style.</p>
          <div className="large-progress"><span style={{ width: `${progress}%` }} /></div>
          <div className="process-steps">
            <div className="done"><CheckCircle2 size={18} /><span><b>Video uploaded</b><small>Complete</small></span></div>
            <div className="active"><span className="spinner dark" /><span><b>Transcribing Hinglish</b><small>About 1 minute left</small></span></div>
            <div><span className="step-circle">3</span><span><b>Styling captions</b><small>Waiting</small></span></div>
          </div>
          <Button variant="outline" onClick={() => setScreen("editor")}>Skip to completed state</Button>
        </div>
      </main>
      <p className="processing-foot">You can close this page. We’ll notify you when it’s ready.</p>
    </div>
  );
}

const transcript = [
  ["00:00", "You know, Mumbai changes completely when it rains."],
  ["00:04", "Sab kuch thoda slower, thoda more cinematic lagta hai."],
  ["00:09", "And suddenly, every ordinary corner has a story."],
  ["00:13", "I think that’s why I keep coming back with my camera."],
];

function Editor({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [playing, setPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("Style");
  return (
    <div className="editor">
      <header className="editor-topbar">
        <button onClick={() => setScreen("dashboard")}><ArrowLeft size={18} /></button>
        <div><b>Monsoon in Mumbai</b><span>Saved just now</span></div>
        <ScreenPicker screen="editor" setScreen={setScreen} />
        <div className="editor-actions"><Button variant="outline">Share</Button><Button onClick={() => setScreen("export")}>Export <ArrowRight size={15} /></Button></div>
      </header>
      <div className="editor-workspace">
        <aside className="transcript-panel">
          <div className="panel-head"><div><span className="label">TRANSCRIPT</span><b>14 captions</b></div><Search size={17} /></div>
          <div className="transcript-list">
            {transcript.map(([time, text], index) => (
              <button className={index === 1 ? "active" : ""} key={time}>
                <span>{time}</span>
                <p>
                  {index === 1 ? <>Sab kuch thoda <u>slower</u>, thoda more cinematic lagta hai.</> : text}
                </p>
                {index === 1 && <CircleAlert size={14} />}
              </button>
            ))}
          </div>
          <div className="doubt-note"><CircleAlert size={15} /><span>Dashed words have lower confidence. Click to review.</span></div>
        </aside>
        <main className="video-stage">
          <VideoFrame vertical />
          <div className="playback"><span>00:05:18</span><button onClick={() => setPlaying(!playing)}>{playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</button><span>00:48:02</span></div>
        </main>
        <aside className="style-panel">
          <div className="panel-tabs">{["Style", "Position", "Motion"].map((tab) => <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
          <div className="style-controls">
            <label className="field"><span>Template</span><div className="select-wrap"><select><option>Editorial 01</option></select><ChevronDown size={14} /></div></label>
            <div className="control-row"><label className="field"><span>Font</span><div className="select-wrap"><select><option>Inter Tight</option></select><ChevronDown size={14} /></div></label><label className="field"><span>Weight</span><div className="select-wrap"><select><option>600</option></select><ChevronDown size={14} /></div></label></div>
            <label className="field"><span>Size <b>42 px</b></span><input type="range" min="24" max="80" defaultValue="42" /></label>
            <label className="field"><span>Line height <b>0.95</b></span><input type="range" min="80" max="140" defaultValue="95" /></label>
            <div className="toggle-row"><span>Uppercase</span><button className="toggle"><span /></button></div>
            <div className="toggle-row"><span>Highlight active word</span><button className="toggle on"><span /></button></div>
            <div className="panel-divider" />
            <span className="label">SAFE AREA</span>
            <div className="alignment-grid">{Array.from({ length: 9 }).map((_, i) => <button key={i} className={i === 7 ? "active" : ""}><span /></button>)}</div>
          </div>
        </aside>
      </div>
      <div className="timeline">
        <div className="timeline-tools"><button><Plus size={15} /></button><span>100%</span><button>Fit</button></div>
        <div className="timeline-track">
          <div className="ruler"><span>00:00</span><span>00:08</span><span>00:16</span><span>00:24</span><span>00:32</span><span>00:40</span></div>
          <div className="clips"><span style={{ width: "24%" }}>You know, Mumbai changes…</span><span className="active" style={{ width: "29%" }}>Sab kuch thoda slower…</span><span style={{ width: "23%" }}>And suddenly, every…</span><span style={{ width: "24%" }}>I think that’s why…</span></div>
          <div className="playhead" style={{ left: "31%" }}><span /></div>
        </div>
      </div>
    </div>
  );
}

function ExportScreen({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [format, setFormat] = useState("MP4 video");
  const [exporting, setExporting] = useState(false);
  return (
    <div className="app-page export-page">
      <header className="page-header compact"><div><button className="back-link" onClick={() => setScreen("editor")}><ArrowLeft size={15} /> Back to editor</button><h1>Export your final.</h1></div><ScreenPicker screen="export" setScreen={setScreen} /></header>
      <div className="export-grid">
        <div className="export-options">
          <span className="label">CHOOSE A FORMAT</span>
          {[
            ["MP4 video", "Captioned video, ready to publish", "H.264"],
            ["Transparent overlay", "For compositing in Premiere or Resolve", "PRORES 4444"],
            ["SRT subtitles", "Timed text for any video platform", ".SRT"],
          ].map(([name, body, tag]) => (
            <button className={format === name ? "selected" : ""} key={name} onClick={() => setFormat(name)}>
              <span className="radio"><span /></span><div><b>{name}</b><p>{body}</p></div><small>{tag}</small>
            </button>
          ))}
          {format !== "SRT subtitles" && <div className="export-settings"><label className="field"><span>Resolution</span><div className="select-wrap"><select><option>1080 × 1920</option><option>2160 × 3840 (4K)</option></select><ChevronDown size={14} /></div></label><label className="field"><span>Quality</span><div className="select-wrap"><select><option>High</option><option>Maximum</option></select><ChevronDown size={14} /></div></label></div>}
        </div>
        <aside className="export-summary">
          <VideoFrame vertical />
          <div><span>MONSOON IN MUMBAI</span><b>{format}</b><small>Estimated size · 42 MB</small></div>
          <Button className="wide" loading={exporting} onClick={() => setExporting(true)}>{exporting ? "Preparing export" : "Export now"} {!exporting && <Download size={15} />}</Button>
          {exporting && <div className="export-progress"><div><span>Rendering captions</span><b>64%</b></div><div className="progress"><span style={{ width: "64%" }} /></div></div>}
        </aside>
      </div>
    </div>
  );
}

function Billing() {
  const [modal, setModal] = useState(false);
  return (
    <div className="app-page billing-page">
      <header className="page-header"><div><span className="label">TOKENS & INVOICES</span><h1>Billing</h1></div><div className="balance"><Zap size={17} /><span><b>164 minutes</b> available</span></div></header>
      <section>
        <div className="subhead"><h2>Top up your studio</h2><span>Tokens never expire</span></div>
        <div className="token-grid">
          {[["120 min", "₹899", "₹7.49 / min"], ["400 min", "₹2,499", "₹6.25 / min"], ["1,000 min", "₹5,499", "₹5.49 / min"]].map(([min, price, rate], i) => (
            <article className={i === 1 ? "token-pack selected" : "token-pack"} key={min}>
              {i === 1 && <span className="tag">BEST VALUE</span>}<Zap size={20} /><h3>{min}</h3><b>{price}</b><p>{rate}</p><Button variant={i === 1 ? "primary" : "outline"} onClick={() => setModal(true)}>Buy pack</Button>
            </article>
          ))}
        </div>
      </section>
      <section className="history">
        <div className="subhead"><h2>History</h2><button>Download all <Download size={14} /></button></div>
        <div className="history-table">
          <div className="table-head"><span>Date</span><span>Description</span><span>Minutes</span><span>Amount</span><span>Status</span></div>
          {[["24 May 2025", "Studio token pack", "+400 min", "₹2,499", "Paid"], ["18 Apr 2025", "Starter token pack", "+120 min", "₹899", "Paid"], ["02 Apr 2025", "Welcome credit", "+20 min", "—", "Applied"]].map((row) => <div className="table-row" key={row[0]}>{row.map((cell, i) => <span key={cell} className={i === 4 ? "status" : ""}>{cell}</span>)}<button><Download size={15} /></button></div>)}
        </div>
      </section>
      {modal && <div className="modal-backdrop" onClick={() => setModal(false)}><div className="modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setModal(false)}><X size={18} /></button><span className="modal-icon"><Check size={22} /></span><span className="label">CONFIRM PURCHASE</span><h2>Add 400 minutes?</h2><p>You’ll be charged ₹2,499 using the card ending in 4242.</p><div className="modal-actions"><Button variant="outline" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => setModal(false)}>Confirm & pay</Button></div></div></div>}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  if (screen === "landing") return <Landing setScreen={setScreen} />;
  if (screen === "login" || screen === "signup") return <Auth mode={screen} setScreen={setScreen} />;
  if (screen === "processing") return <Processing setScreen={setScreen} />;
  if (screen === "editor") return <Editor setScreen={setScreen} />;

  return (
    <AppShell screen={screen} setScreen={setScreen}>
      {screen === "dashboard" && <Dashboard setScreen={setScreen} />}
      {screen === "upload" && <UploadSetup setScreen={setScreen} />}
      {screen === "export" && <ExportScreen setScreen={setScreen} />}
      {screen === "billing" && <Billing />}
    </AppShell>
  );
}
