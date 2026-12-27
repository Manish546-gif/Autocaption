import {
  AbsoluteFill,
  Freeze,
  Html5Video,
  OffthreadVideo,
  getRemotionEnvironment,
  useVideoConfig,
} from "remotion";
import { PaperArt, PaperCards } from "./PaperArt";
import type { CSSProperties } from "react";
import { storyDetails, type StoryEvent } from "./story";
const ease = (n: number) => 1 - (1 - Math.max(0, Math.min(1, n))) ** 3;
const black = "#090e11",
  yellow = "#ffcf37";
const centre: CSSProperties = {
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  textAlign: "center",
  width: "84%",
};
const torn = Array.from({ length: 128 }, (_, i) => {
  const r = 48 + 1.5 * Math.sin(81 * i) + 0.5 * Math.sin(17 * i),
    angle = (i * Math.PI) / 64;
  return (
    (50 + r * Math.cos(angle)).toFixed(2) +
    "% " +
    (50 + r * Math.sin(angle)).toFixed(2) +
    "%"
  );
}).join(",");
export function PaperBackground({ event }: { event: StoryEvent }) {
  const { width, height } = useVideoConfig(),
    u = Math.min(width, height) / 1080;
  const f = event.at,
    city = f >= 114;
  const [line, hero, , , story] = storyDetails["Paste Up"].lines.map(
    (value, i) => event.cue.copy?.[i] ?? value,
  );
  const headline = city ? story : hero;
  return (
    <AbsoluteFill
      style={{
        opacity: event.cue.strength / 100,
        background:
          "repeating-linear-gradient(40deg,#ede9df 0 2px,#e8e5db 3px 4px)",
      }}
    >
      {city ? (
        <PaperArt at={f} />
      ) : (
        <div
          style={{
            position: "absolute",
            transform: "scale(" + ease((f - 3) / 10) + ")",
            background: "#e65c3c",
            width: "71%",
            height: "38%",
            left: "16%",
            top: "9%",
            clipPath: "polygon(" + torn + ")",
          }}
        />
      )}
      <svg
        style={{
          opacity: ease((f - 9) / 10),
          transform: city ? "scaleX(-1)" : undefined,
        }}
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        {[0, 1, 2, 3].map((n) => (
          <circle
            key={n}
            r={74 + n * 25}
            cx="160"
            cy="1130"
            stroke="#df5a3b"
            fill="none"
            strokeWidth="13"
          />
        ))}
      </svg>
      {(city || f < 106) && (
        <div
          data-track-title
          data-user-title
          style={{
            position: "absolute",
            width: "max-content",
            left: city ? "50%" : "7%",
            top: city ? "17%" : "13%",
            transform: city ? "translate(-50%,-50%)" : undefined,
            whiteSpace: "nowrap",
          }}
        >
          {!city && (
            <div
              style={{
                width: "max-content",
                fontFamily: "Oswald Variable",
                fontWeight: 700,
                fontSize: Math.min(55, 1240 / Math.max(1, line.length)) * u,
                background: "#f2d260",
                color: "#201d1b",
                padding: "0 .28em",
                borderBottom: ".08em solid #dc6036",
                lineHeight: 1.24,
                opacity: 1 - ease((f - 101) / 4),
              }}
            >
              {line}
            </div>
          )}
          <div
            style={{
              width: "max-content",
              fontFamily: "DM Serif Display",
              fontWeight: 400,
              fontSize:
                Math.min(
                  city ? 213 : 147,
                  1450 / Math.max(1, headline.length),
                ) * u,
              letterSpacing: "-.065em",
              color: city ? "#fff" : "#201d1b",
              lineHeight: 1.05,
              textShadow: city ? "0 .015em .05em #0006" : undefined,
              opacity: city
                ? ease((f - 116) / 10)
                : ease((f - 33) / 12) * (1 - ease((f - 101) / 4)),
              transform:
                "translateX(" +
                (city ? 0 : -50 * (1 - ease((f - 33) / 12))) +
                "%)",
              background:
                "linear-gradient(transparent 79%,#edcb56 79% 94%,transparent 94%) no-repeat",
              backgroundSize:
                100 * ease((f - (city ? 185 : 54)) / 18) + "% 100%",
            }}
          >
            {headline}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
}
export function StoryLayer({
  event,
  src,
}: {
  event: StoryEvent;
  src?: string;
}) {
  const { name, at: f, cue } = event;
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const words = storyDetails[name].lines.map((v, i) => cue.copy?.[i] ?? v);
  const [one, two, three, four, five, six, seven, eight] = words;
  const u = Math.min(width, height) / 1080;
  const text = (
    s: string,
    size: number,
    max = 785,
    style: CSSProperties = {},
  ) => (
    <div
      style={{
        fontSize: Math.min(size, max / (Math.max(1, s.length) * 0.65)) * u,
        lineHeight: 1.12,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {s}
    </div>
  );
  const pill = (s: string, color: string, ink: string) => (
    <div
      style={{
        display: "inline-block",
        color: ink,
        background: color,
        borderRadius: "4em",
        padding: ".48em 1.05em",
        marginTop: ".58em",
      }}
    >
      {text(s, 48, 475)}
    </div>
  );
  const flash = (start: number, span = 14) => (
    <AbsoluteFill
      style={{
        background: "white",
        opacity: Math.max(0, 1 - Math.abs(f - start) / span) * 0.54,
      }}
    />
  );
  function scene() {
    switch (name) {
      case "Paste Up":
        return <PaperCards event={event} u={u} />;
      case "Before / After":
        return (
          <div
            style={{
              position: "absolute",
              left: "4%",
              top: "2.8%",
              background: f < 120 ? "#09090add" : "#5145dc",
              color: "white",
              fontWeight: 650,
              padding: ".26em .57em",
              borderRadius: ".22em",
            }}
          >
            {text(f < 120 ? one : two, 48, 590)}
          </div>
        );
      case "It's On": {
        const show =
          Math.min(1, Math.max(0, (f - 212) / 9)) * (1 - ease((f - 282) / 6));
        const opening =
          f < 219
            ? 50 + 50 * (1 - ease((f - 211) / 4))
            : 50 * (1 - ease((f - 218) / 6));
        const details = (start: number) => ({
          opacity: ease((f - start) / 6),
          transform: "translateY(" + (1 - ease((f - start) / 6)) * 35 + "%)",
        });
        return (
          <>
            {f < 32 && (
              <div
                style={{
                  position: "absolute",
                  left: "5%",
                  top: "8%",
                  opacity: ease(f / 6) * (1 - ease((f - 25) / 6)),
                  background: black,
                  color: "white",
                  padding: ".27em .7em",
                  borderRadius: "1em",
                }}
              >
                {text(one, 34, 685)}
              </div>
            )}
            {flash(165, 8)}
            {f >= 211 && f < 288 && (
              <>
                <div
                  style={{
                    ...centre,
                    top: "13%",
                    width: "max-content",
                    padding: ".18em .4em",
                    background: "#fff",
                    opacity: ease((f - 211) / 5),
                    clipPath:
                      "inset(0 " +
                      opening +
                      "% 0 " +
                      100 * Math.max(0, Math.min(1, (f - 281) / 7)) +
                      "%)",
                  }}
                >
                  <div
                    style={{
                      fontSize: Math.min(82, 1170 / two.length) * u,
                      letterSpacing: "-.05em",
                      fontWeight: 850,
                    }}
                  >
                    {two.split(" ")[0]}{" "}
                    <span
                      style={{
                        color: "#816722",
                        borderBottom: ".024em solid #daba4d",
                      }}
                    >
                      {two.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    ...centre,
                    top: "45.5%",
                    transform:
                      "translateX(-50%) scaleX(" + (0.12 + 0.88 * show) + ")",
                    width: "79%",
                    background: "#fff",
                    borderRadius: ".5em",
                    textAlign: "left",
                    padding: "1em",
                    opacity: show,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: ".065em solid " + yellow,
                      paddingBottom: ".48em",
                      ...details(219),
                    }}
                  >
                    {text(three, 48, 355, { fontWeight: 600 })}
                    {text(four, 48, 355, details(222))}
                  </div>
                  {text(five, 48, 760, {
                    fontWeight: 650,
                    ...details(225),
                    padding: ".67em 0",
                    borderBottom: ".065em solid " + yellow,
                  })}
                  {text(six, 46, 760, {
                    padding: ".72em 0 .56em",
                    ...details(230),
                    fontWeight: 600,
                    width: "58%",
                    borderBottom: ".065em solid " + yellow,
                  })}
                </div>
              </>
            )}
            {f >= 288 && (
              <div
                style={{
                  ...centre,
                  background: black,
                  color: "white",
                  top: "8%",
                  minHeight: "19%",
                  padding: ".8em",
                  borderRadius: ".6em",
                  scale: 0.94 + 0.06 * ease((f - 288) / 7),
                }}
              >
                {text(seven, 100, 862, {
                  letterSpacing: "-.06em",
                  fontWeight: 550,
                  ...details(290),
                })}
                <div style={details(298)}>{pill(eight, yellow, black)}</div>
              </div>
            )}
          </>
        );
      }
      case "You're Invited": {
        const show = ease((f - 146) / 6) * (1 - ease((f - 285) / 8));
        return (
          <>
            {show > 0 && (
              <div
                style={{
                  ...centre,
                  width: "69%",
                  top: "45.2%",
                  transform:
                    "translateX(-50%) scale(" + (0.92 + 0.08 * show) + ")",
                  background: "#080809f5",
                  color: "white",
                  borderRadius: ".6em",
                  overflow: "hidden",
                  opacity: show,
                  textAlign: "left",
                }}
              >
                {text(one, 81, 663, {
                  clipPath:
                    "inset(0 " + 100 * (1 - ease((f - 148) / 8)) + "% 0 0)",
                  color: black,
                  background: "#efac15",
                  textAlign: "center",
                  fontFamily: "Anton",
                  padding: ".18em",
                })}
                <div style={{ padding: ".65em" }}>
                  {text(two, 38, 625, {
                    letterSpacing: ".105em",
                    opacity: ease((f - 152) / 6),
                  })}
                  {text(three, 38, 625, {
                    marginTop: ".45em",
                    opacity: ease((f - 155) / 6),
                    letterSpacing: ".105em",
                  })}
                  <div
                    style={{
                      textAlign: "right",
                      marginTop: "1.95em",
                      opacity: ease((f - 160) / 6),
                      paddingBottom: ".45em",
                    }}
                  >
                    {text(four, 31, 380, {
                      color: black,
                      background: "#efac15",
                      borderRadius: "3em",
                      display: "inline-block",
                      padding: ".25em .63em",
                      letterSpacing: ".055em",
                    })}
                  </div>
                </div>
              </div>
            )}
            {f >= 294 && f < 390 && (
              <AbsoluteFill
                style={{
                  background: "white",
                  color: black,
                  alignItems: "center",
                }}
              >
                <div style={{ ...centre, top: "10%", fontFamily: "Anton" }}>
                  {text(one, 104, 785, {
                    clipPath:
                      "inset(0 0 " + 100 * (1 - ease((f - 294) / 6)) + "% 0)",
                  })}
                  {text(two, 106, 745, {
                    opacity: ease((f - 298) / 5),
                    background: "#efac15",
                    display: "inline-block",
                    padding: ".04em .15em",
                  })}
                </div>
                <div style={{ ...centre, top: "85%" }}>
                  {text(five, 48, 608, { letterSpacing: ".1em" })}
                  {text(six, 25, 580, {
                    marginTop: ".5em",
                    letterSpacing: ".16em",
                  })}
                </div>
              </AbsoluteFill>
            )}
          </>
        );
      }
      case "Offer Belt": {
        const start = (cue.startMs * fps) / 1000,
          len = ((cue.endMs - cue.startMs) * fps) / 1000;
        return (
          <>
            {f < 195 && src && (
              <div
                style={{
                  ...centre,
                  top: "39%",
                  width: "89%",
                  background: "#07070a",
                  padding: ".65em 0",
                  opacity: ease(f / 6) * (1 - ease((f - 189) / 6)),
                  transform:
                    "translateX(-50%) translateY(" +
                    (1 - ease(f / 7)) * 15 +
                    "%)",
                }}
              >
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: ".25em",
                      top: i ? "91%" : "3%",
                      background:
                        "repeating-linear-gradient(90deg,transparent 0 2%,white 2% 4.8%,transparent 4.8% 6%)",
                    }}
                  />
                ))}
                <div style={{ width: "100%", overflow: "hidden" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "2%",
                      transform: "translateX(" + (-2 - (f / 195) * 81) + "%)",
                    }}
                  >
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: "0 0 29%",
                          aspectRatio: "1",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <Freeze
                          frame={Math.min(
                            durationInFrames - 1,
                            Math.round(start + ((i + 0.5) / 6) * len),
                          )}
                        >
                          {getRemotionEnvironment().isRendering ? (
                            <OffthreadVideo
                              src={src}
                              muted
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          ) : (
                            <Html5Video
                              src={src}
                              muted
                              pauseWhenBuffering
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          )}
                        </Freeze>
                      </div>
                    ))}
                  </div>
                </div>
                {text(one, 40, 450, {
                  position: "absolute",
                  background: "#ff355a",
                  opacity: ease((f - 5) / 6),
                  borderRadius: "1em",
                  color: "white",
                  padding: ".13em .65em",
                  top: "-5%",
                  left: "6%",
                })}
              </div>
            )}
            {flash(214, 6)}
            {f >= 390 && (
              <>
                <div style={{ ...centre, top: "10%", fontFamily: "Anton" }}>
                  {text(one, 118, 785, {
                    clipPath:
                      "inset(" + 100 * (1 - ease((f - 389) / 7)) + "% 0 0)",
                  })}
                  {text(two, 104, 820, {
                    opacity: ease((f - 394) / 8),
                    display: "inline-block",
                    color: "white",
                    background: "#ff2e57",
                    padding: "0 .12em",
                  })}
                </div>
                <div
                  style={{
                    ...centre,
                    top: "88%",
                    opacity: ease((f - 411) / 7),
                  }}
                >
                  {pill(three, black, "#ff4667")}
                </div>
              </>
            )}
          </>
        );
      }
    }
  }
  return (
    <AbsoluteFill
      data-story={name}
      style={{
        fontFamily: "Inter Variable, sans-serif",
        fontWeight: 850,
        fontSize: u * 48,
        color: black,
        pointerEvents: "none",
        opacity: cue.strength / 100,
      }}
    >
      {scene()}
    </AbsoluteFill>
  );
}
