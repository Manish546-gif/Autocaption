import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Play,
  UploadCloud,
  WandSparkles,
  Download,
  Languages,
  Zap,
  Subtitles,
  Menu,
  X,
  Check,
  LayoutTemplate,
  Plus,
  MessageSquare,
} from "lucide-react";
import { Button } from "../components/ui/Button.jsx";
import { Logo } from "../components/ui/Logo.jsx";
import { LiveDemoSection } from "../components/LiveDemoSection.jsx";
import { SectionHead } from "../components/ui/SectionHead.jsx";
import { api } from "../lib/api.js";
import { convertWordsScript } from "@subscript/shared/hinglish";
import { DEMO_CAPTIONS } from "../data/demoCaptions.js";
import { PUBLIC_CAPTION_TEMPLATES } from "@subscript/shared/templates";

const SCRIPT_OPTIONS = [
  { id: "roman", label: "Roman Hinglish" },
  { id: "native", label: "Devanagari" },
  { id: "english", label: "English" },
];

/**
 * The script switcher shows the *real* demo transcript (the narration in
 * client/public/assets/demo-loop.wav, transcribed by AssemblyAI) converted with
 * the same `convertWordsScript` helper the worker uses when a project picks a
 * caption script. Nothing here is hand-written marketing copy.
 */
function buildScriptSample(script) {
  const words = convertWordsScript(
    DEMO_CAPTIONS.flatMap((caption) => caption.words),
    script
  );
  const group = words.slice(0, 4);
  const confidences = group.map((word) => Number(word.confidence)).filter(Number.isFinite);
  const average = confidences.length
    ? confidences.reduce((sum, value) => sum + value, 0) / confidences.length
    : null;
  const startMs = group[0]?.startMs ?? 0;
  const totalSeconds = Math.floor(startMs / 1000);
  const hundredths = Math.floor((startMs % 1000) / 10);
  return {
    before: group[0]?.text || "",
    highlight: group.slice(1).map((word) => word.text).join(" "),
    after: "",
    time: `00:${String(totalSeconds).padStart(2, "0")}.${String(hundredths).padStart(2, "0")}`,
    confidence:
      average == null
        ? "WORD-LEVEL TIMING"
        : `${Math.round(average * 100)}% CONFIDENCE · ${SCRIPT_OPTIONS.find((item) => item.id === script)?.label.toUpperCase()}`,
  };
}

const EFFECTS_CATALOG = [
  "Fade",
  "Pop",
  "Bounce",
  "Slide",
  "Zoom",
  "Typewriter",
  "Karaoke Fill",
  "Word Highlight",
  "Box Highlight",
  "Slot",
  "Cube",
  "Stack",
  "Weight",
  "Dim Progress",
  "Knockout",
  "Glow",
  "Outline",
  "Shake",
  "Glitch",
  "Wave",
  "Blur Reveal",
  "Motion Blur",
];

const INDIAN_SCRIPTS = [
  ["Hindi / Hinglish", "हिन्दी"],
  ["Tamil", "தமிழ்"],
  ["Telugu", "తెలుగు"],
  ["Bengali", "বাংলা"],
  ["Marathi", "मराठी"],
  ["Gujarati", "ગુજરાતી"],
  ["Kannada", "ಕನ್ನಡ"],
  ["Malayalam", "മലയാളം"],
  ["Punjabi", "ਪੰਜਾਬੀ"],
];

const FAQ_ITEMS = [
  [
    "What counts as one minute?",
    "One token-minute is charged per started minute of uploaded video duration, reserved when transcription starts and released automatically if a job fails. Edits and re-exports never use extra tokens.",
  ],
  [
    "How does Hinglish and Indian script switching work?",
    "You can transcribe spoken Hindi, Hinglish, or regional Indian languages and switch output between Roman Hinglish, native script (such as Devanagari), or English—plus apply per-client custom word lists for brand names.",
  ],
  [
    "Can I use my own fonts?",
    "Yes. Save brand kits per client with your preferred typography, placement, emphasis rules, and motion presets, and reuse them across every cut.",
  ],
  [
    "Is my client footage private?",
    "Yes. Uploaded media is stored privately and served only through short-lived signed URLs. Media is never used to train shared models and expires automatically after 30 days (transcripts and ledger remain).",
  ],
  [
    "Does it work with Premiere Pro and DaVinci Resolve?",
    "Yes. Export 1080p H.264 MP4, transparent ProRes 4444 alpha overlays for dropping straight onto your NLE timeline, or frame-accurate SRT.",
  ],
  [
    "How do client review links work?",
    "Generate a private, expiring review link for any project. Clients can watch the captioned cut, leave timestamped comments, and approve or request changes without creating an account.",
  ],
  [
    "Are re-exports really free?",
    "Yes. Re-exporting the same project, format, and resolution within 24 hours reuses your rendered output immediately at zero additional token cost.",
  ],
];

