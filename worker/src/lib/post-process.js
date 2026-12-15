import { convertWordsScript } from "@subscript/shared/hinglish";
import { buildCaptionsFromWords } from "@subscript/shared/captions";

/**
 * Segmentation tuned per template so short-form styles cut faster than
 * documentary ones. Values are conservative because word timings from STT
 * can overlap at sentence boundaries.
 */
export const SEGMENTATION_BY_TEMPLATE = Object.freeze({
  editorial: { maxWords: 6, maxCharacters: 46, maxDurationMs: 4200 },
  minimal: { maxWords: 5, maxCharacters: 38, maxDurationMs: 3600 },
  documentary: { maxWords: 6, maxCharacters: 44, maxDurationMs: 4600 },
  kinetic: { maxWords: 3, maxCharacters: 24, maxDurationMs: 2600 },
  vivid: { maxWords: 4, maxCharacters: 30, maxDurationMs: 3000 },
  broadcast: { maxWords: 7, maxCharacters: 52, maxDurationMs: 4400 },
});

export function segmentationFor(templateId) {
  return { ...(SEGMENTATION_BY_TEMPLATE[templateId] || SEGMENTATION_BY_TEMPLATE.editorial) };
}

export function prepareWords({ words, script = "roman", customWords = [] }) {
  return convertWordsScript(words, script, { customWords });
}

export function buildTranscriptCaptions({ words, script = "roman", customWords = [], templateId = "editorial" }) {
  const prepared = prepareWords({ words, script, customWords });
  return buildCaptionsFromWords(prepared, segmentationFor(templateId));
}
