import type { CSSProperties as CSS } from "react";
import type { DepthProfile } from "../templates/depthProfiles";

export function depthInk(
  id: string,
  p: DepthProfile,
  color: string,
  progress: number,
): CSS {
  const t = Math.max(0, Math.min(1, progress)),
    k = (1 - t) ** 3;
  const ink: CSS = {
    fontStyle: p.italic ? "italic" : "normal",
    letterSpacing: p.tracking + "em",
    textTransform: p.casing === "lower" ? "lowercase" : undefined,
    textShadow: "0 .025em .065em #09061942",
  };
  const gradient = (stops: string) =>
    Object.assign(ink, {
      backgroundImage: "linear-gradient(" + stops + ")",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "none",
      paddingInline: ".05em",
      filter: "drop-shadow(0 .025em .025em #08081077)",
    });
  switch (p.motion) {
    case "chrome":
      gradient(
        "172deg,#fff 14%," +
          color +
          " 42%,#fff 47%," +
          color +
          " 52%," +
          color +
          " 64%,#180922 88%",
      );
      ink.filter =
        "drop-shadow(0 .026em 0 " +
        color +
        ") drop-shadow(.012em .046em 0 #15102a) drop-shadow(0 .045em .03em #080513ab)";
      // The chrome highlights travel laterally and settle toward the centre.
      ink.backgroundImage =
        "linear-gradient(98deg,#fff 7%," +
        color +
        " 35%,#fff 42%," +
        color +
        " 51%," +
        color +
        " 65%,#fff 93%)";
      ink.backgroundSize = "125% 100%";
      ink.backgroundPosition = 50 + 50 * k + "% 50%";
      ink.scale = 1 - 0.33 * k;
      ink.rotate = -4 * k + "deg";
      break;
    case "flash":
      ink.filter =
        "brightness(" +
        (1 + k * 2) +
        ") drop-shadow(0 0 " +
        (0.045 + 0.4 * k) +
        "em " +
        color +
        "aa)";
      ink.scale = 1 - 0.37 * k;
      break;
    case "stack":
      ink.textShadow = "0 .04em 0 #194015,0 .08em .04em #05090891";
      ink.scale = 1 - 0.23 * k;
      break;
    case "arc":
      ink.scale = 1 - 0.55 * k + " " + (1 - 0.12 * k);
      ink.rotate = -5 + 13 * k + "deg";
      ink.transformOrigin = "center bottom";
      break;
    case "blur":
      ink.filter = "blur(" + 0.22 * k + "em)";
      ink.opacity = 1 - k;
      break;
    case "rise":
      ink.clipPath = "inset(" + (-12 + 112 * k) + "% -12% -14% -12%)";
      ink.opacity = 1 - k;
      if (id === "moonshot-gradient-estate")
        gradient(
          "175deg,#ffd1fc 12%," + color + " 54%,#581586 71%,#ffc1ec 95%",
        );
      break;
    case "fade":
      ink.opacity = t;
      break;
    case "glow":
      ink.textShadow = "0 .013em .085em " + color + "cc,0 .047em .05em #472409";
      ink.rotate = "-6deg";
      ink.scale = 1 - 0.4 * k;
      break;
    case "squeeze":
      ink.scale = 1 - 0.35 * k + " 1";
      ink.transformOrigin = "left center";
      break;
    case "pop":
      ink.scale = 1 - 0.28 * k;
      break;
    case "roll":
      ink.scale = "1 " + (1 - 0.8 * k);
      ink.filter = "blur(" + 0.09 * k + "em)";
      break;
    case "orbit":
      ink.rotate = -90 + 24 * k + "deg";
      ink.opacity = 1 - k;
      break;
    case "stretch":
      ink.scale = 0.8 - 0.71 * k + " 1.18";
      if (id === "moonshot-wall-projection")
        ink.opacity = 0.78 + 0.18 * (1 - k);
      ink.letterSpacing = "-.025em";
      break;
    case "swipe":
      ink.color = "#111313";
      ink.textShadow = "none";
      ink.paddingInline = ".16em";
      ink.paddingBlock = ".07em";
      ink.backgroundImage = "linear-gradient(" + color + "," + color + ")";
      ink.backgroundSize = 100 * (1 - k) + "% 100%";
      ink.backgroundPosition = "right center";
      ink.backgroundRepeat = "no-repeat";
      break;
    case "spring":
      ink.filter = "brightness(" + (1 + 2 * k) + ")";
      ink.opacity = 1 - k;
      ink.scale = 1 - 0.35 * Math.cos(t * 6.28) * (1 - t) ** 2;
      break;
    case "write":
      ink.clipPath = "inset(-30% " + (125 * k - 25) + "% -30% -25%)";
      ink.rotate = id === "moonshot-gatekeep" ? "-6deg" : "-2deg";
      break;
    case "stamp":
      ink.textShadow = ".045em .065em 0 #301606,0 .09em .12em #47190491";
      ink.scale = 1 - 0.48 * k;
      ink.rotate = -3 - 14 * k + "deg";
      break;
    case "bevel":
      gradient(
        "100deg,#760600 4%," +
          color +
          " 37%,#ff9b83 50%," +
          color +
          " 55%,#910c0a 92%",
      );
      ink.scale = 1 - 0.52 * k + " 1.09";
      break;
  }
  return ink;
}