export default function Landing() {
  const navigate = useNavigate();
  const [faq, setFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scriptMode, setScriptMode] = useState("roman");
  const [modal, setModal] = useState(null); // "templates" | "contact"
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState({ sending: false, sent: false, error: "" });
  const [packs, setPacks] = useState([]);
  const [packsError, setPacksError] = useState("");
  const [studios, setStudios] = useState(null);

  const activeScript = useMemo(() => buildScriptSample(scriptMode), [scriptMode]);

  useEffect(() => {
    let active = true;
    api.get("/api/public/packs")
      .then((data) => {
        if (!active) return;
        setPacks(Array.isArray(data?.items) ? data.items.filter((pack) => pack.kind === "tokens") : []);
      })
      .catch(() => {
        if (!active) return;
        setPacksError("Current token packs could not be loaded. Open billing after signing in to see live prices.");
      });
    api.get("/api/public/stats")
      .then((data) => {
        if (!active) return;
        const count = Number(data?.editors);
        setStudios(Number.isFinite(count) && count > 0 ? count : null);
      })
      .catch(() => {
        if (active) setStudios(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const formatPaise = (paise) => {
    if (paise == null) return "—";
    return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ sending: true, sent: false, error: "" });
    try {
      await api.post("/api/contact", {
        name: contactForm.name,
        email: contactForm.email,
        topic: "sales",
        message: contactForm.message,
      });
      setContactStatus({ sending: false, sent: true, error: "" });
      setContactForm({ name: "", email: "", message: "" });
    } catch (err) {
      setContactStatus({
        sending: false,
        sent: false,
        error: err.message || "Could not send inquiry. Please try again.",
      });
    }
  };

  return (
    <div>
      <header className="marketing-nav">
        <Logo onClick={() => navigate("/")} />
        <nav className={mobileMenuOpen ? "nav-links open" : "nav-links"}>
          <a href="#how" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="#templates" onClick={() => setMobileMenuOpen(false)}>Templates</a>
          <a href="#languages" onClick={() => setMobileMenuOpen(false)}>Languages</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
        </nav>
        <div className="nav-actions">
          <Button variant="quiet" onClick={() => navigate("/login")}>
            Log in
          </Button>
          <Button onClick={() => navigate("/signup")}>
            Start captioning <ArrowRight size={15} />
          </Button>
        </div>
        <button
          type="button"
          className="mobile-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot" /> AI captioning for professional editors · 20 free minutes included
          </div>
          <h1>
            Captions with
            <br />
            <em>editorial instinct.</em>
          </h1>
          <p>
            Turn raw footage into word-timed, beautifully styled captions for Hinglish and 8 Indian
            languages—edit the transcript, style once, and export MP4, ProRes 4444 or SRT.
          </p>
          <div className="hero-actions">
            <Button onClick={() => navigate("/signup")}>
              Caption a video <ArrowRight size={15} />
            </Button>
            <Button variant="outline" onClick={() => {
              const demo = document.getElementById("demo");
              if (demo) demo.scrollIntoView({ behavior: "smooth", block: "start" });
            }}>
              <Play size={15} /> See the live demo
            </Button>
          </div>
          <div className="hero-meta">
            <span>01 / WORKFLOW</span>
            <span>
              {studios ? `${studios} ${studios === 1 ? "editor is" : "editors are"} captioning with SUBSCRIPT · ` : ""}
              Hinglish + 8 Indian scripts
            </span>
          </div>
        </section>

        <LiveDemoSection onOpenAllTemplates={() => setModal("templates")} />

        <section className="section-wrap section-space" id="how">
          <SectionHead number="02" title="From timeline to type, in three moves." />
          <div className="steps-grid">
            {[
              [
                "01",
                "Drop your cut",
                "Resumable tus upload for MP4, MOV, or WebM up to 1 GB—stored privately with signed URLs and billed by length.",
              ],
              [
                "02",
                "Direct the style",
                "Pick spoken language, script (Roman Hinglish, Devanagari, or English), client word list, and caption template.",
              ],
              [
                "03",
                "Refine & export",
                "Edit word-level timings, share an expiring client review link, and render MP4, ProRes 4444 alpha, or SRT.",
              ],
            ].map(([num, title, body]) => (
              <article className="step" key={num}>
                <span>{num}</span>
                <div className="step-icon">
                  {num === "01" ? <UploadCloud /> : num === "02" ? <WandSparkles /> : <Download />}
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-space" id="languages">
          <SectionHead number="04" title="Built for the final 10%." />
          <div className="features-grid">
            <article className="feature-main">
              <div className="feature-copy">
                <Languages size={20} />
                <span className="label">CONTEXT-AWARE TRANSCRIPTION</span>
                <h3>Hinglish, understood.</h3>
                <p>
                  Natural code-switching, proper names, and studio terminology—switch between Roman
                  Hinglish, Devanagari, and English in one click.
                </p>
                <div className="pill-switch" style={{ marginTop: 18 }}>
                  {SCRIPT_OPTIONS.map((option) => (
                    <button
                      type="button"
                      key={option.id}
                      className={scriptMode === option.id ? "active" : ""}
                      onClick={() => setScriptMode(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="transcript-demo">
                <span className="label">REAL TRANSCRIPT · REAL WORD TIMINGS</span>
                <span className="time">{activeScript.time}</span>
                <p>
                  {activeScript.before}
                  <u>{activeScript.highlight}</u>
                  {activeScript.after}
                </p>
                <span className="confidence">{activeScript.confidence}</span>
              </div>
            </article>
            {[
              [
                Zap,
                "Frame-accurate timing",
                "Word-level timings rendered with Remotion so preview and final MP4 export match frame for frame.",
              ],
              [
                LayoutTemplate,
                "Brand kits & word lists",
                "Save client typography, placement, and custom terminology so recurring edits stay consistent.",
              ],
              [
                MessageSquare,
                "Client review links",
                "Send expiring, read-only review links for timestamped comments and one-click client approval.",
              ],
              [
                Subtitles,
                "NLE-ready exports",
                "1080p MP4, transparent ProRes 4444 alpha overlays, or SRT—with free re-exports for 24 hours.",
              ],
            ].map(([Icon, title, body]) => (
              <article className="feature-small" key={title}>
                <Icon size={20} />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>

          <div className="languages-strip">
            <span className="label">SUPPORTED INDIAN SCRIPTS</span>
            <div className="languages-list">
              {INDIAN_SCRIPTS.map(([name, native]) => (
                <span key={name}>
                  <strong>{native}</strong>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-space" id="pricing">
          <SectionHead number="05" title="Pay for output, not idle time." />
          <div className="pricing-grid">
            {packsError ? (
              <div className="pricing-unavailable" role="status">
                <p>{packsError}</p>
                <Button variant="outline" onClick={() => navigate("/signup")}>Create a free account</Button>
              </div>
            ) : null}
            {!packsError && packs.length === 0 ? (
              <div className="pricing-unavailable" role="status">
                <p>Token packs are loading. Live prices appear here as soon as the catalogue responds.</p>
              </div>
            ) : null}
            {packs.map((pack) => (
              <PricingCard
                key={pack.id || pack.minutes}
                name={`${pack.minutes} minutes`}
                price={formatPaise(pack.pricePaise)}
                note={pack.description || "Never expires"}
                features={[
                  "Full transcript & timeline editor",
                  "1080p MP4 + ProRes 4444 + SRT",
                  "34 caption effect presets",
                ]}
                featured={Boolean(pack.badge)}
                badge={pack.badge || null}
                actionLabel="Start captioning"
                onAction={() => navigate("/signup")}
              />
            ))}
            <PricingCard
              name="Studios & post houses"
              price="Talk to us"
              note="For teams producing at scale"
              features={[
                "Pooled studio token balance",
                "Custom client terminology lists",
                "Priority render queue & support",
              ]}
              actionLabel="Talk to us"
              onAction={() => {
                setContactStatus({ sending: false, sent: false, error: "" });
                setModal("contact");
              }}
            />
          </div>
          <div className="pricing-note">
            <span>20 free minutes included on every new studio account. No card required.</span>
            <span>1 token-minute per started minute of footage · Re-exports within 24h are free.</span>
          </div>
        </section>

        <section className="section-wrap section-space faq-section" id="faq">
          <SectionHead number="06" title="Questions, answered plainly." />
          <div className="faq-list">
            {FAQ_ITEMS.map(([question, answer], index) => (
              <button
                type="button"
                className="faq-item"
                key={question}
                onClick={() => setFaq(faq === index ? -1 : index)}
              >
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
          <Button onClick={() => navigate("/signup")}>
            Start captioning <ArrowRight size={15} />
          </Button>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SUBSCRIPT</span>
          <div>
            <a href="#how">Workflow</a>
            <a href="#templates">Templates</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="/login" onClick={(e) => { e.preventDefault(); navigate("/login"); }}>Log in</a>
          </div>
          <span>MUMBAI · INDIA</span>
        </div>
      </footer>

      {modal === "templates" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal editorial-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Close">
              <X size={18} />
            </button>
            <span className="label">03 / TEMPLATES &amp; EFFECTS</span>
            <h2>
              {PUBLIC_CAPTION_TEMPLATES.length} templates, including{" "}
              {PUBLIC_CAPTION_TEMPLATES.filter((template) => template.renderer !== "native").length} animated styles.
            </h2>
            <p>
              Pick a style in the live demo, then apply it to a project in the editor with one
              click. Every animated style uses the same Remotion composition for preview and export.
              The chips below are the available effect building blocks.
            </p>
            <div className="effects-chips">
              {EFFECTS_CATALOG.map((effect) => (
                <span key={effect}>{effect}</span>
              ))}
            </div>
            <div className="modal-actions">
              <Button variant="outline" onClick={() => setModal(null)}>
                Close
              </Button>
              <Button onClick={() => { setModal(null); navigate("/signup"); }}>
                Open in editor <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {modal === "contact" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal editorial-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Close">
              <X size={18} />
            </button>
            <span className="label">05 / POST HOUSE INQUIRY</span>
            <h2>Talk to us about volume packs.</h2>
            <p>
              Tell us about your team size, monthly minutes, and preferred languages. We&apos;ll reply
              with a custom studio setup.
            </p>
            {contactStatus.sent ? (
              <div className="modal-status">
                Inquiry received. Our studio team will get back to you shortly.
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleContactSubmit}>
                <label className="field">
                  <span>Your name</span>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                </label>
                <label className="field">
                  <span>Work email</span>
                  <input
                    type="email"
                    required
                    placeholder="you@studio.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                </label>
                <label className="field">
                  <span>Monthly volume &amp; workflow</span>
                  <textarea
                    required
                    minLength={10}
                    placeholder="Approx. minutes per month and the languages you caption in."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                </label>
                {contactStatus.error && (
                  <p style={{ color: "var(--color-danger)", margin: "4px 0 12px" }}>
                    {contactStatus.error}
                  </p>
                )}
                <div className="modal-actions">
                  <Button type="button" variant="outline" onClick={() => setModal(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" loading={contactStatus.sending}>
                    Send inquiry <ArrowRight size={15} />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function PricingCard({ name, price, note, features, featured, badge, actionLabel, onAction }) {
  return (
    <article className={`pricing-card ${featured ? "featured" : ""}`}>
      <div className="pricing-top">
        <span className="label">{name}</span>
        {badge && <span className="tag">{badge}</span>}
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
      <Button variant={featured ? "primary" : "outline"} onClick={onAction}>
        {actionLabel || "Start captioning"}
      </Button>
    </article>
  );
}
