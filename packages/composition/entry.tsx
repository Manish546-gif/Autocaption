import { faces } from "../templates/fonts";
import { depthProfiles } from "../templates/depthProfiles";
import { references } from "../templates/references";
import {
  Composition,
  registerRoot,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { useState, useLayoutEffect } from "react";
import { Scene, type SceneProps } from "./Scene";
type Props = SceneProps & { width: number; height: number; frames: number };
function Movie(props: Props) {
  const [handle] = useState(() => delayRender("Loading caption fonts"));
  useLayoutEffect(() => {
    // Load the composition's fonts before the first frame, including families
    // introduced by later local overrides. Gallery-only faces are not needed.
    const doc = props.document;
    const used = new Set([
      "Inter Variable",
      "Montserrat Variable",
      "Anton",
      "Poppins",
      "Playfair Display Variable",
      "Plus Jakarta Sans Variable",
      "Caveat Variable",
      "Noto Sans Devanagari Variable",
      faces[doc.template.font.family],
    ]);
    const include = (id: string) => {
      const study = references.get(id);
      if (study) {
        used.add(faces[study.body]);
        used.add(faces[study.display]);
        const profile = depthProfiles[id];
        if (profile) used.add(faces[profile.face]);
      }
    };
    if (doc.videoCues?.some((v) => v.name === "Paste Up")) {
      used.add(faces.Oswald);
      used.add(faces["DM Serif Display"]);
    }
    include(doc.template.id);
    for (const word of [...doc.words, ...(doc.overlays ?? [])])
      for (const style of [word.styleOverride, word.mixStyle]) {
        if (style?.font?.family) used.add(faces[style.font.family]);
        if (style?.templateId) include(style.templateId);
      }
    Promise.all(
      Array.from(document.fonts)
        .filter((f) => used.has(f.family.replace(/["']/g, "")))
        .map((f) => f.load()),
    )
      .then(() => document.fonts.ready)
      .then(() => continueRender(handle))
      .catch(cancelRender);
  }, [handle]);
  return <Scene {...props} />;
}
function Root() {
  return (
    <Composition
      id="CaptionMovie"
      component={Movie}
      fps={30}
      calculateMetadata={({ props }) => ({
        width: props.width,
        height: props.height,
        durationInFrames: props.frames,
      })}
    />
  );
}
registerRoot(Root);
