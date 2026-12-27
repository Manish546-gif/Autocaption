import { AbsoluteFill } from "remotion";
import { storyDetails, type StoryEvent } from "./story";
const reveal = (t: number) => 1 - (1 - Math.max(0, Math.min(1, t))) ** 3;
const edge = Array.from(
  { length: 125 },
  (_, i) =>
    i * 8.8 + "," + Math.round(Math.sin(i * 73) * 10 + Math.cos(i * 0.26) * 13),
).join(" ");

// The paper edges are deterministic so a seek and a render produce the same cut.
export function PaperArt({ at: f }: { at: number }) {
  const card = f >= 206;
  const rise = card ? reveal((f - 216) / 16) : 1;
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="domeInk">
          <stop stopColor="#222" />
          <stop offset=".4" stopColor="#ddd" />
          <stop offset="1" stopColor="#272727" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={card ? "#222e47" : "#a4a4a4"} />
      {card ? (
        <>
          <circle
            cx="788"
            cy="724"
            r={112 * reveal((f - 210) / 14)}
            fill="#eeeae0"
          />
          {Array.from({ length: 63 }, (_, n) => (
            <circle
              key={n}
              cx={(n * 737) % 1080}
              cy={560 + ((n * 97) % 670)}
              r={(n % 4) + 1}
              fill="#ede0bd"
              opacity={0.38}
            />
          ))}
          {["#df5a3b", "#251e1b", "#b79b7c"].map((ink, n) => (
            <polygon
              key={ink}
              points={"0,1000 " + edge + " 1090,1000"}
              fill={ink}
              stroke="#fcf6ef"
              strokeWidth={17}
              transform={
                "translate(0 " +
                (1000 + 170 * n + 940 * (1 - reveal((f - 213 - n * 5) / 11))) +
                ")"
              }
            />
          ))}
        </>
      ) : (
        Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={
              "M" +
              i * 60 +
              " 1420 v-" +
              (210 + 152 * Math.sin(i * 32)) +
              "h60v430"
            }
            fill={i % 2 ? "#676767" : "#858585"}
          />
        ))
      )}
      <g
        transform={
          card
            ? "translate(535 " + (1470 - rise * 690) + ") scale(.72)"
            : "translate(540 12) scale(1.4)"
        }
        stroke={card ? "#f9f6ee" : "#666"}
        strokeWidth={card ? 31 : 6}
        strokeLinejoin="round"
      >
        <path
          d="M-310 810V453H-263Q-245 180 -54 130V76H-30L0 0 30 76H54V130Q245 180 263 453H310V810Z"
          fill="url(#domeInk)"
        />
        {[-2, -1, 0, 1, 2].map((n) => (
          <path
            key={n}
            d={"M" + n * 12 + " 148 Q" + n * 95 + " 221 " + n * 112 + " 441"}
            fill="none"
            stroke="#373737"
            strokeWidth={9}
          />
        ))}
        <rect x={-330} width={660} y={455} height={54} fill="#404040" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect
            key={i}
            x={i * 55 - 269}
            y={528}
            width={35}
            height={256}
            fill="url(#domeInk)"
            stroke="#3c3c3c"
            strokeWidth={5}
          />
        ))}
      </g>
    </svg>
  );
}
export function PaperCards({ event, u }: { event: StoryEvent; u: number }) {
  const f = event.at;
  const [, , , , , title, second, last] = storyDetails["Paste Up"].lines.map(
    (v, i) => event.cue.copy?.[i] ?? v,
  );
  const rows = (s: string, n: number) =>
    s.trim().split(/\s+/).slice(0, n).join(" ");
  const opening = event.cue.copy?.[0] ?? storyDetails["Paste Up"].lines[0];
  const hero = event.cue.copy?.[1] ?? storyDetails["Paste Up"].lines[1];
  const talk = second.split(/\s+/),
    end = last.split(/\s+/);
  const beats: [number, string][] = [
    [0, rows(opening, 1)],
    [12, rows(opening, 2)],
    [25, opening.split(/\s+/).slice(2, 3).join(" ")],
    [37, opening.split(/\s+/).slice(2).join(" ") + " " + hero.toUpperCase()],
    [55, event.cue.copy?.[2] ?? "EVERYONE"],
    [
      74,
      (event.cue.copy?.[2] ?? "EVERYONE") +
        " " +
        (event.cue.copy?.[3] ?? "PHOTOGRAPHS."),
    ],
    [107, ""],
    [112, talk[0]],
    [123, rows(second, 2)],
    [135, talk.slice(2, 4).join(" ")],
    [158, talk.slice(4, 7).join(" ")],
    [179, talk.slice(7, 9).join(" ")],
    [188, talk.slice(7).join(" ")],
    [202, ""],
    [209, end[0]],
    [218, rows(last, 2)],
    [229, rows(last, 3)],
    [238, end.slice(3, 4).join(" ")],
    [249, end.slice(3, 5).join(" ")],
    [259, end.slice(3, 6).join(" ")],
    [273, end.slice(6).join(" ")],
  ];
  const label = beats
    .reduce((prev, [start, line]) => (f >= start ? line : prev), "")
    .trim()
    .split(/\s+/);
  const active = label.pop();
  return (
    <>
      {f >= 115 && f < 206 && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          preserveAspectRatio="none"
        >
          <polygon
            points={"0,1300 " + edge + " 1090,1300"}
            fill="#e7e1d8"
            transform="translate(0 1740)"
          />
        </svg>
      )}
      {f >= 206 && (
        <AbsoluteFill
          style={{
            transform: "translateX(" + (1 - reveal((f - 206) / 9)) * 100 + "%)",
          }}
        >
          <PaperArt at={f} />
          <div
            style={{
              position: "absolute",
              width: "100%",
              textAlign: "center",
              fontFamily: "DM Serif Display",
              fontWeight: 400,
              fontSize: Math.min(237, 2010 / Math.max(1, title.length)) * u,
              letterSpacing: "-.06em",
              color: "#f4ebde",
              top: "9%",
              opacity: reveal((f - 211) / 8),
            }}
          >
            {title}
          </div>
        </AbsoluteFill>
      )}
      {active && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
            top: f < 206 ? "70%" : "81%",
            background: "#0a0909ee",
            padding: "0 .32em",
            fontFamily: "Oswald Variable",
            fontSize:
              Math.min(
                55,
                1460 / Math.max(1, label.join(" ").length + active.length),
              ) * u,
            fontWeight: 700,
            color: "#fff9e9",
          }}
        >
          {label.length ? label.join(" ") + " " : ""}
          <span style={{ color: "#f5d634" }}>{active}</span>
        </div>
      )}
    </>
  );
}
