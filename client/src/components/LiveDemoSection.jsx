import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Ban, Pause, Play } from "lucide-react";
import { PUBLIC_CAPTION_TEMPLATES } from "@subscript/shared/templates";
import { DEMO_CAPTIONS, DEMO_CLIP } from "../data/demoCaptions.js";
import LiveEffectPreview from "./LiveEffectPreview.jsx";
import { Button } from "./ui/Button.jsx";

const DEMO_FPS = 30;
const DEMO_FRAMES = Math.ceil((DEMO_CLIP.durationMs / 1000) * DEMO_FPS);

const REMOCN_PRESETS = [
  {
    id: "remocn-karaoke",
    name: "Karaoke 1",
    previewWords: ["word", "by", "word"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[0].defaults,
      templateId: "editorial",
      effectId: "karaoke",
      fontFamily: "Inter Tight",
      fontWeight: 700,
      textColor: "#FFFFFF",
      activeColor: "#FACC15",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-slot",
    name: "Slot",
    previewWords: ["this is a", "choice"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[0].defaults,
      templateId: "editorial",
      effectId: "slot",
      fontFamily: "Inter Tight",
      fontWeight: 600,
      textColor: "#FFFFFF",
      activeColor: "#38BDF8",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-word-pop",
    name: "Word Pop",
    previewWords: ["POP", "EVERY", "BEAT"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[3].defaults,
      templateId: "kinetic",
      effectId: "pop",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      uppercase: true,
      textColor: "#FFFFFF",
      activeColor: "#FB923C",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-cube",
    name: "Cube",
    previewWords: ["turn the", "frame"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[0].defaults,
      templateId: "editorial",
      effectId: "cube",
      fontFamily: "Inter Tight",
      fontWeight: 600,
      textColor: "#FFFFFF",
      activeColor: "#34D399",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-stack",
    name: "Stack",
    previewWords: ["stacked", "lines"],
    accentIndex: 0,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[2].defaults,
      templateId: "documentary",
      effectId: "stack",
      fontFamily: "Inter Tight",
      italic: false,
      fontWeight: 600,
      textColor: "#F5F1EA",
      activeColor: "#FBBF24",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-weight",
    name: "Weight",
    previewWords: ["shift the", "weight"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[1].defaults,
      templateId: "minimal",
      effectId: "weight",
      fontFamily: "Inter Tight",
      fontWeight: 400,
      textColor: "#E5E7EB",
      activeColor: "#A78BFA",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-dim-progress",
    name: "Dim Progress",
    previewWords: ["read as", "spoken"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[1].defaults,
      templateId: "minimal",
      effectId: "dimProgress",
      fontFamily: "Inter Tight",
      fontWeight: 600,
      textColor: "#CBD5E1",
      activeColor: "#38BDF8",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-underline",
    name: "Underline",
    previewWords: ["this is", "sample"],
    accentIndex: 1,
    underlineAccent: true,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[1].defaults,
      templateId: "minimal",
      effectId: "underline",
      fontFamily: "Playfair Display",
      italic: true,
      textColor: "#FFFFFF",
      activeColor: "#3B82F6",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-knockout",
    name: "Knockout",
    previewWords: ["ACTIVE", "PILL"],
    accentIndex: 1,
    pillAccent: true,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[0].defaults,
      templateId: "editorial",
      effectId: "knockout",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      uppercase: true,
      textColor: "#FFFFFF",
      boxColor: "#4F46E5",
      activeTextColor: "#FFFFFF",
    },
  },
  {
    id: "remocn-bounce",
    name: "Bounce 1",
    previewWords: ["MAKE IT", "BOUNCE"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[3].defaults,
      templateId: "kinetic",
      effectId: "bounce",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      uppercase: true,
      textColor: "#FFFFFF",
      activeColor: "#FACC15",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-typewriter",
    name: "Typewriter",
    previewWords: ["typed", "live"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[1].defaults,
      templateId: "minimal",
      effectId: "typewriter",
      fontFamily: "Inter Tight",
      fontWeight: 500,
      textColor: "#E2E8F0",
      activeColor: "#4ADE80",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-wave",
    name: "Wave",
    previewWords: ["flow with", "rhythm"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[2].defaults,
      templateId: "documentary",
      effectId: "wave",
      fontFamily: "Playfair Display",
      italic: true,
      textColor: "#FFF1F2",
      activeColor: "#FB7185",
    },
  },
  {
    id: "remocn-blur",
    name: "Blur Reveal",
    previewWords: ["sharpens", "in"],
    accentIndex: 0,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[2].defaults,
      templateId: "documentary",
      effectId: "blurReveal",
      fontFamily: "Playfair Display",
      italic: true,
      textColor: "#FEF3C7",
      activeColor: "#FDE68A",
    },
  },
  {
    id: "remocn-glitch",
    name: "Glitch",
    previewWords: ["SIGNAL", "CUT"],
    accentIndex: 0,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[3].defaults,
      templateId: "kinetic",
      effectId: "glitch",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      uppercase: true,
      textColor: "#FFFFFF",
      activeColor: "#22D3EE",
      boxEnabled: false,
    },
  },
  {
    id: "remocn-outline",
    name: "Outline",
    previewWords: ["CRISP", "STROKE"],
    accentIndex: 1,
    defaults: {
      ...PUBLIC_CAPTION_TEMPLATES[3].defaults,
      templateId: "kinetic",
      effectId: "outline",
      fontFamily: "Space Grotesk",
      fontWeight: 700,
      uppercase: true,
      textColor: "#FFFFFF",
      activeColor: "#FACC15",
      strokeWidth: 3,
      strokeColor: "#111111",
      boxEnabled: false,
    },
  },
];

const STYLE_OPTIONS = [
  ...PUBLIC_CAPTION_TEMPLATES.map((tpl) => ({
    id: tpl.id,
    name: tpl.name,
    previewText: tpl.previewText,
    accent: tpl.accent,
    defaults: tpl.defaults,
  })),
  ...REMOCN_PRESETS,
  {
    id: "none",
    name: "No Caption",
    previewText: "No Caption",
    defaults: null,
  },
];

function StyleCardPreview({ option }) {
  if (option.id === "none") {
    return (
      <div className="demo-thumb-box none">
        <Ban size={18} />
        <span>No Caption</span>
      </div>
    );
  }

  const previewText = option.previewWords?.join(" ") || option.previewText || option.name;
  const words = previewText.split(/\s+/).filter(Boolean);
  const wordDurationMs = 2600 / words.length;
  const previewWords = words.map((text, index) => ({
    id: `${option.id}-${index}`,
    text,
    startMs: Math.round(index * wordDurationMs),
    endMs: Math.round((index + 1) * wordDurationMs) - 80,
  }));
  const captions = [{
    id: `${option.id}-preview`,
    startMs: 0,
    endMs: previewWords[previewWords.length - 1]?.endMs || 3000,
    words: previewWords,
  }];

  return (
    <div className="demo-thumb-box live">
      <LiveEffectPreview
        className="demo-thumb-live"
        captions={captions}
        style={option.defaults}
        placeholderText={previewText}
        label={option.name}
        fontScale={2.5}
      />
    </div>
  );
}

export function LiveDemoSection({ onOpenAllTemplates }) {
  const [selectedId, setSelectedId] = useState(PUBLIC_CAPTION_TEMPLATES[0].id);
  const [playing, setPlaying] = useState(true);
  const [remotionModules, setRemotionModules] = useState(null);
  const originalPlayerRef = useRef(null);
  const captionedPlayerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("@remotion/player"),
      import("remotion"),
      import("@subscript/shared/effects/components"),
    ])
      .then(([playerMod, remotionCore, compMod]) => {
        if (cancelled) return;
        const { AbsoluteFill, OffthreadVideo } = remotionCore;
        const { CaptionComposition } = compMod;

        // The demo plays the clip we generated ourselves (see
        // scripts/make-demo-clip.ps1) through the very same Remotion
        // composition the editor and the renderer use. The captions are the
        // real AssemblyAI word timings for the clip's narration.
        function AnimatedScene({ captions, style, showCaptions }) {
          return (
            <AbsoluteFill style={{ backgroundColor: "#111111", overflow: "hidden" }}>
              {showCaptions && style ? (
                <CaptionComposition
                  captions={captions}
                  style={style}
                  videoSrc={DEMO_CLIP.src}
                />
              ) : (
                <OffthreadVideo
                  src={DEMO_CLIP.src}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </AbsoluteFill>
          );
        }

        setRemotionModules({
          Player: playerMod.Player,
          AnimatedScene,
        });
      })
      .catch(() => {
        // Fallback to static preview if Remotion player fails to load
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    [originalPlayerRef.current, captionedPlayerRef.current].forEach((player) => {
      if (!player) return;
      if (playing) {
        player.play();
      } else {
        player.pause();
      }
    });
  }, [playing]);

  const selectedOption = useMemo(
    () => STYLE_OPTIONS.find((item) => item.id === selectedId) || STYLE_OPTIONS[0],
    [selectedId]
  );

  const PlayerComponent = remotionModules?.Player;
  const AnimatedScene = remotionModules?.AnimatedScene;

  return (
    <section className="section-wrap live-demo-section" id="templates">
      <div className="live-demo-head">
        <span className="label">LIVE DEMO · SAMPLE CLIP</span>
        <h2>
          See it <em>in action.</em>
        </h2>
        <p>
          A short clip we generated ourselves, with real speech transcribed word by word. Pick a
          caption style and watch the words animate — this is the same Remotion composition the
          editor renders, so what you see here is what exports.
        </p>
      </div>

      <div className="live-demo-grid">
        {/* Left: Original */}
        <div className="demo-col">
          <span className="demo-pill">SAMPLE · NO CAPTIONS</span>
          <div className="demo-phone original">
            {PlayerComponent && AnimatedScene ? (
              <div className="demo-remotion-layer">
                <PlayerComponent
                  ref={originalPlayerRef}
                  component={AnimatedScene}
                  inputProps={{
                    captions: DEMO_CAPTIONS,
                    style: null,
                    showCaptions: false,
                  }}
                  durationInFrames={DEMO_FRAMES}
                  compositionWidth={540}
                  compositionHeight={960}
                  fps={DEMO_FPS}
                  loop
                  autoPlay={playing}
                  initiallyMuted
                  controls={false}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            ) : (
              <video
                src={DEMO_CLIP.src}
                muted
                loop
                playsInline
                autoPlay
                aria-label="Sample clip without captions"
              />
            )}
            <div className="demo-phone-controls">
              <button
                type="button"
                aria-label={playing ? "Pause preview" : "Play preview"}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
              </button>
            </div>
          </div>
        </div>

        {/* Center: Caption style picker */}
        <div className="demo-col demo-center">
          <div className="demo-center-title">Caption style</div>
          <div className="demo-style-scroll" role="listbox" aria-label="Caption templates">
            <div className="demo-style-grid">
              {STYLE_OPTIONS.map((option) => {
                const active = option.id === selectedId;
                return (
                  <button
                    type="button"
                    key={option.id}
                    role="option"
                    aria-selected={active}
                    className={`demo-style-card ${active ? "active" : ""}`}
                    onClick={() => setSelectedId(option.id)}
                  >
                    <StyleCardPreview option={option} />
                    <span>{option.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: With Captions (Remotion Player) */}
        <div className="demo-col">
          <span className="demo-pill dark">SAMPLE · WITH CAPTIONS</span>
          <div className="demo-phone captioned">
            {PlayerComponent && AnimatedScene ? (
              <div className="demo-remotion-layer">
                <PlayerComponent
                  ref={captionedPlayerRef}
                  component={AnimatedScene}
                  inputProps={{
                    captions: DEMO_CAPTIONS,
                    style: selectedOption.defaults,
                    showCaptions: Boolean(selectedOption.defaults),
                  }}
                  durationInFrames={DEMO_FRAMES}
                  compositionWidth={540}
                  compositionHeight={960}
                  fps={DEMO_FPS}
                  loop
                  autoPlay={playing}
                  initiallyMuted
                  controls={false}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            ) : (
              <>
                <video
                  src={DEMO_CLIP.src}
                  muted
                  loop
                  playsInline
                  autoPlay
                  aria-label="Sample clip with captions"
                />
                {selectedOption.defaults && (
                  <div className="caption-overlay">{selectedOption.previewText}</div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="live-demo-foot">
        <p>
          In the editor you have full control over your captions — change the size, location, color
          and fonts, and even apply different templates to different parts of the video.
        </p>
        <Button onClick={onOpenAllTemplates}>
          See all templates <ArrowRight size={15} />
        </Button>
      </div>
    </section>
  );
}
