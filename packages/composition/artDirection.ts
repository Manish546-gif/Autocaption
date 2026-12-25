import type { CSSProperties } from "react";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/playfair-display/wght-italic.css";

const jakarta =
  '"Plus Jakarta Sans Variable","Noto Sans Devanagari Variable", sans-serif';
const display =
  '"Playfair Display Variable","Noto Sans Devanagari Variable",serif';
const shadow = "0 .04em .04em #10090799,0 .09em .18em #10090785";
export function lettering(
  id: string,
  hero: boolean,
  elapsed: number,
  color: string,
  ink: string,
): CSSProperties {
  const progress = (delay: number, duration: number) =>
    1 - (1 - Math.max(0, Math.min(1, (elapsed - delay) / duration))) ** 3;
  const p = progress(45, 280);
  if (id === "ember-stack" || id === "blue-stack") {
    return hero
      ? {
          letterSpacing: "-.065em",
          fontWeight: 900,
          textShadow:
            id === "ember-stack"
              ? "0 .027em 0 #9D410D,0 .06em .07em #281100AA,0 0 .26em #ff91004d"
              : shadow,
          WebkitTextStroke: "0",
          scale: 1 + 0.055 * Math.sin(p * Math.PI),
        }
      : {
          fontFamily: jakarta,
          fontStyle: "italic",
          fontWeight: 800,
          letterSpacing: "-.044em",
          translate: "0 " + 0.38 * (1 - p) + "em",
          textShadow: shadow,
          WebkitTextStroke: "0",
        };
  }
  if (id === "sunday") {
    if (!hero)
      return {
        fontFamily: jakarta,
        textTransform: "none",
        fontWeight: 800,
        textShadow: shadow,
      };
    return {
      fontFamily: display,
      fontStyle: "italic",
      fontWeight: 800,
      textTransform: "none",
      letterSpacing: "-.035em",
      background:
        "linear-gradient(105deg," +
        ink +
        " 94%,transparent 94%) no-repeat left center / " +
        p * 112 +
        "% 95%",
      padding: "0 .11em .09em",
      WebkitTextStroke: "0",
      textShadow: "none",
      rotate: "-2deg",
    };
  }
  if (id === "film-club") {
    return {
      fontFamily: display,
      fontWeight: 900,
      fontStyle: "italic",
      textTransform: "lowercase",
      letterSpacing: "-.055em",
      textShadow:
        "0 0 .05em " +
        color +
        "88,0 0 .28em " +
        color +
        "99,0 .08em .15em #021500",
      WebkitTextStroke: "0",
      scale: 1 + 0.09 * (1 - p),
      translate: "0 " + 0.28 * (1 - p) + "em",
    };
  }
  if (id === "postcard") {
    return hero
      ? {
          fontFamily: '"Caveat Variable", cursive',
          fontWeight: 700,
          letterSpacing: "-.045em",
          textTransform: "none",
          rotate: "-7deg",
          color,
          WebkitTextStroke: ".012em " + color,
          textShadow: shadow,
          clipPath: "inset(-40% " + (100 - 120 * p) + "% -45% -30%)",
        }
      : {
          fontFamily: jakarta,
          fontWeight: 800,
          textTransform: "none",
          textShadow: shadow,
          letterSpacing: "-.05em",
        };
  }
  if (id === "headliner" && hero) {
    return {
      letterSpacing: "-.018em",
      textShadow: "none",
      backgroundImage:
        "linear-gradient(165deg,#ffb257 0%," + color + " 44%,#B51D08 100%)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextStroke: "0",
      WebkitTextFillColor: "transparent",
      filter:
        "drop-shadow(0 .017em 0 #782312) drop-shadow(0 .035em .04em #290c055e)",
    };
  }
  return {};
}
