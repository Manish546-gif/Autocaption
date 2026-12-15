/**
 * WhiteStair reference source extracted from:
 * https://whitestair.com/static/js/main.9b3c493f.js
 * Webpack module: 5034
 * Generated: 2026-12-15T11:53:35.329Z
 *
 * This is de-minified reference code. Production names remain minified because the
 * deployed site does not publish source maps. Review licensing before redistribution.
 * Contains the complete template definition array and resolved template defaults.
 */

const webpackModule = {
5034(e, t, n) {
  n.d(t, {
    DS: () => U,
    Ec: () => S,
    GW: () => L,
    V8: () => b,
    VH: () => R,
    Zj: () => B,
    gh: () => I,
    gi: () => M,
    h3: () => A,
    su: () => T
  });
  var u = n(7051),
    r = n(4153),
    i = n(119),
    o = n(6567),
    a = n(9892),
    s = n(4052),
    l = n(5030),
    c = n(2301),
    D = n(2312),
    d = n(1418),
    h = n(4982),
    F = n(4058),
    p = n(5578),
    f = n(3275);
  const m = {
      fontFamily: "Arial",
      fontSize: 36,
      fontWeight: 600,
      color: "#FFFFFF",
      backgroundColor: "#000000",
      backgroundOpacity: .7,
      glowEffect: !1,
      glowColor: "#8A52BC",
      fontBorderWidth: 0,
      fontBorderColor: "#000000",
      hasBackground: !1,
      position: "bottom",
      singleLine: !1,
      fixedChunking: !1,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      gapThreshold: .3,
      highlightColor: null,
      highlightMode: null,
      animation: null,
      boxTextColor: "#000000",
      highlightGlowColor: null,
      sampleWord: null,
      gradientColors: null,
      gradientDirection: null,
      customCSS: null,
      slidingHighlight: !1,
      slidingHighlightColor: null,
      slidingHighlightBg: null,
      disableTransitions: !1,
      colorTemplates: null,
      shineColors: null,
      fusionColors: null,
      tripleColors: null,
      smooth: !1,
      smoothColors: null,
      smoothFusion: !1,
      pillBg: null,
      line2Style: null,
      perfect: !1,
      perfectColors: null,
      popular: !1,
      popularColors: null,
      boxed: !1,
      boxedColors: null,
      boxedSplit: !1,
      focus: !1,
      focusColors: null,
      open: !1,
      openColor: null,
      noCaption: !1,
      master: !1,
      cook: !1,
      cookLayout: "word",
      creator: !1,
      creatorColor: "#2baeff",
      creatorLine1Color: "#ffffff",
      creator2: !1,
      creator2Color: "#1cd0ff",
      creator2SubColor: "#ffffff",
      creator3: !1,
      creator3Color: "#76ff03",
      creator3SubColor: "#d0d0d0",
      creator4: !1,
      creator4Color: "#FF9100",
      creator4SubColor: "#FFFFFF",
      discipline: !1,
      disciplineColor: "#ffffff",
      disciplineAccent: "#E50012",
      kinetic: !1,
      kineticColor: "#FFFFFF",
      kineticAccent: "#FFF76B",
      kineticMetal: "#00C7FC",
      impactGlow: !1,
      impactVariant: null,
      impactAccent: "#E60000",
      impactColor: "#FFFFFF",
      slam: !1,
      slamColor: "#FFFFFF",
      punch: !1,
      punchAccent: "#FFED00",
      punchColor: "#FFFFFF",
      punchSeed: 0,
      punchExit: !1,
      redWipe: !1,
      redWipeAccent: "#D11100",
      redWipeColor: "#FFFFFF",
      redWipeSeed: 0,
      estate: !1,
      estateLightColor: "#ebebeb",
      estateDarkColor: "#3a88fe",
      estateSubColor: "#FFFFFF",
      estateOverlay: !1,
      estateTri: !1,
      estateFlash: !1,
      dynamicLayout: !1,
      dynEstate: !1,
      dynClassic: !1,
      dynDoctor: !1,
      dynLuxe: !1,
      luxePalette: null,
      luxeLight: null,
      luxeDark: null,
      luxeVariant: null,
      gilded: !1,
      scriptMix: !1,
      scriptMixAccent: null,
      scriptMixVariant: null,
      scriptMixExtrude: null,
      cursiveGlow: !1,
      dynCreator: !1,
      dynCreatorColor: o.JZ,
      dynCreatorSubColor: o.yH,
      cyber: !1,
      editor: !1,
      editorColor: null,
      editorTextColor: null,
      editorMainColor: null,
      editorShineColor: null,
      cyberL1Color: "#00a3e0",
      cyberL2Color: "#ffffff",
      cyberL1Font: "Bebas Neue",
      cyberL2Font: "Montserrat",
      crazy: !1,
      crazyColor: "#FF8F00",
      crazyShineColor: null,
      crazySubColor: "#FFFFFF",
      crazy2: !1,
      crazy2Color: "#04aefc",
      crazy2SubColor: "#FFFFFF",
      crazy2WordByWord: !1,
      spark: !1,
      sparkColor: "#9EFF12",
      sparkSubColor: "#FFFFFF",
      gamer: !1,
      gamerColor: "blue",
      gamerMode: "line",
      gamerDynamicColor: !1,
      cursive: !1,
      cursiveFont: "Dancing Script",
      cursiveColor: "#F472B6",
      solo: !1,
      hind: !1,
      hindColors: null,
      hindColor: null,
      girly: !1,
      bubble: !1,
      outlineColor: null,
      spotlight: !1,
      spotlightContextColor: null,
      spotlightTuckColor: null,
      sticker: !1,
      stickerPaperColor: null,
      stickerOutlineColor: null,
      stickerShadowColor: null,
      ransom: !1,
      ransomAnimate: !1,
      ransomSeed: 0,
      tornPaper: !1,
      tornPaperColor: null,
      tornShadowColor: null,
      karaoke: !1,
      karaokeColors: null,
      lineFonts: null,
      textCase: "lowercase",
      popupChat: !1,
      popupChatColor: null,
      popupChatDirection: "right",
      notificationBanner: !1,
      notifAppType: "whatsapp",
      notifSenderName: null,
      notifDefaultTransition: null,
      oneWordEligible: !1,
      story: !1,
      storyColor: "#000000",
      storyAccentColor: "#E50012",
      vogue: !1,
      vogueColor: "#FFFFFF",
      vogueHeroColor: "#FFFFFF",
      vogueAccentColor: "#F5C04A",
      clean: !1,
      cleanColor: "#F2DA52",
      cleanSubColor: "#FFFBEA",
      cleanPlain: !1,
      oneLineOnly: !1,
      typographyDynamic: !1,
      accentColor: null,
      podcast: !1,
      podcastGhostColor: null,
      tags: []
    },
    g = e => (0, u.A)((0, u.A)({}, m), e),
    C = "#594c52",
    E = /#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/,
    A = e => e && e.outlineColor || (e => {
      const t = e || {},
        n = t.textShadow || t.WebkitTextStroke || t.webkitTextStroke || "",
        u = String(n).match(E);
      return u ? u[0] : C;
    })(e && e.customCSS) || C,
    y = [g({
      id: "mrbeast-classic",
      name: "Classic",
      description: "white text",
      fontFamily: "lato",
      fontSize: 34,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      oneWordEligible: !0,
      tags: ["Single-line"]
    }), g({
      id: "handwritten",
      name: "Handwritten",
      description: "Thin handwriting \u2014 double-tap any word to bold, underline, circle or highlight it",
      fontFamily: "Mynerve",
      fontSize: 34,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      handwritten: !0,
      handwrittenMark: "mixed",
      handwrittenBold: !1,
      handwrittenMarkColor: "#2f6bff",
      customCSS: {
        textShadow: "0 1px 3px rgba(0,0,0,0.3)",
        letterSpacing: "0.015em"
      },
      tags: ["Single-line", "Per-word"]
    }), g({
      id: "solo",
      name: "Solo",
      description: "Like Classic, but each word can be moved, sized and coloured on its own",
      fontFamily: "lato",
      fontSize: 34,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      solo: !0,
      oneWordEligible: !0,
      tags: ["Single-line", "Per-word"]
    }), g({
      id: "no-caption",
      name: "No Caption",
      description: "Hides the caption for the selected duration \u2014 the raw video shows through",
      fontFamily: "lato",
      fontSize: 34,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      noCaption: !0,
      tags: ["Utility"]
    }), g({
      id: "master",
      name: "Master",
      description: "Dynamic Hormozi-style captions \u2014 bold lowercase words, one word per line getting a random curvy cream/blue gradient split, laid out fresh per line",
      fontFamily: "Inter",
      fontSize: 40,
      fontWeight: 900,
      color: "#f3f4f6",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      master: !0,
      disableTransitions: !0,
      tags: ["Dynamic"]
    }), g({
      id: "typo-simple",
      name: "Simple",
      description: "Dynamic typography \u2014 every chunk is laid out with a different one of the 8 templates",
      fontFamily: "Archivo Black",
      fontSize: 40,
      fontWeight: 900,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      typographyDynamic: !0,
      accentColor: "#00c7fc",
      colorTemplates: [{
        label: "Sky",
        typoColors: {
          accent: "#00c7fc",
          base: "#FFFFFF"
        }
      }, {
        label: "Red",
        typoColors: {
          accent: "#ff3344",
          base: "#FFFFFF"
        }
      }, {
        label: "Lime",
        typoColors: {
          accent: "#B7FF3C",
          base: "#FFFFFF"
        }
      }, {
        label: "Gold",
        typoColors: {
          accent: "#FFC531",
          base: "#FFFFFF"
        }
      }, {
        label: "Pink",
        typoColors: {
          accent: "#FF5FA2",
          base: "#FFFFFF"
        }
      }, {
        label: "Violet",
        typoColors: {
          accent: "#A77BFF",
          base: "#FFFFFF"
        }
      }, {
        label: "Ink",
        typoColors: {
          accent: "#00c7fc",
          base: "#101014"
        }
      }],
      solo: !0,
      tags: ["Typography"]
    }), g({
      id: "podcast",
      name: "Podcast",
      description: "Silence-driven captions \u2014 words stack bottom-left and brighten from grey to white as they are spoken; pauses cut the block",
      fontFamily: "Montserrat",
      fontSize: 40,
      fontWeight: 700,
      color: "#FFFFFF",
      podcast: !0,
      podcastGhostColor: "rgba(255,255,255,0.32)",
      solo: !0,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 9,
      linesPerBlock: 4,
      fontBorderWidth: 0,
      position: "bottom",
      textCase: "uppercase",
      notifDefaultTransition: null,
      tags: ["Dynamic"]
    }), g({
      id: "discipline",
      name: "Discipline",
      description: "Editorial 3-4 line captions \u2014 a big dominant word with a cursive accent word, in three rotating layouts",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat", "Alex Brush"],
      fontSize: 101,
      fontWeight: 800,
      color: "#ffffff",
      discipline: !0,
      disciplineColor: "#ffffff",
      disciplineAccent: "#E50012",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 5,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !0,
      tags: []
    }), g({
      id: "kinetic",
      name: "Kinetic",
      description: "Scattered kinetic typography \u2014 six slots with a flat red accent word and a 3D metallic hero word",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat"],
      fontSize: 76,
      fontWeight: 900,
      color: "#ffffff",
      kinetic: !0,
      kineticColor: "#FFFFFF",
      kineticAccent: "#FFF76B",
      kineticMetal: "#00C7FC",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 8,
      linesPerBlock: 6,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !0,
      tags: []
    }), g({
      id: "impact-glow",
      name: "Impact",
      description: "Two-line neon captions \u2014 a tall glowing uppercase line over a soft white lowercase line",
      fontFamily: "Oswald",
      lineFonts: ["Oswald", "Montserrat"],
      fontSize: 80,
      fontWeight: 700,
      color: "#ffffff",
      impactGlow: !0,
      impactAccent: "#E60000",
      impactColor: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !1,
      tags: []
    }), g({
      id: "impact-2",
      name: "Impact 2",
      description: "Impact with a glowing lime handwritten line over a soft white uppercase line",
      fontFamily: "Shadows Into Light Two",
      lineFonts: ["Shadows Into Light Two", "Montserrat"],
      fontSize: 80,
      fontWeight: 700,
      color: "#ffffff",
      impactGlow: !0,
      impactAccent: "#9EFF12",
      impactColor: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !1,
      tags: []
    }), g({
      id: "clean",
      name: "Clean Classic",
      description: "Bold white captions that rotate four big/small word layouts as the reel runs",
      fontFamily: "Inter",
      lineFonts: ["Inter", "Inter"],
      fontSize: 80,
      fontWeight: 800,
      color: "#ffffff",
      impactGlow: !0,
      impactVariant: "clean",
      impactAccent: "#FFFFFF",
      impactColor: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !1,
      tags: ["Minimal"]
    }), g({
      id: "hook",
      name: "Hook",
      description: "Creator-reel stack \u2014 light Poppins lines around one huge ultra-bold word, italic accents, every line slides up as spoken",
      fontFamily: "Poppins",
      fontSize: 54,
      fontWeight: 900,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      textCase: "lowercase",
      smooth: !0,
      hookStack: !0,
      smoothColors: {
        main: "#ffffff",
        glow: "#000000",
        line1: "#ffffff",
        line3: "#ffffff"
      },
      hookBoxColor: "#FF0000",
      lineFonts: ["Poppins", "Poppins", "Poppins"],
      colorTemplates: [{
        label: "White",
        color: "#ffffff",
        smoothColors: {
          main: "#ffffff",
          glow: "#000000",
          line1: "#ffffff",
          line3: "#ffffff"
        }
      }, {
        label: "Red",
        color: "#ff2a2a",
        smoothColors: {
          main: "#ff2a2a",
          glow: "#000000",
          line1: "#ffffff",
          line3: "#ffffff"
        }
      }, {
        label: "Yellow",
        color: "#ffd400",
        smoothColors: {
          main: "#ffd400",
          glow: "#000000",
          line1: "#ffffff",
          line3: "#ffffff"
        }
      }, {
        label: "Cyan",
        color: "#22d3ee",
        smoothColors: {
          main: "#22d3ee",
          glow: "#000000",
          line1: "#ffffff",
          line3: "#ffffff"
        }
      }],
      disableTransitions: !0,
      tags: ["Three-line", "Kinetic", "New"]
    }), g({
      id: "red-wipe",
      name: "Red Wipe",
      description: "Bold white lines over an italic serif phrase on a red block that wipes in",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat", "Playfair Display"],
      fontSize: 62,
      fontWeight: 700,
      color: "#ffffff",
      redWipe: !0,
      redWipeAccent: "#D11100",
      redWipeColor: "#FFFFFF",
      redWipeSeed: 0,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 6,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !1,
      tags: []
    }), g({
      id: "headline",
      name: "Headline",
      description: "Small tracked top line over a giant glowing, shining condensed headline \u2014 words appear, then both lines zoom",
      fontFamily: "Inter",
      lineFonts: ["Inter", "Anton"],
      lineScales: [.65, 3.1],
      fontSize: 48,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      headlineWords: 8,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      line2Style: {
        color: "#FFAA00",
        fontFamily: "Anton",
        textCase: "uppercase",
        letterSpacing: "0.01em"
      },
      headlineGlow: {
        top: "#FFD780",
        color: "#FFAA00",
        bottom: "#E08A00",
        shine: "#FFF0C8",
        stretchY: 1.15
      },
      customCSS: {
        backgroundColor: "transparent",
        boxShadow: "none",
        lineHeight: .95
      },
      notifDefaultTransition: "appear-zoom",
      tags: ["Two-line", "Bold", "New"]
    }), g({
      id: "headline-2",
      name: "Headline 2",
      description: "Fiery two-line headline \u2014 small italic top line over a big blazing condensed line; words ignite one by one, then burn away",
      fontFamily: "Bangers",
      lineFonts: ["Bangers", "Oswald"],
      lineScales: [.8, 2],
      headlineFit: [16, 11],
      fontSize: 48,
      fontWeight: 400,
      color: "#FFC21A",
      singleLine: !0,
      fixedChunking: !0,
      headlineWords: 8,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      line2Style: {
        color: "#FFB300",
        fontFamily: "Oswald",
        fontWeight: 700,
        textCase: "uppercase",
        letterSpacing: "0.01em"
      },
      headlineGlow: {
        top: "#FFF3A0",
        color: "#FFB300",
        bottom: "#FF6A00",
        shine: "#FFF0C8"
      },
      headlineFire: !0,
      customCSS: {
        backgroundColor: "transparent",
        boxShadow: "none",
        lineHeight: .95
      },
      notifDefaultTransition: "appear-zoom",
      outDefaultTransition: "burn-out",
      tags: ["Two-line", "Bold", "New"]
    }), g({
      id: "vogue",
      name: "Vogue",
      description: "Magazine-cover caption \u2014 tracked kicker, giant condensed hero word, gold italic serif tail",
      fontFamily: "Anton",
      lineFonts: ["Inter", "Anton", "Instrument Serif"],
      fontSize: 48,
      fontWeight: 400,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 4,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      vogue: !0,
      vogueColor: "#FFFFFF",
      vogueHeroColor: "#FFF995",
      vogueAccentColor: "#FFFFFF",
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Three-line", "Editorial", "New"]
    }), g({
      id: "clean-2",
      name: "Clean",
      description: "Big lowercase main word with small lines tucked above and below it \u2014 yellow glow by default",
      fontFamily: "Inter",
      lineFonts: ["Inter", "Inter", "Inter"],
      fontSize: 48,
      fontWeight: 800,
      color: "#F2DA52",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 3,
      maxWordsPerChunk: 7,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      clean: !0,
      cleanColor: "#F2DA52",
      cleanSubColor: "#FFFBEA",
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Three-line", "Clean", "New"]
    }), g({
      id: "clean-plain",
      name: "Clean 2",
      description: "Big lime main word, bold white lines tucked around it \u2014 line 3 can carry a coloured word",
      fontFamily: "Inter",
      lineFonts: ["Inter", "Inter", "Inter"],
      fontSize: 48,
      fontWeight: 800,
      color: "#D9F75C",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 6,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      clean: !0,
      cleanPlain: !0,
      cleanColor: "#D9F75C",
      cleanSubColor: "#FFFFFF",
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Three-line", "Clean", "New"]
    }), g({
      id: "punch",
      name: "Punch",
      description: "Punchy 2-3 line captions \u2014 one loud yellow line against quiet italic serif, each sliding in from its own direction",
      fontFamily: "Oswald",
      lineFonts: ["Oswald", "Merriweather"],
      fontSize: 96,
      fontWeight: 700,
      color: "#ffffff",
      punch: !0,
      punchAccent: "#FFED00",
      punchColor: "#FFFFFF",
      punchSeed: 0,
      punchExit: !1,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 5,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      solo: !0,
      notifDefaultTransition: null,
      disableTransitions: !0,
      tags: []
    }), g({
      id: "slam",
      name: "Slam",
      description: "Up to three words stacked one per line in heavy condensed caps \u2014 each one slams in from 2.5x with a blur as it is spoken",
      fontFamily: "Anton",
      fontSize: 88,
      fontWeight: 400,
      color: "#ffffff",
      slam: !0,
      slamColor: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      solo: !0,
      oneWordEligible: !0,
      tags: []
    }), g({
      id: "cook",
      name: "Cook",
      description: "Knockout captions \u2014 the whole frame goes black and the words are punched out, so the video shows only inside the letters",
      fontFamily: "Archivo Black",
      fontSize: 150,
      fontWeight: 900,
      color: "#000000",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 1,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      cook: !0,
      cookLayout: "word",
      solo: !0,
      oneWordEligible: !0,
      disableTransitions: !0,
      tags: ["Knockout", "Bold"]
    }), g({
      id: "scatter",
      name: "Scatter",
      description: "Kinetic scattered captions in heavy caps \u2014 one or two small lines over a huge hero line, each flying in from off-centre as it is spoken; the layout changes chunk to chunk",
      fontFamily: "Anton",
      fontSize: 130,
      fontWeight: 400,
      color: "#fde047",
      scatterSecondaryColor: "#ffffff",
      scatterHugeColor: "#fef08a",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 9,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      scatter: !0,
      colorTemplates: [{
        label: "Yellow",
        color: "#fde047",
        scatterHugeColor: "#fef08a"
      }, {
        label: "White",
        color: "#ffffff",
        scatterHugeColor: "#f1f5f9"
      }, {
        label: "Lime",
        color: "#bef264",
        scatterHugeColor: "#d9f99d"
      }, {
        label: "Aqua",
        color: "#67e8f9",
        scatterHugeColor: "#a5f3fc"
      }, {
        label: "Pink",
        color: "#f9a8d4",
        scatterHugeColor: "#fbcfe8"
      }, {
        label: "Orange",
        color: "#fdba74",
        scatterHugeColor: "#fed7aa"
      }, {
        label: "Violet",
        color: "#c4b5fd",
        scatterHugeColor: "#ddd6fe"
      }, {
        label: "Red",
        color: "#fca5a5",
        scatterHugeColor: "#fecaca"
      }],
      disableTransitions: !1,
      tags: ["Dynamic", "Scatter"]
    }), g({
      id: "creator",
      name: "Creator",
      description: "Two-line content-creator caption \u2014 solid white line 1 over a bigger colour-white-colour gradient line 2",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat", "Montserrat"],
      fontSize: 36,
      fontWeight: 900,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      creator: !0,
      creatorColor: "#2baeff",
      creatorLine1Color: "#ffffff",
      solo: !0,
      notifDefaultTransition: "slide-down-fade",
      tags: ["Two-line", "Creator", "New"]
    }), g({
      id: "creator-2",
      name: "Creator 2",
      description: "Two-line caption \u2014 big colour title (gradient + diagonal shine + glow, editable colour) over a small white subtitle",
      fontFamily: "Kanit",
      fontSize: 46,
      fontWeight: 700,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      creator2: !0,
      creator2Color: "#1cd0ff",
      creator2SubColor: "#ffffff",
      solo: !0,
      tags: ["Two-line", "Creator"]
    }), g({
      id: "estate-1",
      name: "Estate",
      description: "Classic single-line captions with the word BLENDED into the video \u2014 light over dark areas, dark over bright",
      fontFamily: "Montserrat",
      fontSize: 75,
      fontWeight: 900,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 1,
      linesPerBlock: 1,
      oneWordEligible: !0,
      oneLineOnly: !0,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateLightColor: "#ebebeb",
      estateDarkColor: "#3a88fe",
      estateSubColor: "#FFFFFF",
      disableTransitions: !0,
      tags: ["Single-line", "Blend"]
    }), g({
      id: "estate",
      name: "Estate 2",
      description: "Big MAIN word blended INTO the video (light over dark areas, dark over bright) + a second line of up to 3 words that slide in one by one",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat", "Passion One"],
      fontSize: 75,
      fontWeight: 900,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateLightColor: "#E00EFB",
      estateDarkColor: "#4B0452",
      estateSubColor: "#FFFFFF",
      disableTransitions: !0,
      tags: ["Blend", "Real-estate"]
    }), g({
      id: "estate-2",
      name: "Estate 3",
      description: "Estate's blended main word, with the following words sliding ACROSS its face instead of on a second line",
      fontFamily: "Montserrat",
      lineFonts: ["Montserrat", "Passion One"],
      fontSize: 75,
      fontWeight: 900,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateOverlay: !0,
      estateLightColor: "#ffd877",
      estateDarkColor: "#a64f00",
      estateSubColor: "#FFFFFF",
      disableTransitions: !0,
      tags: ["Blend", "Real-estate"]
    }), g({
      id: "estate-3",
      name: "Estate 4",
      description: "Three lines \u2014 a white headline, a bold+thin second line, and ONE big main word blended INTO the video beneath them",
      fontFamily: "Montserrat",
      lineFonts: ["Inter", "Inter", "Montserrat"],
      fontSize: 68,
      fontWeight: 700,
      color: a.VS,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 4,
      maxWordsPerChunk: 7,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateTri: !0,
      estateLightColor: a.eR,
      estateDarkColor: a.e7,
      estateSubColor: a.VS,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Three-line", "Blend", "Real-estate"]
    }), g({
      id: "estate-flash",
      name: "Estate Flash",
      description: "Huge blended yellow word with small words tucked in, then an outline word \u2014 words slide in from the left, heroes flicker, numbers flash with a glow",
      fontFamily: "Montserrat",
      lineFonts: ["Poppins", "Poppins", "Montserrat"],
      fontSize: 68,
      fontWeight: 400,
      color: a.VS,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 12,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateTri: !0,
      estateFlash: !0,
      estateLightColor: a.$H,
      estateDarkColor: a.Nf,
      estateSubColor: a.VS,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Three-line", "Blend", "Real-estate", "Flicker", "New"]
    }), g({
      id: "story",
      name: "Story",
      description: "Two-line editorial caption \u2014 line 1 ends on an italic accent word, line 2 steps in beneath it",
      fontFamily: "Playfair Display",
      lineFonts: ["Playfair Display", "Playfair Display"],
      fontSize: 42,
      fontWeight: 400,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      story: !0,
      storyColor: "#FFFFFF",
      storyAccentColor: "#E50012",
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Two-line", "Story"]
    }), g({
      id: "cyber",
      hidden: !0,
      name: "Cyber",
      description: "Two-line neon caption \u2014 gradient+glow title over a solid+glow subtitle; both lines editable colour, font and transition",
      fontFamily: "Bebas Neue",
      fontSize: 46,
      fontWeight: 700,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      cyber: !0,
      cyberL1Color: "#00a3e0",
      cyberL2Color: "#ffffff",
      cyberL1Font: "Bebas Neue",
      cyberL2Font: "Montserrat",
      solo: !0,
      notifDefaultTransition: "blur-reveal",
      tags: ["Two-line", "Neon"]
    }), g({
      id: "creator-3",
      name: "Creator 3",
      description: "Two-word caption \u2014 big glowing green gradient main word with a cursive white subtitle word below",
      fontFamily: "Playfair Display",
      lineFonts: ["Playfair Display", "Allura"],
      fontSize: 92,
      fontWeight: 900,
      color: "#76ff03",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 2,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      creator3: !0,
      creator3Color: "#76ff03",
      creator3SubColor: "#d0d0d0",
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Two-word", "Creator"]
    }), g({
      id: "creator-4",
      name: "Creator 4",
      description: "Two-line caption \u2014 a warm yellow-to-orange gradient headline with a glowing white script line tucked beneath it",
      fontFamily: o.jh,
      lineFonts: [o.jh, o.i9],
      fontSize: 33,
      fontWeight: o.WI,
      color: o.JZ,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 6,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      creator4: !0,
      creator4Color: o.JZ,
      creator4SubColor: o.yH,
      solo: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Two-line", "Creator", "Gradient"]
    }), g({
      id: "crazy",
      name: "Crazy",
      fontFamily: "Montserrat",
      fontSize: 46,
      fontWeight: 900,
      color: "#FF8F00",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "capitalize",
      crazy: !0,
      crazyColor: "#FF8F00",
      crazySubColor: "#FFFFFF",
      solo: !0,
      notifDefaultTransition: null,
      colorTemplates: [{
        label: "Orange",
        crazyColor: "#FF8F00"
      }, {
        label: "Blue",
        crazyColor: "#04aefc",
        crazyShineColor: "#3ce2ff"
      }, {
        label: "Cyan",
        crazyColor: "#1cd0ff"
      }, {
        label: "Green",
        crazyColor: "#33d17a"
      }, {
        label: "Pink",
        crazyColor: "#ff4d9d"
      }, {
        label: "Purple",
        crazyColor: "#a970ff"
      }, {
        label: "Red",
        crazyColor: "#ff3b3b"
      }, {
        label: "Gold",
        crazyColor: "#ffcf33"
      }],
      tags: ["Three-word", "Crazy"]
    }), g({
      id: "crazy-2",
      name: "Crazy 2",
      description: "Three lines of one word each \u2014 white top and bottom around a glowing accent middle line",
      fontFamily: "Montserrat",
      fontSize: 48,
      fontWeight: 800,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 6,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      crazy2: !0,
      crazy2Color: "#04aefc",
      crazy2SubColor: "#FFFFFF",
      crazy2WordByWord: !1,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: null,
      colorTemplates: [{
        label: "Vibrant Blue",
        crazy2Color: "#04aefc"
      }, {
        label: "Amber Orange",
        crazy2Color: "#FF8F00"
      }, {
        label: "Emerald Green",
        crazy2Color: "#10B981"
      }, {
        label: "Hot Pink",
        crazy2Color: "#EC4899"
      }, {
        label: "Purple",
        crazy2Color: "#8B5CF6"
      }, {
        label: "Red",
        crazy2Color: "#ff3b3b"
      }, {
        label: "Gold",
        crazy2Color: "#ffcf33"
      }],
      tags: ["Three-line", "Crazy"]
    }), g({
      id: "spark",
      name: "Spark",
      fontFamily: "Playfair Display",
      lineFonts: ["Inter", "Playfair Display", "Inter"],
      fontSize: 44,
      fontWeight: 900,
      color: "#9EFF12",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 6,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "lowercase",
      spark: !0,
      sparkColor: "#9EFF12",
      sparkSubColor: "#FFFFFF",
      solo: !0,
      notifDefaultTransition: null,
      colorTemplates: [{
        label: "Electric Lime",
        sparkColor: "#9EFF12"
      }, {
        label: "Neon Emerald",
        sparkColor: "#10B981"
      }, {
        label: "Bright Mint",
        sparkColor: "#22C55E"
      }, {
        label: "Cyan",
        sparkColor: "#22D3EE"
      }, {
        label: "Gold",
        sparkColor: "#FFD233"
      }, {
        label: "Pink",
        sparkColor: "#FF4D9D"
      }, {
        label: "Orange",
        sparkColor: "#FF8F1F"
      }],
      tags: ["Three-line", "Shine"]
    }), g({
      id: "gamer",
      name: "Gamer",
      fontFamily: "Fredoka",
      fontSize: 62,
      fontWeight: 800,
      color: "#28c4ff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "bottom",
      textCase: "none",
      gamer: !0,
      gamerColor: "blue",
      gamerMode: "line",
      gamerDynamicColor: !1,
      disableTransitions: !0,
      tags: ["Gamer", "Word-by-word"]
    }), g({
      id: "cursive-highlight",
      name: "Cursive",
      description: "Minimal lowercase captions with one word in a cursive script",
      fontFamily: "Montserrat",
      fontSize: 30,
      fontWeight: 600,
      color: "#FFFFFF",
      textCase: "lowercase",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "bottom",
      cursive: !0,
      cursiveFont: "Satisfy",
      cursiveColor: "#00C7FC",
      notifDefaultTransition: "slide-up",
      colorTemplates: [{
        label: "Blue",
        cursiveColor: "#00C7FC"
      }, {
        label: "Pink",
        cursiveColor: "#F472B6"
      }, {
        label: "Gold",
        cursiveColor: "#F6C453"
      }, {
        label: "Mint",
        cursiveColor: "#7DE2C3"
      }, {
        label: "Sky",
        cursiveColor: "#8AB6FF"
      }, {
        label: "White",
        cursiveColor: "#FFFFFF"
      }],
      tags: ["Cursive", "Minimal"]
    }), g({
      id: "popular",
      name: "Popular",
      description: "White words light up in a cycling accent colour as each is spoken",
      fontFamily: "Luckiest Guy",
      fontSize: 38,
      fontWeight: 700,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      fontBorderWidth: 2,
      fontBorderColor: "#000000",
      popular: !0,
      popularColors: {
        palette: ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
        solidColor: null,
        scale: 1.18
      },
      disableTransitions: !0,
      tags: ["Single-line", "Popular"]
    }), g({
      id: "word-highlight",
      name: "Highlight",
      description: "Clean white line \u2014 each word pops in a bold accent colour (and scales up) as it is spoken",
      fontFamily: "Inter",
      fontSize: 40,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      fontBorderWidth: 0,
      popular: !0,
      popularColors: {
        palette: ["#FFD700"],
        solidColor: "#FFD700",
        scale: 1.1
      },
      disableTransitions: !0,
      oneWordEligible: !0,
      tags: ["Single-line", "Highlight"]
    }), g({
      id: "perfect",
      name: "Perfect",
      description: "2-line dynamic layout \u2014 longest word renders bigger, second line dodges its collisions",
      fontFamily: "Montserrat",
      fontSize: 40,
      fontWeight: 900,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 3,
      fontBorderWidth: 0,
      textCase: "lowercase",
      perfect: !0,
      perfectColors: {
        hero: "#FFFFFF",
        context: "#FFFFFF",
        scale: 1
      },
      disableTransitions: !0,
      tags: ["Two-line", "Perfect"]
    }), g({
      id: "editor",
      name: "Editor",
      description: "Two-line caption \u2014 a small white line over a big aqua-gloss gradient headline with a cyan glow",
      fontFamily: "Inter",
      fontSize: 66,
      fontWeight: 900,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "capitalize",
      lineFonts: ["Poppins", "Inter"],
      editor: !0,
      editorColor: "aqua",
      solo: !0,
      tags: ["Two-line", "Gradient", "Glow"]
    }), g({
      id: "focus",
      name: "Focus",
      description: "Bold uppercase line \u2014 currently-spoken word sits inside a coloured box",
      fontFamily: "Inter",
      fontSize: 38,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      fontBorderWidth: 0,
      textCase: "uppercase",
      focus: !0,
      focusColors: {
        bg: "#FFE600",
        text: "#000000",
        base: "#FFFFFF"
      },
      colorTemplates: [{
        label: "Yellow",
        focusColors: {
          bg: "#FFE600",
          text: "#000000",
          base: "#FFFFFF"
        }
      }, {
        label: "Purple",
        focusColors: {
          bg: "#7C3AED",
          text: "#FFFFFF",
          base: "#FFFFFF"
        }
      }, {
        label: "Green",
        focusColors: {
          bg: "#22C55E",
          text: "#000000",
          base: "#FFFFFF"
        }
      }, {
        label: "Blue",
        focusColors: {
          bg: "#3B82F6",
          text: "#FFFFFF",
          base: "#FFFFFF"
        }
      }, {
        label: "Red",
        focusColors: {
          bg: "#EF4444",
          text: "#FFFFFF",
          base: "#FFFFFF"
        }
      }, {
        label: "Orange",
        focusColors: {
          bg: "#FB923C",
          text: "#000000",
          base: "#FFFFFF"
        }
      }, {
        label: "Pink",
        focusColors: {
          bg: "#EC4899",
          text: "#FFFFFF",
          base: "#FFFFFF"
        }
      }, {
        label: "Cyan",
        focusColors: {
          bg: "#06B6D4",
          text: "#000000",
          base: "#FFFFFF"
        }
      }, {
        label: "White",
        focusColors: {
          bg: "#FFFFFF",
          text: "#000000",
          base: "#FFFFFF"
        }
      }],
      disableTransitions: !0,
      oneWordEligible: !0,
      tags: ["Single-line", "Focus"]
    }), g({
      id: "open",
      name: "Open",
      description: "Bold uppercase outline \u2014 words are transparent with a stroke, filling in as spoken",
      fontFamily: "Anton",
      fontSize: 44,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      fontBorderWidth: 0,
      textCase: "uppercase",
      open: !0,
      openColor: "#FFFFFF",
      oneWordEligible: !0,
      tags: ["Single-line", "Outline"]
    }), g({
      id: "hind",
      name: "Hind",
      description: "Two-line glow \u2014 one word per block pops in a big italic accent serif",
      fontFamily: "Poppins",
      fontSize: 34,
      fontWeight: 500,
      color: "#FFFFFF",
      glowEffect: !0,
      glowColor: "#FFFFFF",
      singleLine: !1,
      fixedChunking: !1,
      linesPerBlock: 2,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 5,
      fontBorderWidth: 0,
      hind: !0,
      hindColors: {
        accents: ["#46d9ff", "#ff9b3d", "#63ff6b"],
        highlightFont: "Playfair Display"
      },
      hindColor: null,
      disableTransitions: !0,
      tags: ["Two-line", "Glow"]
    }), g({
      id: "karaoke-classic",
      name: "Karaoke",
      description: "Single line with a pill background \u2014 words fade in as they are spoken",
      fontFamily: "Montserrat",
      fontSize: 36,
      fontWeight: 800,
      color: "#000000",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      fontBorderWidth: 0,
      karaoke: !0,
      karaokeColors: {
        active: "#000000",
        bg: "rgba(235,235,235,0.85)"
      },
      colorTemplates: [{
        label: "Light",
        karaokeColors: {
          active: "#000000",
          bg: "rgba(235,235,235,0.85)"
        }
      }, {
        label: "Dark",
        karaokeColors: {
          active: "#ffffff",
          bg: "rgba(40,40,40,0.85)"
        }
      }, {
        label: "Yellow",
        karaokeColors: {
          active: "#000000",
          bg: "rgba(255,204,0,0.9)"
        }
      }, {
        label: "Blue",
        karaokeColors: {
          active: "#ffffff",
          bg: "rgba(0,102,204,0.85)"
        }
      }, {
        label: "Mint",
        karaokeColors: {
          active: "#06281c",
          bg: "rgba(167,243,208,0.92)"
        }
      }, {
        label: "Pink",
        karaokeColors: {
          active: "#5c0735",
          bg: "rgba(251,207,232,0.92)"
        }
      }, {
        label: "Purple",
        karaokeColors: {
          active: "#ffffff",
          bg: "rgba(124,58,237,0.9)"
        }
      }, {
        label: "Red",
        karaokeColors: {
          active: "#ffffff",
          bg: "rgba(220,38,38,0.9)"
        }
      }],
      disableTransitions: !0,
      oneWordEligible: !0,
      tags: ["Single-line", "Karaoke"]
    }), g({
      id: "boxed",
      name: "Boxed",
      description: "Small lead-in word(s) above a large italic word, framed by a neon box whose borders extend across the video",
      fontFamily: "Inter",
      fontSize: 80,
      fontWeight: 300,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 4,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      textCase: "lowercase",
      boxed: !0,
      boxedSplit: !0,
      lineFonts: ["Inter", "Playfair Display"],
      boxedColors: {
        lineColor: "#c4ff4d",
        boxBg: "rgba(0,0,0,0.65)",
        line1Text: "#f0f0f0",
        line2Top: "#ffffff",
        line2Bottom: "#c4ff4d"
      },
      colorTemplates: [{
        label: "Neon Green",
        boxedColors: {
          lineColor: "#c4ff4d",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#c4ff4d"
        }
      }, {
        label: "Neon Pink",
        boxedColors: {
          lineColor: "#ff4dff",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#ff4dff"
        }
      }, {
        label: "Neon Blue",
        boxedColors: {
          lineColor: "#4dffff",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#4dffff"
        }
      }, {
        label: "Neon White",
        boxedColors: {
          lineColor: "#ffffff",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#ffffff"
        }
      }, {
        label: "Orange",
        boxedColors: {
          lineColor: "#ff9a3c",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#ff9a3c"
        }
      }, {
        label: "Coral",
        boxedColors: {
          lineColor: "#ff6b6b",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#ff6b6b"
        }
      }, {
        label: "Violet",
        boxedColors: {
          lineColor: "#a78bfa",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#a78bfa"
        }
      }, {
        label: "Gold",
        boxedColors: {
          lineColor: "#ffd700",
          boxBg: "rgba(0,0,0,0.65)",
          line1Text: "#f0f0f0",
          line2Top: "#ffffff",
          line2Bottom: "#ffd700"
        }
      }],
      disableTransitions: !0,
      tags: ["Two-line", "Boxed"]
    }), g({
      id: "notification",
      name: "Notification",
      description: "iOS-style notification banner \u2014 pick any social/app icon (Instagram, WhatsApp, Snapchat, Phone, Email, LinkedIn, Facebook, Messages)",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize: 16,
      fontWeight: 400,
      color: "#111111",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 5,
      fontBorderWidth: 0,
      notificationBanner: !0,
      notifAppType: "instagram",
      notifDefaultTransition: "notif-slide-down",
      tags: ["Notification", "Social"]
    }), g({
      id: "mint-punch",
      name: "Mint Punch",
      description: "Neon mint uppercase text with a fast punch-in pop animation",
      fontFamily: "Archivo Black",
      fontSize: 52,
      fontWeight: 400,
      color: "#8afbaf",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      fontBorderWidth: 0,
      animation: "scale",
      customCSS: {
        textTransform: "uppercase",
        letterSpacing: "-3px",
        textShadow: "4px 4px 15px rgba(0, 0, 0, 0.6)"
      },
      oneWordEligible: !0,
      tags: ["Single-line", "Bold"]
    }), g({
      id: "dynamic-sliding-highlight",
      name: "Sliding Highlight",
      description: "Gold highlight sliding over white text",
      fontFamily: "Montserrat",
      fontSize: 40,
      fontWeight: 800,
      color: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      fontBorderWidth: 0,
      slidingHighlight: !0,
      slidingHighlightColor: "#f5c451",
      slidingHighlightBg: "rgba(247, 213, 137, 0.35)",
      slidingHighlightText: "#ffffff",
      disableTransitions: !0,
      customCSS: {
        letterSpacing: "-1px"
      },
      colorTemplates: [{
        label: "Green",
        slidingHighlightColors: {
          text: "#2f8f68",
          color: "#63c69f",
          bg: "rgba(144, 219, 187, 0.35)"
        }
      }, {
        label: "Blue",
        slidingHighlightColors: {
          text: "#2167a8",
          color: "#4fa3e3",
          bg: "rgba(125, 181, 235, 0.35)"
        }
      }, {
        label: "Pink",
        slidingHighlightColors: {
          text: "#b92d5d",
          color: "#e879a5",
          bg: "rgba(244, 164, 192, 0.35)"
        }
      }, {
        label: "Purple",
        slidingHighlightColors: {
          text: "#6d44d4",
          color: "#a78bfa",
          bg: "rgba(186, 168, 246, 0.35)"
        }
      }, {
        label: "Gold",
        slidingHighlightColors: {
          text: "#b8860b",
          color: "#f5c451",
          bg: "rgba(247, 213, 137, 0.35)"
        }
      }, {
        label: "Coral",
        slidingHighlightColors: {
          text: "#d23f2d",
          color: "#ff7a6b",
          bg: "rgba(255, 168, 158, 0.35)"
        }
      }, {
        label: "Cyan",
        slidingHighlightColors: {
          text: "#1899ab",
          color: "#4dd0e1",
          bg: "rgba(128, 220, 232, 0.35)"
        }
      }, {
        label: "White",
        slidingHighlightColors: {
          text: "#6b7280",
          color: "#e5e7eb",
          bg: "rgba(229, 231, 235, 0.30)"
        }
      }],
      tags: ["Single-line", "Highlight"]
    }), g({
      id: "popup-chat-bubble",
      name: "Pop-up Chat",
      description: "Mint green speech bubble with pop animation",
      fontFamily: "Nunito",
      fontSize: 36,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      fontBorderWidth: 0,
      popupChat: !0,
      popupChatColor: "#5EE5AC",
      popupChatDirection: "right",
      disableTransitions: !0,
      customCSS: {
        letterSpacing: "-0.5px"
      },
      tags: ["Single-line", "Chat"]
    }), g({
      id: "popup-chat-bubble-left",
      name: "Pop-up Chat Left",
      description: "Mint green speech bubble popping from the left",
      fontFamily: "Nunito",
      fontSize: 36,
      fontWeight: 800,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      fontBorderWidth: 0,
      popupChat: !0,
      popupChatColor: "#5EE5AC",
      popupChatDirection: "left",
      disableTransitions: !0,
      customCSS: {
        letterSpacing: "-0.5px"
      },
      tags: ["Single-line", "Chat"]
    }), g({
      id: "glowly-1",
      name: "Glowly",
      description: "Soft ethereal glow \u2014 layered text-shadow bloom, single line",
      fontFamily: "Montserrat",
      fontSize: 48,
      fontWeight: 900,
      color: "#00E5FF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      fontBorderWidth: 0,
      glowEffect: !1,
      glowColor: "#00E5FF",
      customCSS: {
        backgroundColor: "transparent",
        boxShadow: "none",
        textShadow: "0 0 2px rgba(0,229,255,0.6), 0 0 5px rgba(0,229,255,0.4), 0 0 8px rgba(0,229,255,0.1)"
      },
      colorTemplates: [{
        label: "Cyan",
        color: "#00E5FF",
        rgbGlow: "0,229,255"
      }, {
        label: "Green",
        color: "#00FF66",
        rgbGlow: "0,255,102"
      }, {
        label: "Purple",
        color: "#D500FF",
        rgbGlow: "213,0,255"
      }, {
        label: "Gold",
        color: "#FFD700",
        rgbGlow: "255,215,0"
      }, {
        label: "Blue",
        color: "#2979FF",
        rgbGlow: "41,121,255"
      }, {
        label: "Pink",
        color: "#F50057",
        rgbGlow: "245,0,87"
      }, {
        label: "Orange",
        color: "#FF9100",
        rgbGlow: "255,145,0"
      }],
      oneWordEligible: !0,
      tags: ["Single-line", "Glow"]
    }), g({
      id: "shine-1",
      name: "Shine",
      description: "Slanted dual-shine gradient text with a color-matched glow \u2014 single line",
      fontFamily: "Montserrat",
      fontSize: 48,
      fontWeight: 700,
      color: "#0869b3",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      fontBorderWidth: 0,
      shineColors: {
        base: "#0869b3",
        shine: "#cceaff",
        glow: "rgba(8,105,179,0.1)"
      },
      colorTemplates: [{
        label: "Blue",
        shineColors: {
          base: "#0869b3",
          shine: "#cceaff",
          glow: "rgba(8,105,179,0.5)"
        }
      }, {
        label: "Green",
        shineColors: {
          base: "#099c30",
          shine: "#c4ffda",
          glow: "rgba(9,156,48,0.5)"
        }
      }, {
        label: "Pink",
        shineColors: {
          base: "#a6086a",
          shine: "#ffccf0",
          glow: "rgba(166,8,106,0.5)"
        }
      }, {
        label: "Purple",
        shineColors: {
          base: "#6006a3",
          shine: "#ebd1ff",
          glow: "rgba(96,6,163,0.5)"
        }
      }, {
        label: "Gold",
        shineColors: {
          base: "#ad7100",
          shine: "#ffe8ba",
          glow: "rgba(173,113,0,0.5)"
        }
      }, {
        label: "Red",
        shineColors: {
          base: "#a30808",
          shine: "#ffcccc",
          glow: "rgba(163,8,8,0.5)"
        }
      }],
      oneWordEligible: !0,
      tags: ["Single-line", "Shine"]
    }), g({
      id: "fusion-1",
      name: "Fusion",
      description: "Bold dual-tone gradient text with a bright center peak \u2014 single line",
      fontFamily: "Outfit",
      fontSize: 50,
      fontWeight: 700,
      color: "#fdf955",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      fontBorderWidth: 0,
      fusionColors: {
        peak: "#fdf955",
        mid: "#9cd843",
        dark: "#387320"
      },
      colorTemplates: [{
        label: "Green",
        fusionColors: {
          peak: "#fdf955",
          mid: "#9cd843",
          dark: "#387320"
        }
      }, {
        label: "Red",
        fusionColors: {
          peak: "#ffe259",
          mid: "#ed5151",
          dark: "#850b0b"
        }
      }, {
        label: "Blue",
        fusionColors: {
          peak: "#d5fbff",
          mid: "#3b9df0",
          dark: "#0f2b84"
        }
      }, {
        label: "Purple",
        fusionColors: {
          peak: "#ffddfe",
          mid: "#9d4cf0",
          dark: "#380a82"
        }
      }, {
        label: "Gold",
        fusionColors: {
          peak: "#fff3ba",
          mid: "#f08922",
          dark: "#7a2202"
        }
      }],
      oneWordEligible: !0,
      tags: ["Single-line", "Fusion"]
    }), g({
      id: "triple",
      name: "Triple",
      description: "Three-line: small white top, highlighted middle block, small white bottom",
      fontFamily: "Outfit",
      fontSize: 56,
      fontWeight: 900,
      color: "#000000",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      textCase: "uppercase",
      tripleColors: {
        bg: "#b7ff29",
        text: "#000000"
      },
      colorTemplates: [{
        label: "Green",
        tripleColors: {
          bg: "#b7ff29",
          text: "#000000"
        }
      }, {
        label: "Yellow",
        tripleColors: {
          bg: "#ffd000",
          text: "#000000"
        }
      }, {
        label: "Cyan",
        tripleColors: {
          bg: "#00f0ff",
          text: "#000000"
        }
      }, {
        label: "Magenta",
        tripleColors: {
          bg: "#ff0055",
          text: "#ffffff"
        }
      }, {
        label: "White",
        tripleColors: {
          bg: "#ffffff",
          text: "#000000"
        }
      }, {
        label: "Red",
        tripleColors: {
          bg: "#ff2a2a",
          text: "#ffffff"
        }
      }, {
        label: "Blue",
        tripleColors: {
          bg: "#2a75ff",
          text: "#ffffff"
        }
      }, {
        label: "Orange",
        tripleColors: {
          bg: "#ff8c00",
          text: "#000000"
        }
      }, {
        label: "Purple",
        tripleColors: {
          bg: "#a22aff",
          text: "#ffffff"
        }
      }],
      tags: ["Three-line", "Triple"]
    }), g({
      id: "smooth",
      name: "Smooth",
      description: "Three-line kinetic: small prefix slides in, big glowing main word pops up, small suffix slides in",
      fontFamily: "Poppins",
      fontSize: 54,
      fontWeight: 900,
      color: "#ef4444",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      textCase: "capitalize",
      smooth: !0,
      smoothColors: {
        main: "#ef4444",
        glow: "#ef4444"
      },
      lineFonts: ["Outfit", "Poppins", "Outfit"],
      colorTemplates: [{
        label: "Red",
        color: "#ef4444",
        smoothColors: {
          main: "#ef4444",
          glow: "#ef4444"
        }
      }, {
        label: "Cyan",
        color: "#22d3ee",
        smoothColors: {
          main: "#22d3ee",
          glow: "#22d3ee"
        }
      }, {
        label: "Green",
        color: "#4ade80",
        smoothColors: {
          main: "#4ade80",
          glow: "#4ade80"
        }
      }, {
        label: "Yellow",
        color: "#facc15",
        smoothColors: {
          main: "#facc15",
          glow: "#facc15"
        }
      }, {
        label: "Orange",
        color: "#fb923c",
        smoothColors: {
          main: "#fb923c",
          glow: "#fb923c"
        }
      }, {
        label: "Pink",
        color: "#f472b6",
        smoothColors: {
          main: "#f472b6",
          glow: "#f472b6"
        }
      }, {
        label: "Purple",
        color: "#a78bfa",
        smoothColors: {
          main: "#a78bfa",
          glow: "#a78bfa"
        }
      }, {
        label: "White",
        color: "#ffffff",
        smoothColors: {
          main: "#ffffff",
          glow: "#ffffff"
        }
      }],
      disableTransitions: !0,
      tags: ["Three-line", "Kinetic"]
    }), g({
      id: "smooth-fusion",
      name: "Smooth Fusion",
      description: "Smooth 3-line layout \u2014 big middle word in a Fusion gradient; every word types in (transition changeable, default Typewriter)",
      fontFamily: "Outfit",
      fontSize: 54,
      fontWeight: 900,
      color: "#fdf955",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      textCase: "capitalize",
      smoothFusion: !0,
      fusionColors: {
        peak: "#fdf955",
        mid: "#9cd843",
        dark: "#387320"
      },
      colorTemplates: [{
        label: "Green",
        fusionColors: {
          peak: "#fdf955",
          mid: "#9cd843",
          dark: "#387320"
        }
      }, {
        label: "Red",
        fusionColors: {
          peak: "#ffe259",
          mid: "#ed5151",
          dark: "#850b0b"
        }
      }, {
        label: "Blue",
        fusionColors: {
          peak: "#d5fbff",
          mid: "#3b9df0",
          dark: "#0f2b84"
        }
      }, {
        label: "Purple",
        fusionColors: {
          peak: "#ffddfe",
          mid: "#9d4cf0",
          dark: "#380a82"
        }
      }, {
        label: "Gold",
        fusionColors: {
          peak: "#fff3ba",
          mid: "#f08922",
          dark: "#7a2202"
        }
      }],
      notifDefaultTransition: "typewriter",
      tags: ["Three-line", "Fusion"]
    }), g({
      id: "girly-sparkle",
      name: "Girly",
      description: 'Soft two-line girly caption \u2014 small serif lead-in over a big flowing script word, every "i" dotted with a sparkle',
      fontFamily: "DM Serif Display",
      fontSize: 84,
      fontWeight: 400,
      color: "#f9dced",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      textCase: "none",
      girly: !0,
      lineFonts: ["DM Serif Display", "Great Vibes"],
      colorTemplates: [{
        label: "Blush Pink",
        color: "#f9dced"
      }, {
        label: "Hot Pink",
        color: "#ff5fa2"
      }, {
        label: "Pale Yellow",
        color: "#fdf2b8"
      }, {
        label: "Sea Green",
        color: "#a7e8c9"
      }, {
        label: "Lavender",
        color: "#d7c4f5"
      }, {
        label: "Peach",
        color: "#ffd1ba"
      }, {
        label: "Sky Blue",
        color: "#bfe3ff"
      }, {
        label: "Lilac",
        color: "#e6b9f0"
      }, {
        label: "Cream",
        color: "#fff4e6"
      }, {
        label: "Coral",
        color: "#ff9a8b"
      }],
      disableTransitions: !0,
      tags: ["Two-line", "Girly"]
    }), g({
      id: "girly-serif",
      name: "Girly Serif",
      description: "Cream fat serif, one word at a time (small words ride along) \u2014 the aesthetic girly caption",
      fontFamily: "Abril Fatface",
      fontSize: 86,
      fontWeight: 400,
      color: "#FBF3DC",
      singleLine: !0,
      fixedChunking: !0,
      flowChunks: !0,
      girlyKit: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      textCase: "capitalize",
      customCSS: {
        lineHeight: 1.05,
        letterSpacing: "0.005em"
      },
      colorTemplates: [{
        label: "Cream",
        color: "#FBF3DC"
      }, {
        label: "Butter",
        color: "#FFE9A8"
      }, {
        label: "White",
        color: "#FFFFFF"
      }, {
        label: "Blush",
        color: "#FFD6E7"
      }, {
        label: "Hot Pink",
        color: "#FF5FA2"
      }, {
        label: "Lilac",
        color: "#E6D2FF"
      }],
      notifDefaultTransition: "pop-in",
      tags: ["Girly", "New"]
    }), g({
      id: "girly-pop",
      name: "Girly Pop",
      description: "Bubbly pink word with a white edge \u2014 one big cute word at a time",
      fontFamily: "Sniglet",
      fontSize: 88,
      fontWeight: 800,
      color: "#F7A8D4",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 1,
      linesPerBlock: 1,
      fontBorderWidth: 12,
      fontBorderColor: "#FFFFFF",
      girlyKit: !0,
      textCase: "lowercase",
      customCSS: {
        lineHeight: 1.05
      },
      colorTemplates: [{
        label: "Baby Pink",
        color: "#F7A8D4"
      }, {
        label: "Hot Pink",
        color: "#FF5FA2"
      }, {
        label: "Butter",
        color: "#FFD23F"
      }, {
        label: "Lilac",
        color: "#C9A7F5"
      }, {
        label: "Mint",
        color: "#9FE3C4"
      }, {
        label: "Sky",
        color: "#9CCBFF"
      }],
      notifDefaultTransition: "pop-in",
      tags: ["Girly", "New"]
    }), g({
      id: "girly-combo",
      name: "Girly Combo",
      description: "Cream serif lead-in over a bigger bubbly pink word",
      fontFamily: "Abril Fatface",
      lineFonts: ["Abril Fatface", "Sniglet"],
      lineScales: [1, 1.5],
      fontSize: 72,
      fontWeight: 400,
      color: "#FBF3DC",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 2,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      textCase: "capitalize",
      line2Style: {
        color: "#F7A8D4",
        fontFamily: "Sniglet",
        textCase: "lowercase",
        strokeColor: "#FFFFFF",
        strokeWidth: "0.11em",
        padX: "0.14em"
      },
      girlyKit: !0,
      customCSS: {
        lineHeight: 1
      },
      notifDefaultTransition: "pop-in",
      tags: ["Two-line", "Girly", "New"]
    }), g({
      id: "editor-duo",
      name: "Editor Duo",
      description: "Small geometric lowercase lead-in over a short line of tall, squeezed white caps",
      fontFamily: "Outfit",
      lineFonts: ["Outfit", "League Gothic"],
      lineScales: [1, 3.3],
      fontSize: 28,
      fontWeight: 500,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 6,
      linesPerBlock: 2,
      leadLine: !0,
      fontBorderWidth: 0,
      textCase: "lowercase",
      line2Style: {
        color: "#FFFFFF",
        fontFamily: "League Gothic",
        fontWeight: 400,
        textCase: "uppercase",
        letterSpacing: "0.005em",
        squeezeX: .78
      },
      customCSS: {
        lineHeight: .95,
        letterSpacing: "0.01em"
      },
      notifDefaultTransition: "pop-in",
      tags: ["Two-line", "New"]
    }), g({
      id: "bubble-pop",
      name: "Bubble",
      description: "Thick rounded bubble font with a dark outline + hard drop-shadow \u2014 soft pastel two-line caption",
      fontFamily: "Fredoka One",
      fontSize: 46,
      fontWeight: 400,
      color: "#ffdaec",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 2,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      textCase: "capitalize",
      bubble: !0,
      outlineColor: C,
      oneWordEligible: !0,
      customCSS: {
        letterSpacing: "0.02em"
      },
      colorTemplates: [{
        label: "Baby Pink",
        color: "#ffdaec"
      }, {
        label: "Mint",
        color: "#c9f2e0"
      }, {
        label: "Butter",
        color: "#fdf3c0"
      }, {
        label: "Lavender",
        color: "#e3d4fa"
      }, {
        label: "Peach",
        color: "#ffd9c2"
      }, {
        label: "Sky",
        color: "#cfe8ff"
      }, {
        label: "Sage",
        color: "#d6ecc9"
      }, {
        label: "Lilac",
        color: "#f0cdf2"
      }, {
        label: "Coral",
        color: "#ffc4bd"
      }, {
        label: "Cream",
        color: "#fff3df"
      }],
      tags: ["Two-line", "Bubble"]
    }), g({
      id: "spotlight",
      name: "Spotlight",
      description: "Kinetic SaaS-reel layout \u2014 one giant hero word with the other words scattered around it (top/bottom rows + vertical side accents)",
      fontFamily: "Montserrat",
      fontSize: 112,
      fontWeight: 900,
      color: "#8af7ff",
      spotlightContextColor: "#ffffff",
      spotlightTuckColor: "#ffffff",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 4,
      maxWordsPerChunk: 5,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "capitalize",
      spotlight: !0,
      colorTemplates: [{
        label: "Aqua",
        color: "#8af7ff",
        spotlightContextColor: "#ffffff"
      }, {
        label: "Blue",
        color: "#2864f1",
        spotlightContextColor: "#ffffff"
      }, {
        label: "Ink",
        color: "#15191f",
        spotlightContextColor: "#2864f1"
      }, {
        label: "Pink",
        color: "#ff4d8d",
        spotlightContextColor: "#15191f"
      }, {
        label: "Green",
        color: "#16a34a",
        spotlightContextColor: "#15191f"
      }, {
        label: "Orange",
        color: "#f97316",
        spotlightContextColor: "#15191f"
      }, {
        label: "Purple",
        color: "#7c3aed",
        spotlightContextColor: "#15191f"
      }, {
        label: "Red",
        color: "#ef4444",
        spotlightContextColor: "#15191f"
      }, {
        label: "White",
        color: "#ffffff",
        spotlightContextColor: "#2864f1"
      }],
      disableTransitions: !0,
      tags: ["Dynamic", "Spotlight"]
    }), g({
      id: "sticker",
      name: "Sticker",
      description: "Contoured sticker \u2014 a giant hand-drawn marker word on a thick die-cut paper border with a black outline + hard shadow, smaller words tucked above/below",
      fontFamily: "Alfa Slab One",
      fontSize: 60,
      fontWeight: 400,
      color: "#f25555",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 4,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      sticker: !0,
      stickerPaperColor: "#f7f4ec",
      stickerOutlineColor: "#1f1f1f",
      stickerShadowColor: "#141414",
      colorTemplates: [{
        label: "Pink",
        color: "#f877a5"
      }, {
        label: "Mint",
        color: "#5fd4a0"
      }, {
        label: "Yellow",
        color: "#ffd23f"
      }, {
        label: "Blue",
        color: "#4ea8f7"
      }, {
        label: "Purple",
        color: "#a86bf0"
      }, {
        label: "Orange",
        color: "#ff8a4c"
      }, {
        label: "Red",
        color: "#f25555"
      }, {
        label: "White",
        color: "#fbfbfb"
      }],
      disableTransitions: !0,
      tags: ["Dynamic", "Sticker"]
    }), g({
      id: "ransom",
      name: "Ransom Note",
      description: "Magazine cut-out letters \u2014 every glyph a different font + colour on torn paper, assembled with a quick pop-in",
      fontFamily: "Anton",
      fontSize: 30,
      fontWeight: 700,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "bottom",
      textCase: "uppercase",
      ransom: !0,
      lineFonts: r.Ue,
      oneWordEligible: !0,
      disableTransitions: !0,
      tags: ["Cut-out", "Ransom"]
    }), g({
      id: "ransom-animate",
      name: "Ransom Live",
      description: "Ransom-note cut-outs in stop-motion \u2014 every letter keeps re-randomising its font, colour and tilt",
      fontFamily: "Anton",
      fontSize: 30,
      fontWeight: 700,
      color: "#FFFFFF",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      position: "bottom",
      textCase: "uppercase",
      ransom: !0,
      ransomAnimate: !0,
      lineFonts: r.Ue,
      oneWordEligible: !0,
      disableTransitions: !0,
      tags: ["Cut-out", "Ransom", "Animated"]
    }), g({
      id: "torn-paper",
      name: "Torn Paper",
      description: "Torn-paper sticker caption \u2014 heavy plum text on a thick torn warm-paper cutout with a soft shadow",
      fontFamily: "Archivo Black",
      fontSize: 42,
      fontWeight: 400,
      color: "#6b3f7a",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 2,
      maxWordsPerChunk: 4,
      linesPerBlock: 1,
      fontBorderWidth: 0,
      textCase: "none",
      tornPaper: !0,
      tornPaperColor: "#f4efe2",
      tornShadowColor: "rgba(0,0,0,0.30)",
      colorTemplates: [{
        label: "Plum",
        color: "#6b3f7a"
      }, {
        label: "Cocoa",
        color: "#6b4b53"
      }, {
        label: "Ink",
        color: "#2b2b2b"
      }, {
        label: "Berry",
        color: "#9c3b5a"
      }, {
        label: "Forest",
        color: "#3f6b4a"
      }, {
        label: "Navy",
        color: "#2f456e"
      }, {
        label: "Rust",
        color: "#a4532b"
      }, {
        label: "Teal",
        color: "#2b6e6a"
      }],
      disableTransitions: !1,
      tags: ["Sticker", "Paper"]
    }), g({
      id: "glow-word",
      name: "Glow",
      description: "One clean line that arrives together, with an italic highlight word that glows the moment it is spoken",
      fontFamily: "Montserrat",
      fontSize: 30,
      fontWeight: 500,
      color: "#FFFFFF",
      textCase: "lowercase",
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 1,
      oneWordEligible: !0,
      fontBorderWidth: 0,
      position: "bottom",
      cursive: !0,
      cursiveGlow: !0,
      cursiveFont: "Playfair Display",
      cursiveColor: "#FFFFFF",
      notifDefaultTransition: "slide-up",
      colorTemplates: [{
        label: "White",
        cursiveColor: "#FFFFFF"
      }, {
        label: "Gold",
        cursiveColor: "#F6D77A"
      }, {
        label: "Pink",
        cursiveColor: "#F9A8D4"
      }, {
        label: "Sky",
        cursiveColor: "#A5D8FF"
      }, {
        label: "Mint",
        cursiveColor: "#A7F3D0"
      }],
      tags: ["Glow", "Minimal"]
    }), g({
      id: "shadow-3d",
      name: "Shadow 3D",
      description: "One huge yellow word with a solid 3D shadow, and two handwritten words tucked under its corner",
      fontFamily: d.Sr,
      lineFonts: [d.Sr, d.IB],
      fontSize: 60,
      fontWeight: 900,
      color: d.kQ,
      scriptMixAccent: d.pw,
      scriptMixExtrude: null,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 3,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      scriptMix: !0,
      scriptMixVariant: "shadow3d",
      solo: !0,
      disableTransitions: !1,
      tags: ["3D", "Bold"]
    }), g({
      id: "gilded",
      name: "Gilded",
      description: "A huge serif headline word up top that rises in as it is spoken, with the rest of the line building word by word near the bottom",
      fontFamily: h.Jk,
      lineFonts: [h.Jk, h.y_, h.y_],
      fontSize: 60,
      fontWeight: h.Bk,
      color: h.Rh,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: h.It,
      linesPerBlock: 2,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      gilded: !0,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Serif", "Elegant"]
    })],
    b = [g({
      id: "oneword-pill",
      name: "Pill",
      description: "Bold word inside a rounded pill badge with soft text glow",
      fontFamily: "Poppins",
      fontSize: 52,
      fontWeight: 800,
      color: "#e7f3dd",
      singleLine: !0,
      fontBorderWidth: 0,
      sampleWord: "TOOL",
      pillBg: "#5a6e41",
      customCSS: {
        textTransform: "uppercase",
        padding: "2px 28px",
        borderRadius: "9999px",
        backgroundColor: "#5a6e41",
        boxShadow: "none",
        border: "1px solid rgba(255,255,255,0.08)",
        textShadow: "0 0 12px rgba(231,243,221,0.4)",
        display: "inline-block"
      },
      colorTemplates: [{
        label: "Olive",
        color: "#e7f3dd",
        pillBg: "#5a6e41"
      }, {
        label: "Blue",
        color: "#daecff",
        pillBg: "#2b5c8f"
      }, {
        label: "Red",
        color: "#ffe0e3",
        pillBg: "#8f2b38"
      }, {
        label: "Purple",
        color: "#ebdaff",
        pillBg: "#5c2b8f"
      }, {
        label: "Orange",
        color: "#ffebda",
        pillBg: "#f6bb55"
      }, {
        label: "Teal",
        color: "#dafffa",
        pillBg: "#2b8f84"
      }],
      tags: ["One-word", "Pill"]
    })],
    x = [],
    B = y.filter(e => !e.hidden),
    v = [g({
      id: "dyn-estate",
      name: "Estate",
      description: "Cycles through four compositions as the reel runs \u2014 an opener, a stacked pair, one word at a time, and a three-line block \u2014 each with its own blended main word",
      fontFamily: "Montserrat",
      lineFonts: [s.sX, s.sX, "Montserrat"],
      fontSize: 60,
      fontWeight: 700,
      color: s.FE,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 4,
      maxWordsPerChunk: 7,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      dynamicLayout: !0,
      dynEstate: !0,
      estateLightColor: s.QJ,
      estateDarkColor: s.mu,
      estateSubColor: s.FE,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-left",
      tags: ["Dynamic", "Blend", "Real-estate"]
    }), g({
      id: "dyn-classic",
      name: "Classic",
      description: "Cycles through four white-on-video compositions as the reel runs \u2014 a headline over a three-line block, one word at a time, a spaced pair, and a pinned three-line block",
      fontFamily: l.Vg,
      lineFonts: [l.Vg, l.Vg, l.Vg],
      fontSize: 60,
      fontWeight: l.Km,
      color: l.bG,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: l.Bb,
      maxWordsPerChunk: l.Bb,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      dynClassic: !0,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "default",
      tags: ["Dynamic", "Minimal"]
    }), g({
      id: "dyn-creator",
      name: "Creator",
      description: "Cycles four compositions built on Creator 4 \u2014 a 3+2 gradient headline over its script line, a thin-framed script pair, one word at a time, then a 2+3 headline",
      fontFamily: o.jh,
      lineFonts: [o.jh, o.i9, F.HP],
      fontSize: 30,
      fontWeight: o.WI,
      color: F.rX,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: F.Rf,
      maxWordsPerChunk: F.Rf,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      dynCreator: !0,
      dynCreatorColor: F.rX,
      dynCreatorSubColor: F.WY,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-down-fade",
      tags: ["Dynamic", "Creator", "Gradient"]
    }), g({
      id: "dyn-simple",
      name: "Simple",
      description: "Cycles three compositions in one face \u2014 a boxed pair under a thin line, a big word two words take turns in, and a staggered three-line block whose box starts where the thin line ends",
      fontFamily: p.xi,
      lineFonts: [p.xi, p.xi, p.xi],
      fontSize: 33,
      fontWeight: p.i2,
      color: p.J$,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: p.Nz,
      maxWordsPerChunk: p.Nz,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      dynSimple: !0,
      simpleBoxColor: p.nB,
      simpleBoxTextColor: p.Pr,
      simpleTextColor: p.J$,
      simpleBoldWeight: p.wX,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-left",
      tags: ["Dynamic", "Minimal", "Boxed"]
    }), g({
      id: "dyn-poster",
      name: "Poster",
      description: "Cycles four poster compositions \u2014 small words sandwiching a huge red headline, a red tag box, a small line over a big word that keeps swapping, and one giant word with a tag",
      fontFamily: f.D6,
      lineFonts: [f.lV, f.D6, f.D6],
      fontSize: 33,
      fontWeight: 700,
      color: f.lE,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: f.JM,
      maxWordsPerChunk: f.ZH,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      dynPoster: !0,
      posterHeroColor: f.Xp,
      posterSubColor: f.lE,
      posterBoxColor: f.Kp,
      posterBoxTextColor: f.GM,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Dynamic", "Bold", "Poster"]
    }), g({
      id: "dyn-doctor",
      name: "Doctor",
      description: "Green-on-black condensed captions that cycle four compositions \u2014 a badge laid inside a headline word, reversed badges arriving in two groups, a three-line stack, and a two-line block",
      fontFamily: c.EY,
      lineFonts: [c.EY, c.EY, c.EY],
      fontSize: 60,
      fontWeight: 400,
      color: c.iB,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: c.cO,
      maxWordsPerChunk: c.cO,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "uppercase",
      dynamicLayout: !0,
      dynDoctor: !0,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      doctorInk: c.iB,
      doctorBox: c.go,
      tags: ["Dynamic", "Bold", "Green"]
    }), g({
      id: "dyn-luxe",
      name: "Luxe",
      description: "Kinetic reel captions \u2014 tight overlapping stacks with a big gradient hero word that changes colour every chunk, single italic words, a headline, and a clean two-line pair",
      fontFamily: D.HS,
      lineFonts: [D.HS, D.Vt, D.HS],
      fontSize: 60,
      fontWeight: D.CZ,
      color: D.Vf,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: D.lo,
      maxWordsPerChunk: D.lo,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateSubColor: D.Vf,
      dynamicLayout: !0,
      dynLuxe: !0,
      luxePalette: D.bQ,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "blur-reveal",
      tags: ["Dynamic", "Bold", "Gradient"]
    }), g({
      id: "dyn-villa",
      name: "Villa",
      description: "Real-estate reel captions \u2014 thin and bold white words around a big blended hero, rising in, gliding in from the left, one word at a time, and flickering, with a funnel exit",
      fontFamily: D.HS,
      lineFonts: [D.HS, s.sX, D.HS],
      fontSize: 46,
      fontWeight: 700,
      color: D.Vf,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: D.lo,
      maxWordsPerChunk: D.lo,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      estate: !0,
      estateSubColor: D.Vf,
      dynamicLayout: !0,
      dynLuxe: !0,
      luxeVariant: "villa",
      luxePalette: "custom",
      luxeLight: D.DW[0],
      luxeDark: D.DW[1],
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Dynamic", "Blend", "Real-estate"]
    }), g({
      id: "script-mix",
      name: "Script Mix",
      description: "Bold sans lines mixed with a big flowing script word, in white and yellow, with four layouts that rotate every chunk",
      fontFamily: d.Sr,
      lineFonts: [d.Sr, d.SD],
      fontSize: 60,
      fontWeight: 900,
      color: d.kQ,
      scriptMixAccent: d.Ft,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 5,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      scriptMix: !0,
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Dynamic", "Script", "Bold"]
    }), g({
      id: "scribble",
      name: "Scribble",
      description: "White words around one big orange brush-script word, with three layouts that rotate every chunk",
      fontFamily: d.j1,
      lineFonts: [d.j1, d.nl],
      fontSize: 56,
      fontWeight: 600,
      color: d.kQ,
      scriptMixAccent: d.g3,
      singleLine: !0,
      fixedChunking: !0,
      minWordsPerChunk: 1,
      maxWordsPerChunk: 4,
      linesPerBlock: 3,
      fontBorderWidth: 0,
      position: "center",
      textCase: "none",
      dynamicLayout: !0,
      scriptMix: !0,
      scriptMixVariant: "scribble",
      solo: !0,
      disableTransitions: !0,
      notifDefaultTransition: "slide-up",
      tags: ["Dynamic", "Script", "Brush"]
    })],
    w = [...y, ...b, ...x, ...v],
    S = (() => {
      const e = new Map(),
        t = t => {
          if ("string" !== typeof t) return;
          const n = t.trim();
          if (!n || n.includes(",")) return;
          const u = n.toLowerCase();
          e.has(u) || e.set(u, n);
        };
      for (const n of w) t(n.fontFamily), Array.isArray(n.lineFonts) && n.lineFonts.forEach(t);
      return [...e.values()].sort((e, t) => e.localeCompare(t));
    })(),
    k = {
      "wa-notification": "notification",
      "snap-notification": "notification",
      "green-pop-gradient": "shine-1",
      "thin-white": "mrbeast-classic",
      "gradient-blue-shine": "shine-1",
      "shine-2": "shine-1",
      "fusion-2": "fusion-1",
      "glowly-2": "glowly-1",
      "classic-2": "mrbeast-classic",
      mashup: "mrbeast-classic",
      "oneword-green": "oneword-pill"
    };
  let _ = [];
  const T = e => {
      _ = Array.isArray(e) ? e.filter(e => e && e.id) : [];
    },
    I = e => {
      const t = k[e] || e;
      return _.find(e => e.id === t) || w.find(e => e.id === t);
    },
    P = {
      "estate-1": i.Hx,
      estate: i.Hx,
      "estate-2": i.Hx,
      "estate-3": i.Hx,
      "estate-flash": i.Hx,
      "dyn-estate": i.Hx,
      "dyn-luxe": i.Hx,
      "dyn-villa": i.Hx
    },
    N = {};
  let z = null;
  const M = e => {
      z = "string" === typeof e ? e.trim().toLowerCase() : null;
    },
    j = e => {
      if (e.hidden && !(e => {
        const t = N[e.id];
        return !!(t && z && t.includes(z));
      })(e)) return !1;
      const t = P[e.id];
      if (!t) return !0;
      try {
        return t();
      } catch (n) {
        return !1;
      }
    },
    R = e => "oneWord" === e ? b.filter(j) : "dynamic" === e ? x.filter(j) : y.filter(j),
    L = () => v.filter(j),
    U = y.find(e => "mrbeast-classic" === e.id) || y[0] || null;
}
};
