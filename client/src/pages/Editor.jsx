import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Player } from "@remotion/player";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CircleAlert,
  Copy,
  Layers,
  Link2,
  Loader2,
  Minus,
  Pause,
  Play,
  Plus,
  Redo2,
  Scissors,
  Search,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import {
  CAPTION_FONTS,
  CAPTION_TEMPLATES,
  DEFAULT_EFFECT_ID,
  EFFECT_PRESETS,
  EFFECT_PRESET_CATEGORIES,
  LIMITS,
  LOW_CONFIDENCE,
  SCENE_EFFECTS,
  TEXT_EFFECTS,
  TRANSITIONS,
  defaultStyleFor,
  resolveStyle,
  assignTemplateToWordRange,
  deleteCaption,
  findAndReplace,
  findWordMatches,
  formatTimecode,
  makeId,
  lowConfidenceWords,
  mergeCaptions,
  splitCaption,
} from "@subscript/shared";
import { getEffectPreset, remixPresetLayers } from "@subscript/shared/effects/presets";
import { CaptionComposition } from "@subscript/shared/effects/components";
import { calculateCaptionTransform, snapTimelineTime } from "../lib/editorTransform.js";
import { useAutosave } from "../hooks/useAutosave.js";
import { useHistory } from "../hooks/useHistory.js";
import LiveEffectPreview from "../components/LiveEffectPreview.jsx";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";
import { useEditorStore } from "../stores/editorStore.js";

const FPS = 30;
const MIN_ZOOM = 100;
const MAX_ZOOM = 300;
const FEATURED_TEMPLATE_IDS = new Set([
  "editorial",
  "minimal",
  "documentary",
  "kinetic",
  "vivid",
  "broadcast",
  "dynamic-wordflow",
  "dynamic-kinetic",
  "themes-karaoke",
]);
const FEATURED_PRESET_IDS = new Set([
  "slam",
  "neon-flicker",
  "rgb-split",
  "flip-cube",
  "liquid-fill",
  "giant-keyword",
  "minimal-line",
  "soft-fade",
]);

function saveLabel({ conflict, dirty, saveState }) {
  if (conflict) return "Conflict — reload to continue";
  if (saveState === "saving") return "Saving…";
  if (saveState === "error") return "Save failed";
  if (dirty) return "Unsaved changes";
  return "All changes saved";
}

export default function Editor() {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const playerRef = useRef(null);
  const trackRef = useRef(null);
  const timelineScrollRef = useRef(null);
  const currentMsRef = useRef(0);
  const clipDragRef = useRef(null);
  const wordDragRef = useRef(null);
  const previewGestureRef = useRef(null);
  const scrubbingRef = useRef(false);
  const applyStyleAtScopeRef = useRef(null);
  const savingRef = useRef(false);
  const pendingSaveRef = useRef(false);
  const captionsRef = useRef([]);
  const versionRef = useRef(0);
  const styleRevisionRef = useRef(0);
  const defaultTemplateIdRef = useRef("editorial");

  const setEditorField = useEditorStore((state) => state.setField);
  const captions = useEditorStore((state) => state.captions);
  const setCaptions = useCallback((value) => setEditorField("captions", value), [setEditorField]);
  const style = useEditorStore((state) => state.style);
  const setStyle = useCallback((value) => setEditorField("style", value), [setEditorField]);
  const overlays = useEditorStore((state) => state.overlays);
  const setOverlays = useCallback((value) => setEditorField("overlays", value), [setEditorField]);
  const layoutRanges = useEditorStore((state) => state.layoutRanges);
  const setLayoutRanges = useCallback((value) => setEditorField("layoutRanges", value), [setEditorField]);
  const activeCaptionId = useEditorStore((state) => state.activeCaptionId);
  const setActiveCaptionId = useCallback((value) => setEditorField("activeCaptionId", value), [setEditorField]);
  const activeWordId = useEditorStore((state) => state.activeWordId);
  const setActiveWordId = useCallback((value) => setEditorField("activeWordId", value), [setEditorField]);
  const selectedCaptionIds = useEditorStore((state) => state.selectedCaptionIds);
  const setSelectedCaptionIds = useCallback((value) => setEditorField("selectedCaptionIds", value), [setEditorField]);
  const selectedWordIds = useEditorStore((state) => state.selectedWordIds);
  const setSelectedWordIds = useCallback((value) => setEditorField("selectedWordIds", value), [setEditorField]);
  const rangeAnchorWordId = useEditorStore((state) => state.rangeAnchorWordId);
  const setRangeAnchorWordId = useCallback((value) => setEditorField("rangeAnchorWordId", value), [setEditorField]);
  const scope = useEditorStore((state) => state.scope);
  const setScope = useCallback((value) => setEditorField("scope", value), [setEditorField]);
  const timelineTool = useEditorStore((state) => state.timelineTool);
  const setTimelineTool = useCallback((value) => setEditorField("timelineTool", value), [setEditorField]);
  const saveState = useEditorStore((state) => state.saveState);
  const setSaveState = useCallback((value) => setEditorField("saveState", value), [setEditorField]);
  const past = useEditorStore((state) => state.past);
  const future = useEditorStore((state) => state.future);
  const recordEditorHistory = useEditorStore((state) => state.recordHistory);
  const undoEditorHistory = useEditorStore((state) => state.undo);
  const redoEditorHistory = useEditorStore((state) => state.redo);
  const resetEditorStore = useEditorStore((state) => state.reset);

  const [project, setProject] = useState(null);
  const [video, setVideo] = useState(null);
  const [transcriptProvider, setTranscriptProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [conflict, setConflict] = useState(false);
  const [saveTick, setSaveTick] = useState(0);
  const [editing, setEditing] = useState(null);
  const [activeTab, setActiveTab] = useState("Style");
  const [leftTab, setLeftTab] = useState("Edit");
  const [presetSearch, setPresetSearch] = useState("");
  const [presetCategory, setPresetCategory] = useState("All");
  const [favoritePresetIds, setFavoritePresetIds] = useState([]);
  const [customPresets, setCustomPresets] = useState([]);
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [preferencesSaving, setPreferencesSaving] = useState(false);
  const [lowOnly, setLowOnly] = useState(false);
  const [findOpen, setFindOpen] = useState(false);
  const [find, setFind] = useState({
    find: "",
    replace: "",
    caseSensitive: false,
    wholeWord: false,
  });
  const [findMessage, setFindMessage] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [share, setShare] = useState(null);
  const [shareBusy, setShareBusy] = useState(false);
  const [shareError, setShareError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [styleState, setStyleState] = useState("saved");
  const [styleError, setStyleError] = useState("");
  const [currentFrame, setCurrentFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [lowQualityPreview, setLowQualityPreview] = useState(false);
  const [previewTransform, setPreviewTransform] = useState(null);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [styleClipboard, setStyleClipboard] = useState(null);
  const [playerError, setPlayerError] = useState("");
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [timelineViewportWidth, setTimelineViewportWidth] = useState(0);
  const [toast, setToast] = useState("");

  const loadProject = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const data = await api.get(`/api/projects/${projectId}`);
      defaultTemplateIdRef.current = data.project?.templateId || "editorial";
      resetEditorStore({
        captions: data.transcript?.captions || [],
        style: resolveStyle(data.project?.templateId || "editorial", data.style || {}),
        overlays: data.project?.overlays || [],
        layoutRanges: data.project?.layoutRanges || [],
        activeCaptionId: data.transcript?.captions?.[0]?.id || null,
        activeWordId: null,
      });
      setProject(data.project);
      setVideo(data.video);
      setTranscriptProvider(data.transcript?.provider || null);
      versionRef.current = data.project?.editorVersion ?? 0;
      setEditing(null);
      setDirty(false);
      setConflict(false);
      setSaveState("saved");
      setSaveError("");
      setTitleDraft(data.project?.title || "");
      setCurrentFrame(0);
    } catch (err) {
      setLoadError(err.message || "Could not load this project.");
    } finally {
      setLoading(false);
    }
  }, [projectId, resetEditorStore, setSaveState]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  useEffect(() => {
    captionsRef.current = captions;
  }, [captions]);

  useEffect(() => {
    let active = true;
    const readLegacyList = (key) => {
      const raw = window.localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error(`Saved ${key} data is not a list.`);
      return parsed;
    };
    (async () => {
      try {
        const stored = await api.get("/api/editor/preferences");
        let preference = stored;
        if (!stored.localStorageImportedAt) {
          preference = await api.post("/api/editor/preferences/import", {
            favorites: readLegacyList("subscript-effect-favorites"),
            customPresets: readLegacyList("subscript-custom-presets"),
          });
        }
        if (active) {
          setFavoritePresetIds(preference?.favorites || []);
          setCustomPresets(preference?.customPresets || []);
          setPreferencesReady(true);
        }
      } catch (error) {
        if (active) setToast(`Could not load saved editor presets: ${error.message}`);
      }
    })();
    return () => { active = false; };
  }, []);

  const durationMs =
    project?.durationMs || video?.durationMs || captions[captions.length - 1]?.endMs || 0;
  // Timeline ceiling: the real video length when known, otherwise the shared
  // sanity bound. Video duration itself is not capped (1 GB file size is the
  // only upload limit), so captions may sit well past the old 5 minute mark.
  const timelineLimit = durationMs
    ? Math.min(durationMs, LIMITS.MAX_TIMELINE_MS)
    : LIMITS.MAX_TIMELINE_MS;
  const totalFrames = Math.max(FPS, Math.ceil((durationMs / 1000) * FPS));
  const currentMs = (currentFrame / FPS) * 1000;
  currentMsRef.current = currentMs;
  const aspectRatio = style?.aspectRatio || "portrait";
  const compositionSize = aspectRatio === "landscape"
    ? { width: 1920, height: 1080, css: "16 / 9" }
    : aspectRatio === "square"
      ? { width: 1080, height: 1080, css: "1 / 1" }
      : { width: 1080, height: 1920, css: "9 / 16" };
  const previewScale = lowQualityPreview ? 0.5 : 1;

  const activeCaption = useMemo(
    () => captions.find((caption) => caption.id === activeCaptionId) || null,
    [captions, activeCaptionId]
  );
  const activeWord = useMemo(
    () => activeCaption?.words.find((word) => word.id === activeWordId) || null,
    [activeCaption, activeWordId]
  );
  const activeWordIndex = useMemo(() => {
    if (!activeCaption || !activeWordId) return -1;
    return activeCaption.words.findIndex((word) => word.id === activeWordId);
  }, [activeCaption, activeWordId]);
  const activeLineIndex = Math.floor(
    Math.max(0, activeWordIndex) / Math.max(1, activeWord?.chunkWordsPerLine || style?.wordsPerLine || 1)
  ) % Math.max(1, style?.maxLines || 1);
  const lowCount = useMemo(() => lowConfidenceWords(captions).length, [captions]);
  const totalWords = useMemo(
    () => captions.reduce((sum, caption) => sum + caption.words.length, 0),
    [captions]
  );
  const timelineWords = useMemo(
    () => captions.flatMap((caption) => caption.words.map((word) => ({ caption, word }))),
    [captions]
  );
  const templateChunks = useMemo(() => {
    const chunks = [];
    for (const { caption, word } of timelineWords) {
      const templateId = word.templateId || caption.templateId || style?.templateId || "editorial";
      const previous = chunks[chunks.length - 1];
      if (previous?.templateId === templateId) {
        previous.wordIds.push(word.id);
        previous.endMs = word.endMs;
      } else {
        chunks.push({
          templateId,
          wordIds: [word.id],
          startMs: word.startMs,
          endMs: word.endMs,
        });
      }
    }
    return chunks;
  }, [timelineWords, style?.templateId]);
  const activeTemplateId = activeWord?.templateId || activeCaption?.templateId || style?.templateId;
  const activeDynamicTemplate = CAPTION_TEMPLATES.find((template) => template.id === activeTemplateId);
  const activeLayoutRange = layoutRanges.find((range) =>
    currentMs >= range.startMs && currentMs < range.endMs
  );

  useEffect(() => {
    if (!playing) return;
    const found = captions.find(
      (caption) => currentMs >= caption.startMs && currentMs <= caption.endMs
    );
    if (found && found.id !== activeCaptionId) setActiveCaptionId(found.id);
    const word = found?.words.find(
      (item) => currentMs >= item.startMs && currentMs <= item.endMs
    );
    if (word && word.id !== activeWordId) setActiveWordId(word.id);
  }, [playing, currentMs, captions, activeCaptionId, activeWordId, setActiveCaptionId, setActiveWordId]);

  useEffect(() => {
    const viewport = timelineScrollRef.current;
    if (!viewport) return undefined;
    const measure = () => setTimelineViewportWidth(viewport.clientWidth);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(viewport);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [loading]);

  const timelineTrackWidth = Math.max(1, timelineViewportWidth) * zoom / 100;

  useEffect(() => {
    if (!timelineViewportWidth || !durationMs || !timelineScrollRef.current) return;
    const playheadPosition = (currentMsRef.current / durationMs) * timelineTrackWidth;
    timelineScrollRef.current.scrollLeft = Math.max(
      0,
      playheadPosition - timelineViewportWidth / 2
    );
  }, [zoom, timelineViewportWidth, durationMs, timelineTrackWidth]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const node = playerRef.current;
    if (!node || loading) return undefined;
    let lastUpdate = 0;
    const onFrame = (event) => {
      const now = performance.now();
      if (now - lastUpdate < 80) return;
      lastUpdate = now;
      setCurrentFrame(event.detail.frame);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    const onError = (event) => setPlayerError(event.detail?.error?.message || "Playback failed");
    node.addEventListener("frameupdate", onFrame);
    node.addEventListener("play", onPlay);
    node.addEventListener("pause", onPause);
    node.addEventListener("ended", onEnded);
    node.addEventListener("error", onError);
    return () => {
      node.removeEventListener("frameupdate", onFrame);
      node.removeEventListener("play", onPlay);
      node.removeEventListener("pause", onPause);
      node.removeEventListener("ended", onEnded);
      node.removeEventListener("error", onError);
    };
  }, [loading, video?.url]);

  const applyCaptions = useCallback((next) => {
    recordEditorHistory();
    setCaptions(next);
    setDirty(true);
    setSaveState("dirty");
  }, [recordEditorHistory, setCaptions, setSaveState]);

  const applyOverlays = useCallback((next) => {
    recordEditorHistory();
    setOverlays(next);
    setDirty(true);
    setSaveState("dirty");
    setStyleState("dirty");
  }, [recordEditorHistory, setOverlays, setSaveState]);

  const { undo, redo } = useHistory({
    pastLength: past.length,
    futureLength: future.length,
    undoHistory: undoEditorHistory,
    redoHistory: redoEditorHistory,
    setDirty,
    setSaveState,
    setStyleState,
  });

  const saveNow = useCallback(async () => {
    if (conflict) return false;
    if (savingRef.current) {
      pendingSaveRef.current = true;
      return false;
    }
    savingRef.current = true;
    const snapshot = {
      captions: captionsRef.current,
      style,
      overlays,
      layoutRanges,
    };
    const baseVersion = versionRef.current;
    setSaveState("saving");
    setStyleState("saving");
    setSaveError("");
    setStyleError("");
    try {
      const result = await api.put(`/api/projects/${projectId}/editor`, {
        captions: snapshot.captions,
        style: snapshot.style,
        overlays: snapshot.overlays,
        layoutRanges: snapshot.layoutRanges,
        version: baseVersion,
      });
      versionRef.current = result.version;
      setProject((current) => current ? { ...current, editorVersion: result.version } : current);
      const currentState = useEditorStore.getState();
      const changedDuringSave =
        captionsRef.current !== snapshot.captions ||
        currentState.style !== snapshot.style ||
        currentState.overlays !== snapshot.overlays ||
        currentState.layoutRanges !== snapshot.layoutRanges;
      setDirty(changedDuringSave);
      setSaveState(changedDuringSave ? "dirty" : "saved");
      setStyleState(changedDuringSave ? "dirty" : "saved");
      return !changedDuringSave;
    } catch (err) {
      if (err.status === 409) {
        setConflict(true);
        setSaveState("conflict");
        setStyleState("conflict");
      } else {
        setSaveState("error");
        setStyleState("error");
      }
      setSaveError(err.message || "Could not save the transcript.");
      setStyleError(err.message || "Could not save the style.");
      return false;
    } finally {
      savingRef.current = false;
      if (pendingSaveRef.current) {
        pendingSaveRef.current = false;
        setSaveTick((tick) => tick + 1);
      }
    }
  }, [projectId, conflict, style, overlays, layoutRanges, setSaveState]);

  useAutosave({
    dirty,
    conflict,
    loading,
    save: saveNow,
    saveTick,
  });

  const splitAtActiveWord = useCallback(() => {
    if (!activeCaption) return;
    const result = splitCaption(captions, activeCaption.id, activeWordIndex);
    if (!result.changed) {
      setToast("Click a word inside the caption to choose the split point.");
      return;
    }
    applyCaptions(result.captions);
    const right = result.captions.find((caption) =>
      caption.words.some((word) => word.id === activeCaption.words[activeWordIndex]?.id)
    );
    if (right) setActiveCaptionId(right.id);
    setActiveWordId(null);
  }, [activeCaption, activeWordIndex, captions, applyCaptions, setActiveCaptionId, setActiveWordId]);

  const deleteSelectedWords = useCallback(() => {
    const wordIds = selectedWordIds.length ? selectedWordIds : [activeWordId].filter(Boolean);
    if (!wordIds.length) return;
    const selected = new Set(wordIds);
    const next = captions.flatMap((caption) => {
      const words = caption.words.filter((word) => !selected.has(word.id));
      if (words.length === caption.words.length) return [caption];
      if (!words.length) return [];
      return [{
        ...caption,
        startMs: words[0].startMs,
        endMs: Math.max(words[words.length - 1].endMs, words[0].startMs + 100),
        words: words.map((word) => ({ ...word, captionId: caption.id })),
      }];
    });
    applyCaptions(next);
    setActiveCaptionId(next[0]?.id || null);
    setActiveWordId(null);
    setSelectedWordIds([]);
    setRangeAnchorWordId(null);
  }, [
    selectedWordIds,
    activeWordId,
    captions,
    applyCaptions,
    setActiveCaptionId,
    setActiveWordId,
    setSelectedWordIds,
    setRangeAnchorWordId,
  ]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(tag) || event.target?.isContentEditable) return;
      if (event.code === "Space") {
        event.preventDefault();
        playerRef.current?.toggle();
      } else if (event.key === "Enter") {
        event.preventDefault();
        splitAtActiveWord();
      } else if (event.key.toLowerCase() === "s" && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        splitAtActiveWord();
      } else if (event.key === "Delete") {
        event.preventDefault();
        deleteSelectedWords();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const nextFrame = Math.min(
          totalFrames - 1,
          Math.max(0, currentFrame + (event.key === "ArrowRight" ? 1 : -1))
        );
        playerRef.current?.seekTo(nextFrame);
        setCurrentFrame(nextFrame);
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        saveNow();
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [saveNow, undo, redo, splitAtActiveWord, deleteSelectedWords, currentFrame, totalFrames]);

  const seekToMs = useCallback((ms) => {
    const frame = Math.min(
      totalFrames - 1,
      Math.max(0, Math.round((Math.max(0, Number(ms) || 0) / 1000) * FPS))
    );
    playerRef.current?.seekTo(frame);
    setCurrentFrame(frame);
  }, [totalFrames]);

  const selectCaption = (caption) => {
    setActiveCaptionId(caption.id);
    setActiveWordId(null);
    seekToMs(caption.startMs);
  };

  const selectWord = (caption, word) => {
    setActiveCaptionId(caption.id);
    if (activeWordId === word.id) {
      startEditing(caption, word);
      return;
    }
    setActiveWordId(word.id);
    seekToMs(word.startMs);
  };

  const selectTimelineWord = (caption, word, event) => {
    event.stopPropagation();
    const wordIndex = timelineWords.findIndex((entry) => entry.word.id === word.id);
    if (timelineTool === "select" && event.shiftKey && rangeAnchorWordId) {
      const anchorIndex = timelineWords.findIndex((entry) => entry.word.id === rangeAnchorWordId);
      if (anchorIndex >= 0 && wordIndex >= 0) {
        const [start, end] = [anchorIndex, wordIndex].sort((a, b) => a - b);
        setSelectedWordIds(timelineWords.slice(start, end + 1).map((entry) => entry.word.id));
      } else {
        setSelectedWordIds([word.id]);
        setRangeAnchorWordId(word.id);
      }
    } else if (timelineTool === "select") {
      setSelectedWordIds([word.id]);
      setRangeAnchorWordId(word.id);
    } else if (timelineTool === "multi" || event.metaKey || event.ctrlKey) {
      setSelectedWordIds((current) => current.includes(word.id)
        ? current.filter((id) => id !== word.id)
        : [...current, word.id]);
      setRangeAnchorWordId(word.id);
    } else {
      setSelectedWordIds([]);
      setRangeAnchorWordId(null);
    }
    setActiveCaptionId(caption.id);
    setActiveWordId(word.id);
    seekToMs(word.startMs);
  };

  const selectTemplateChunk = (chunk) => {
    const first = timelineWords.find((entry) => entry.word.id === chunk.wordIds[0]);
    if (!first) return;
    setTimelineTool("select");
    setSelectedWordIds(chunk.wordIds);
    setRangeAnchorWordId(chunk.wordIds[0]);
    setActiveCaptionId(first.caption.id);
    setActiveWordId(first.word.id);
    seekToMs(first.word.startMs);
  };

  const startEditing = (caption, word) => {
    setEditing({ captionId: caption.id, wordId: word.id, value: word.text });
  };

  const commitWord = () => {
    if (!editing) return;
    const value = editing.value.trim();
    const { captionId, wordId } = editing;
    setEditing(null);
    if (!value) {
      setToast("A word cannot be empty.");
      return;
    }
    const next = captions.map((caption) =>
      caption.id !== captionId
        ? caption
        : {
            ...caption,
            words: caption.words.map((word) =>
              word.id !== wordId ? word : { ...word, text: value, edited: true }
            ),
          }
    );
    applyCaptions(next);
  };

  const shiftCaption = (caption, deltaMs) => {
    const nextStart = Math.max(0, caption.startMs + deltaMs);
    const applied = nextStart - caption.startMs;
    if (!applied) return;
    const next = captions.map((item) =>
      item.id !== caption.id
        ? item
        : {
            ...item,
            startMs: nextStart,
            endMs: Math.max(nextStart + 100, item.endMs + applied),
            words: item.words.map((word) => ({
              ...word,
              startMs: Math.max(0, word.startMs + applied),
              endMs: Math.max(0, word.endMs + applied),
            })),
          }
    );
    applyCaptions(next);
  };

  const beginClipGesture = (event, caption) => {
    const edge = event.target?.dataset?.trimEdge || "move";
    clipDragRef.current = {
      captionId: caption.id,
      edge,
      startX: event.clientX,
      startMs: caption.startMs,
      endMs: caption.endMs,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const finishClipGesture = (event) => {
    const gesture = clipDragRef.current;
    clipDragRef.current = null;
    if (!gesture || !trackRef.current) return;
    const deltaMs = Math.round(
      ((event.clientX - gesture.startX) / trackRef.current.clientWidth * durationMs) / 100
    ) * 100;
    if (Math.abs(deltaMs) < 50) return;
    const target = captions.find((caption) => caption.id === gesture.captionId);
    if (!target) return;
    const boundaries = captions
      .filter((caption) => caption.id !== gesture.captionId)
      .flatMap((caption) => [caption.startMs, caption.endMs]);
    const snap = (timeMs) => snapEnabled ? snapTimelineTime(timeMs, boundaries) : timeMs;
    const next = captions.map((caption) => {
      if (caption.id !== gesture.captionId) return caption;
      if (gesture.edge === "left") {
        const startMs = Math.min(snap(Math.max(0, gesture.startMs + deltaMs)), caption.endMs - 100);
        const applied = startMs - caption.startMs;
        return {
          ...caption,
          startMs,
          words: caption.words.map((word, index) => index === 0
            ? { ...word, startMs: Math.max(0, Math.min(word.endMs - 40, word.startMs + applied)) }
            : word),
        };
      }
      if (gesture.edge === "right") {
        const endMs = Math.max(caption.startMs + 100, snap(Math.min(timelineLimit, gesture.endMs + deltaMs)));
        return {
          ...caption,
          endMs,
          words: caption.words.map((word, index) => index === caption.words.length - 1
            ? { ...word, endMs: Math.max(word.startMs + 40, endMs) }
            : word),
        };
      }
      const startMs = snap(Math.max(0, caption.startMs + deltaMs));
      const applied = startMs - caption.startMs;
      return {
        ...caption,
        startMs,
        endMs: Math.max(startMs + 100, caption.endMs + applied),
        words: caption.words.map((word) => ({
          ...word,
          startMs: Math.max(0, word.startMs + applied),
          endMs: Math.max(40, word.endMs + applied),
        })),
      };
    });
    applyCaptions(next);
  };

  const beginWordGesture = (event, caption, word) => {
    const edge = event.target.closest("[data-trim-edge]")?.dataset.trimEdge || "move";
    wordDragRef.current = {
      captionId: caption.id,
      wordId: word.id,
      edge,
      startX: event.clientX,
      startMs: word.startMs,
      endMs: word.endMs,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const finishWordGesture = (event) => {
    const gesture = wordDragRef.current;
    wordDragRef.current = null;
    if (!gesture || !trackRef.current?.clientWidth) return;
    const deltaMs = Math.round(
      ((event.clientX - gesture.startX) / trackRef.current.clientWidth * durationMs) / 100
    ) * 100;
    if (Math.abs(deltaMs) < 50) return;
    const caption = captions.find((item) => item.id === gesture.captionId);
    if (!caption) return;
    const wordIndex = caption.words.findIndex((item) => item.id === gesture.wordId);
    if (wordIndex < 0) return;
    const word = caption.words[wordIndex];
    const previousEnd = caption.words[wordIndex - 1]?.endMs || 0;
    const nextStart = caption.words[wordIndex + 1]?.startMs ?? timelineLimit;
    const boundaries = caption.words
      .filter((item) => item.id !== word.id)
      .flatMap((item) => [item.startMs, item.endMs]);
    const snap = (value) => snapEnabled ? snapTimelineTime(value, boundaries) : Math.round(value);
    let startMs = word.startMs;
    let endMs = word.endMs;
    if (gesture.edge === "left") {
      startMs = Math.min(word.endMs - 40, Math.max(previousEnd, snap(gesture.startMs + deltaMs)));
    } else if (gesture.edge === "right") {
      endMs = Math.max(word.startMs + 40, Math.min(nextStart, snap(gesture.endMs + deltaMs)));
    } else {
      const duration = word.endMs - word.startMs;
      const latestStart = Math.max(previousEnd, nextStart - duration);
      startMs = Math.min(latestStart, Math.max(previousEnd, snap(gesture.startMs + deltaMs)));
      endMs = startMs + duration;
    }
    const words = caption.words.map((item) => item.id === word.id
      ? { ...item, startMs, endMs }
      : item);
    const updated = {
      ...caption,
      startMs: Math.min(...words.map((item) => item.startMs)),
      endMs: Math.max(...words.map((item) => item.endMs)),
      words,
    };
    applyCaptions(captions.map((item) => item.id === caption.id ? updated : item));
  };

  const mergeWithNext = () => {
    const index = captions.findIndex((caption) => caption.id === activeCaptionId);
    if (index === -1 || index >= captions.length - 1) return;
    const firstWordId = captions[index].words[0]?.id;
    const result = mergeCaptions(captions, [captions[index].id, captions[index + 1].id]);
    if (!result.changed) return;
    applyCaptions(result.captions);
    const merged = result.captions.find((caption) =>
      caption.words.some((word) => word.id === firstWordId)
    );
    setActiveCaptionId(merged?.id || result.captions[0]?.id || null);
    setActiveWordId(null);
  };

  const groupSelectedCaptions = () => {
    if (selectedCaptionIds.length < 2) {
      setToast("Select at least two caption groups in the Edit panel first.");
      return;
    }
    const first = captions.find((caption) => selectedCaptionIds.includes(caption.id));
    const result = mergeCaptions(captions, selectedCaptionIds);
    if (!result.changed) {
      setToast("Groups with different templates or styles cannot be merged.");
      return;
    }
    applyCaptions(result.captions);
    const merged = result.captions.find((caption) =>
      caption.words.some((word) => word.id === first?.words[0]?.id)
    );
    setActiveCaptionId(merged?.id || null);
    setActiveWordId(null);
    setSelectedCaptionIds([]);
  };

  const removeActiveCaption = () => {
    if (!activeCaption) return;
    const index = captions.findIndex((caption) => caption.id === activeCaption.id);
    const result = deleteCaption(captions, activeCaption.id);
    applyCaptions(result.captions);
    const next = result.captions[Math.min(index, result.captions.length - 1)];
    setActiveCaptionId(next?.id || null);
    setActiveWordId(null);
  };

  const applyFind = () => {
    if (!find.find.trim()) {
      setFindMessage("Enter text to find.");
      return;
    }
    const result = findAndReplace(captions, find);
    if (!result.replacements) {
      setFindMessage("No matching words found.");
      return;
    }
    applyCaptions(result.captions);
    setFindMessage(`Replaced ${result.replacements} occurrence${result.replacements === 1 ? "" : "s"}.`);
  };

  const saveTitle = async () => {
    const next = titleDraft.trim();
    setRenaming(false);
    if (!next || next === project?.title) {
      setTitleDraft(project?.title || "");
      return;
    }
    try {
      await api.patch(`/api/projects/${projectId}`, { title: next });
      setProject((current) => ({ ...current, title: next }));
      setToast("Project renamed.");
    } catch (err) {
      setTitleDraft(project?.title || "");
      setToast(err.message || "Could not rename this project.");
    }
  };

  const handleShare = async () => {
    setShareBusy(true);
    setShareError("");
    setCopyMessage("");
    try {
      const data = await api.post(`/api/projects/${projectId}/share`, {
        expiresInDays: 7,
      });
      setShare(data.reviewLink);
      setShareOpen(true);
    } catch (err) {
      setShare(null);
      setShareError(err.message || "Could not create a review link.");
      setShareOpen(true);
    } finally {
      setShareBusy(false);
    }
  };

  const copyShareLink = async () => {
    if (!share?.url) return;
    try {
      await navigator.clipboard.writeText(share.url);
      setCopyMessage("Link copied to clipboard.");
    } catch {
      setCopyMessage("Copy failed — select the link and copy it manually.");
    }
  };

  const handleExport = async () => {
    if (dirty && !conflict) {
      const saved = await saveNow();
      if (!saved) {
        setToast("Save the transcript before exporting.");
        return;
      }
    }
    if (conflict) {
      setToast("Reload the transcript before exporting.");
      return;
    }
    navigate(`/app/projects/${projectId}/export`);
  };

  const updateStyle = useCallback((patch) => {
    recordEditorHistory();
    styleRevisionRef.current += 1;
    setStyle((current) => {
      const animationPatch = patch.effectId !== undefined ||
        patch.presetId !== undefined ||
        patch.effectLayers !== undefined;
      const next = resolveStyle(current.templateId, {
        ...current,
        ...patch,
        ...(animationPatch ? { renderer: "native" } : {}),
      });
      if (Array.isArray(patch.effectLayers)) {
        const layout = next.effectLayers?.find((layer) => layer.type === "layout");
        if (layout) {
          next.wordsPerLine = layout.wordsPerLine;
          next.maxLines = layout.maxLines;
        }
      } else if (patch.wordsPerLine !== undefined || patch.maxLines !== undefined) {
        const layers = next.effectLayers || getEffectPreset(next.presetId)?.layers;
        if (Array.isArray(layers)) {
          next.effectLayers = layers.map((layer) => layer.type === "layout"
            ? {
                ...layer,
                wordsPerLine: patch.wordsPerLine ?? layer.wordsPerLine,
                maxLines: patch.maxLines ?? layer.maxLines,
              }
            : layer
          );
        }
      }
      return next;
    });
    setStyleState("dirty");
    setDirty(true);
    setSaveState("dirty");
  }, [recordEditorHistory, setStyle, setSaveState]);

  const applyStyleAtScope = useCallback((patch) => {
    if (scope === "all") {
      updateStyle(patch);
      return;
    }
    if (scope === "word" && activeWord) {
      applyCaptions(captions.map((caption) => ({
        ...caption,
        words: caption.words.map((word) =>
          word.id === activeWord.id
            ? { ...word, styleOverride: { ...word.styleOverride, ...patch } }
            : word
        ),
      })));
      return;
    }
    if (scope === "template") {
      const active = activeWord || activeCaption?.words[0];
      const chunk = templateChunks.find((item) => item.wordIds.includes(active?.id));
      if (!chunk) {
        setToast("Select a word in the template chunk first.");
        return;
      }
      const wordIds = new Set(chunk.wordIds);
      applyCaptions(captions.map((caption) => ({
        ...caption,
        words: caption.words.map((word) => wordIds.has(word.id)
          ? { ...word, chunkStyleOverride: { ...word.chunkStyleOverride, ...patch } }
          : word),
      })));
      return;
    }
    if (scope === "line" && activeCaption) {
      applyCaptions(captions.map((caption) => caption.id === activeCaption.id
        ? {
            ...caption,
            lineOverrides: {
              ...(caption.lineOverrides || {}),
              [String(activeLineIndex)]: {
                ...(caption.lineOverrides?.[String(activeLineIndex)] || {}),
                ...patch,
              },
            },
          }
        : caption));
      return;
    }
    const targetIds = scope === "selected-lines"
      ? selectedCaptionIds.length ? selectedCaptionIds : [activeCaptionId].filter(Boolean)
      : [activeCaptionId].filter(Boolean);
    if (!targetIds.length) {
      setToast("Select a caption line before applying this scope.");
      return;
    }
    const targetSet = new Set(targetIds);
    applyCaptions(captions.map((caption) =>
      targetSet.has(caption.id)
        ? { ...caption, styleOverride: { ...caption.styleOverride, ...patch } }
        : caption
    ));
  }, [scope, activeWord, activeCaption, activeLineIndex, applyCaptions, captions, selectedCaptionIds, activeCaptionId, updateStyle, templateChunks]);
  applyStyleAtScopeRef.current = applyStyleAtScope;

  const applyToAllTemplateChunk = (sourceStyle) => {
    if (!activeCaption) {
      setToast("Select a caption group first.");
      return;
    }
    const active = activeWord || activeCaption.words[0];
    const chunk = templateChunks.find((item) => item.wordIds.includes(active?.id));
    if (!chunk) {
      setToast("Select a caption group first.");
      return;
    }
    const keys = [
      "fontFamily", "fontWeight", "fontSize", "uppercase", "italic", "letterSpacing", "lineHeight",
      "textColor", "activeColor", "activeTextColor", "boxColor", "boxEnabled", "background",
      "backgroundColor", "backgroundOpacity", "position", "offset", "positionX", "positionY",
      "rotation", "scale", "align", "effectId", "effectSettings",
    ];
    const patch = Object.fromEntries(keys
      .filter((key) => sourceStyle?.[key] !== undefined)
      .map((key) => [key, sourceStyle[key]]));
    const targetSet = new Set(chunk.wordIds);
    applyCaptions(captions.map((caption) => ({
      ...caption,
      words: caption.words.map((word) => targetSet.has(word.id)
        ? { ...word, chunkStyleOverride: { ...word.chunkStyleOverride, ...patch } }
        : word),
    })));
    setToast("Current group styling applied to this template chunk.");
  };

  const resetAll = () => {
    if (!window.confirm("Reset caption styles, word templates, layout ranges and overlays to the project default?")) return;
    const templateId = defaultTemplateIdRef.current;
    recordEditorHistory();
    styleRevisionRef.current += 1;
    setStyle(defaultStyleFor(templateId));
    setProject((current) => current ? { ...current, templateId } : current);
    setStyleState("dirty");
    setDirty(true);
    setSaveState("dirty");
    const resetCaptions = captions.map((caption) => {
      const { templateId: _templateId, styleOverride: _styleOverride, lineOverrides: _lineOverrides, ...rest } = caption;
      return {
        ...rest,
        words: caption.words.map((word) => ({
          ...word,
          emphasis: false,
          templateId: undefined,
          chunkWordsPerLine: undefined,
          chunkStyleOverride: undefined,
          layoutId: undefined,
          styleOverride: undefined,
        })),
      };
    });
    if (JSON.stringify(resetCaptions) !== JSON.stringify(captions)) applyCaptions(resetCaptions);
    setOverlays([]);
    setLayoutRanges([]);
    setSelectedWordIds([]);
    setRangeAnchorWordId(null);
    setTimelineTool("pointer");
    setToast("All caption customisations reset.");
  };

  const copyCaptionStyle = () => {
    const scopedStyle = scope === "word"
      ? activeWord?.styleOverride
      : scope === "template"
        ? activeWord?.chunkStyleOverride
        : scope === "line"
          ? activeCaption?.lineOverrides?.[String(activeLineIndex)]
          : activeCaption?.styleOverride;
    const visualStyle = {
      ...(style || {}),
      ...(scopedStyle || {}),
    };
    delete visualStyle.templateId;
    delete visualStyle.aspectRatio;
    delete visualStyle.renderer;
    delete visualStyle.customFontName;
    delete visualStyle.customFontFamily;
    delete visualStyle.customFontData;
    delete visualStyle.fontStack;
    setStyleClipboard(structuredClone(visualStyle));
    setToast("Caption style copied.");
  };

  const pasteCaptionStyle = () => {
    if (!styleClipboard) return;
    applyStyleAtScope(styleClipboard);
    setToast("Caption style pasted to the selected scope.");
  };

  const beginPreviewTransform = useCallback((event, caption, mode, wordId = null) => {
    if (event.button !== 0) return;
    if (scope === "word" && !wordId) {
      setToast("Switch to line or all scope to transform a caption in the preview.");
      event.preventDefault();
      return;
    }
    const captionNode = wordId ? event.currentTarget : event.currentTarget.closest("[data-caption-id]");
    if (!captionNode) return;
    const rect = captionNode.getBoundingClientRect();
    const activeWord = wordId ? caption.words.find((word) => word.id === wordId) : null;
    const effectiveStyle = wordId
      ? { ...style, ...(activeWord?.styleOverride || {}) }
      : scope === "all" ? style : { ...style, ...(caption.styleOverride || {}) };
    const startX = event.clientX;
    const startY = event.clientY;
    setActiveCaptionId(caption.id);
    if (wordId) {
      setActiveWordId(wordId);
      setScope("word");
    } else {
      setActiveWordId(null);
    }
    previewGestureRef.current = {
      captionId: caption.id,
      wordId,
      mode,
      startX,
      startY,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      width: Math.max(1, captionNode.offsetWidth),
      height: Math.max(1, captionNode.offsetHeight),
      startDistance: Math.hypot(startX - (rect.left + rect.width / 2), startY - (rect.top + rect.height / 2)),
      positionX: effectiveStyle.positionX || 0,
      positionY: effectiveStyle.positionY || 0,
      rotation: effectiveStyle.rotation || 0,
      scale: effectiveStyle.scale || 1,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  }, [scope, style, setActiveCaptionId, setActiveWordId, setScope]);

  const movePreviewTransform = useCallback((event) => {
    const gesture = previewGestureRef.current;
    if (!gesture) return;
    const next = calculateCaptionTransform(gesture, { x: event.clientX, y: event.clientY });
    if (next) setPreviewTransform({ captionId: gesture.captionId, wordId: gesture.wordId, style: next });
  }, []);

  const finishPreviewTransform = useCallback((event) => {
    const gesture = previewGestureRef.current;
    previewGestureRef.current = null;
    if (!gesture) return;
    const patch = calculateCaptionTransform(gesture, { x: event.clientX, y: event.clientY });
    setPreviewTransform(null);
    if (patch && (Math.abs(event.clientX - gesture.startX) > 1 || Math.abs(event.clientY - gesture.startY) > 1)) {
      applyStyleAtScopeRef.current?.(patch);
    }
  }, []);

  const cancelPreviewTransform = useCallback(() => {
    previewGestureRef.current = null;
    setPreviewTransform(null);
  }, []);

  const selectPreviewWord = useCallback((caption, word) => {
    setActiveCaptionId(caption.id);
    setActiveWordId(word.id);
    setSelectedWordIds([word.id]);
    setRangeAnchorWordId(word.id);
    setScope("word");
    seekToMs(word.startMs);
  }, [
    setActiveCaptionId,
    setActiveWordId,
    seekToMs,
    setSelectedWordIds,
    setRangeAnchorWordId,
    setScope,
  ]);

  const editorControls = useMemo(() => ({
    selectedCaptionId: activeCaptionId,
    selectedWordId: activeWordId,
    previewTransform,
    onPointerDown: beginPreviewTransform,
    onPointerMove: movePreviewTransform,
    onPointerUp: finishPreviewTransform,
    onPointerCancel: cancelPreviewTransform,
    onWordDoubleClick: selectPreviewWord,
  }), [
    activeCaptionId,
    activeWordId,
    previewTransform,
    beginPreviewTransform,
    movePreviewTransform,
    finishPreviewTransform,
    cancelPreviewTransform,
    selectPreviewWord,
  ]);
  const playerProps = useMemo(
    () => ({
      captions,
      style: style || {},
      videoSrc: video?.url || null,
      overlays,
      layoutRanges,
      durationMs,
      editorControls,
    }),
    [captions, style, video?.url, overlays, layoutRanges, durationMs, editorControls]
  );

  const applyPreset = (preset) => {
    const seed = Date.now() % 2147483647;
    updateStyle({
      presetId: preset.id,
      presetSeed: seed,
      effectLayers: structuredClone(preset.layers),
      effectId: "fade",
      effectSettings: { intensity: 1, speed: 1 },
    });
    setToast(`${preset.name} applied.`);
  };

  const remixPreset = () => {
    const preset = getEffectPreset(style?.presetId) || EFFECT_PRESETS.find((item) => item.available);
    if (!preset) {
      setToast("No available effect preset to remix.");
      return;
    }
    const seed = Date.now() % 2147483647;
    updateStyle({
      presetId: preset.id,
      presetSeed: seed,
      effectLayers: remixPresetLayers(style.effectLayers || preset.layers, seed),
    });
    setToast(`Remixed ${preset.name} · seed ${seed}.`);
  };

  const persistEditorPreferences = async (favorites, presets) => {
    if (!preferencesReady || preferencesSaving) return false;
    setPreferencesSaving(true);
    try {
      const saved = await api.put("/api/editor/preferences", {
        favorites,
        customPresets: presets,
      });
      setFavoritePresetIds(saved.favorites || []);
      setCustomPresets(saved.customPresets || []);
      return true;
    } catch (error) {
      setToast(`Could not save editor presets: ${error.message}`);
      return false;
    } finally {
      setPreferencesSaving(false);
    }
  };

  const saveAsPreset = async () => {
    if (!style?.presetId) {
      setToast("Apply an effect preset before saving a custom preset.");
      return;
    }
    const name = window.prompt("Name this preset");
    if (!name?.trim()) return;
    const next = [...customPresets, {
        id: `custom-${Date.now()}`,
        name: name.trim().slice(0, 60),
        style: { ...style },
        savedAt: new Date().toISOString(),
      }];
    if (await persistEditorPreferences(favoritePresetIds, next)) {
      setToast("Custom preset saved to your workspace.");
    }
  };

  const toggleFavorite = async (presetId) => {
    if (!preferencesReady || preferencesSaving) return;
    const next = favoritePresetIds.includes(presetId)
      ? favoritePresetIds.filter((id) => id !== presetId)
      : [...favoritePresetIds, presetId];
    if (await persistEditorPreferences(next, customPresets)) {
      setToast("Workspace favourites saved.");
    }
  };

  const resetScopedOverride = () => {
    if (scope === "word" && activeWord) {
      applyCaptions(captions.map((caption) => ({
        ...caption,
        words: caption.words.map((word) =>
          word.id === activeWord.id ? { ...word, styleOverride: undefined } : word
        ),
      })));
      return;
    }
    if (scope === "line" && activeCaption) {
      const lineOverrides = { ...(activeCaption.lineOverrides || {}) };
      delete lineOverrides[String(activeLineIndex)];
      applyCaptions(captions.map((caption) => caption.id === activeCaption.id
        ? { ...caption, lineOverrides }
        : caption));
      return;
    }
    if (scope === "template") {
      const active = activeWord || activeCaption?.words[0];
      const chunk = templateChunks.find((item) => item.wordIds.includes(active?.id));
      const ids = new Set(chunk?.wordIds || []);
      if (!ids.size) return;
      applyCaptions(captions.map((caption) => ({
        ...caption,
        words: caption.words.map((word) => ids.has(word.id)
          ? { ...word, chunkStyleOverride: undefined }
          : word),
      })));
      return;
    }
    const targetIds = scope === "selected-lines"
      ? selectedCaptionIds.length ? selectedCaptionIds : [activeCaptionId].filter(Boolean)
      : [activeCaptionId].filter(Boolean);
    const targetSet = new Set(targetIds);
    applyCaptions(captions.map((caption) =>
      targetSet.has(caption.id) ? { ...caption, styleOverride: undefined } : caption
    ));
  };

  const applyTemplate = (templateId) => {
    if (selectedWordIds.length && (timelineTool === "select" || timelineTool === "multi")) {
      if (timelineTool === "multi") {
        const selected = new Set(selectedWordIds);
        const next = captions.map((caption) => ({
          ...caption,
          words: caption.words.map((word) => selected.has(word.id)
            ? { ...word, templateId }
            : word),
        }));
        applyCaptions(next);
        setToast(`Applied ${CAPTION_TEMPLATES.find((item) => item.id === templateId)?.name || "template"} to selected words.`);
        return;
      }
      const result = assignTemplateToWordRange(captions, selectedWordIds, templateId);
      if (result.changed) {
        applyCaptions(result.captions);
        setToast(`Applied ${CAPTION_TEMPLATES.find((item) => item.id === templateId)?.name || "template"} to the selected words.`);
      } else {
        setToast("The selected words already use this template.");
      }
      return;
    }

    const resetCaptions = captions.map((caption) => {
      const { templateId: _templateId, styleOverride: _styleOverride, ...rest } = caption;
      return {
        ...rest,
        words: caption.words.map((word) => ({ ...word, styleOverride: undefined })),
      };
    });
    recordEditorHistory();
    if (JSON.stringify(resetCaptions) !== JSON.stringify(captions)) applyCaptions(resetCaptions);
    styleRevisionRef.current += 1;
    setStyle(defaultStyleFor(templateId));
    setProject((current) => current ? { ...current, templateId } : current);
    setStyleState("dirty");
    setDirty(true);
    setSaveState("dirty");
    setSelectedWordIds([]);
    setRangeAnchorWordId(null);
    setToast("Template applied to the full video.");
  };

  const ticks = useMemo(() => {
    const count = 6;
    const step = durationMs / (count - 1 || 1);
    return Array.from({ length: count }, (_, index) => formatTimecode(step * index));
  }, [durationMs]);

  const handleTrackClick = (event) => {
    if (scrubbingRef.current) return;
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    seekToMs(ratio * durationMs);
  };

  const seekFromTimelinePointer = (event) => {
    if (!scrubbingRef.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    seekToMs(ratio * durationMs);
  };

  const setWordEmphasis = (captionId, wordId, emphasis) => {
    applyCaptions(captions.map((caption) => caption.id !== captionId ? caption : ({
      ...caption,
      words: caption.words.map((word) => word.id === wordId ? { ...word, emphasis } : word),
    })));
  };

  const setChunkWordsOnScreen = (value) => {
    const active = activeWord || activeCaption?.words[0];
    if (!active) return;
    const chunk = templateChunks.find((item) => item.wordIds.includes(active.id));
    if (!chunk) return;
    const ids = new Set(chunk.wordIds);
    applyCaptions(captions.map((caption) => ({
      ...caption,
      words: caption.words.map((word) => ids.has(word.id)
        ? { ...word, chunkWordsPerLine: value }
        : word),
    })));
  };

  const applyLayoutRange = (layoutId) => {
    if (!activeCaption) return;
    const next = layoutRanges.filter((range) =>
      range.endMs <= activeCaption.startMs || range.startMs >= activeCaption.endMs
    );
    next.push({
      id: makeId("layout"),
      startMs: activeCaption.startMs,
      endMs: activeCaption.endMs,
      layoutId,
    });
    recordEditorHistory();
    setLayoutRanges(next);
    setDirty(true);
    setSaveState("dirty");
  };

  const createOverlay = (type, emoji = "") => {
    const startMs = Math.max(0, Math.min(currentMs, Math.max(0, durationMs - 100)));
    const endMs = Math.min(durationMs || startMs + 2000, startMs + 2000);
    const next = {
      id: makeId("overlay"),
      type,
      text: type === "text" ? "Your text" : "",
      emoji,
      license: "",
      startMs,
      endMs: Math.max(startMs + 100, endMs),
      x: 50,
      y: 50,
      scale: 1,
      rotation: 0,
      transition: "fade",
      colorMap: {},
      volume: 1,
      style: { fontFamily: style?.fontFamily || "Inter Tight", fontSize: style?.fontSize || 58, textColor: "#FFFFFF" },
    };
    applyOverlays([...overlays, next]);
  };

  const updateOverlay = (overlayId, patch) => {
    applyOverlays(overlays.map((overlay) => overlay.id === overlayId
      ? { ...overlay, ...patch }
      : overlay));
  };

  const removeOverlay = (overlayId) => {
    applyOverlays(overlays.filter((overlay) => overlay.id !== overlayId));
  };

  const renderTimelineLane = (lane) => {
    const laneActive = lane === "words" || lane === "templates" || lane === "captions"
      ? true
      : lane === "effects"
        ? Boolean(style?.presetId)
        : lane === "zooms"
          ? Boolean(style?.sceneEffects?.zoomOnKeyword)
          : lane === "stickers"
            ? Boolean(style?.sceneEffects?.stickers)
            : lane === "text" || lane === "emoji"
              ? overlays.some((overlay) => overlay.type === lane)
            : false;
    return (
      <div className={`timeline-lane ${laneActive ? "" : "inactive"}`} key={lane}>
        <span className="timeline-lane-label">{lane}</span>
        <div className="timeline-lane-content">
          {lane === "sound" && <span className="timeline-unavailable">No licensed audio assets</span>}
          {lane === "words" && timelineWords.map(({ caption, word }) => {
            const left = durationMs ? (word.startMs / durationMs) * 100 : 0;
            const width = durationMs ? Math.max(0.7, ((word.endMs - word.startMs) / durationMs) * 100) : 0;
            return (
              <button
                type="button"
                key={`word-${word.id}`}
                className={`timeline-clip words ${selectedWordIds.includes(word.id) ? "selected" : ""} ${word.id === activeWordId ? "active" : ""}`}
                style={{ left: `${left}%`, width: `${width}%` }}
                aria-label={`Word ${word.text} at ${formatTimecode(word.startMs)}`}
                title={`${word.text} · ${formatTimecode(word.startMs)}–${formatTimecode(word.endMs)} · drag to move/trim`}
                onPointerDown={(event) => beginWordGesture(event, caption, word)}
                onPointerUp={finishWordGesture}
                onPointerCancel={() => { wordDragRef.current = null; }}
                onClick={(event) => selectTimelineWord(caption, word, event)}
                onDoubleClick={(event) => {
                  event.stopPropagation();
                  setActiveCaptionId(caption.id);
                  setActiveWordId(word.id);
                  startEditing(caption, word);
                }}
              >
                <span className="timeline-trim-handle" data-trim-edge="left" />
                {word.text}
                <span className="timeline-trim-handle" data-trim-edge="right" />
              </button>
            );
          })}
          {lane === "templates" && templateChunks.map((chunk, index) => {
            const template = CAPTION_TEMPLATES.find((item) => item.id === chunk.templateId);
            const left = durationMs ? (chunk.startMs / durationMs) * 100 : 0;
            const width = durationMs ? Math.max(0.8, ((chunk.endMs - chunk.startMs) / durationMs) * 100) : 0;
            const selected = chunk.wordIds.some((wordId) => selectedWordIds.includes(wordId));
            return (
              <button
                type="button"
                key={`template-${index}-${chunk.startMs}`}
                className={`timeline-clip templates ${selected ? "selected" : ""}`}
                style={{ left: `${left}%`, width: `${width}%` }}
                aria-label={`${template?.name || "Caption"} template chunk`}
                title="Select all words in this template chunk"
                onClick={(event) => {
                  event.stopPropagation();
                  selectTemplateChunk(chunk);
                }}
              >
                {template?.name || "Caption"}
              </button>
            );
          })}
          {(lane === "text" || lane === "emoji") && overlays
            .filter((overlay) => overlay.type === lane)
            .map((overlay) => {
              const left = durationMs ? (overlay.startMs / durationMs) * 100 : 0;
              const width = durationMs
                ? Math.max(0.7, ((overlay.endMs - overlay.startMs) / durationMs) * 100)
                : 0;
              const title = lane === "emoji" ? overlay.emoji : overlay.text;
              return (
                <button
                  type="button"
                  key={overlay.id}
                  className={`timeline-clip ${lane}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  title={`${title || lane} · ${formatTimecode(overlay.startMs)}–${formatTimecode(overlay.endMs)}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    seekToMs(overlay.startMs);
                  }}
                >
                  {title || lane}
                </button>
              );
            })}
          {laneActive && captions.map((caption) => {
            if (lane !== "captions" && lane !== "effects" && lane !== "zooms" && lane !== "stickers") return null;
            const left = durationMs ? (caption.startMs / durationMs) * 100 : 0;
            const width = durationMs ? Math.max(0.8, ((caption.endMs - caption.startMs) / durationMs) * 100) : 0;
            return (
              <button
                type="button"
                key={`${lane}-${caption.id}`}
                className={`timeline-clip ${lane} ${caption.id === activeCaptionId ? "active" : ""}`}
                style={{ left: `${left}%`, width: `${width}%` }}
                title={lane === "captions" ? "Drag to move; drag an edge to trim" : `${lane} effect spans this caption`}
                onPointerDown={lane === "captions" ? (event) => beginClipGesture(event, caption) : undefined}
                onPointerUp={lane === "captions" ? finishClipGesture : undefined}
                onPointerCancel={() => { clipDragRef.current = null; }}
                onClick={(event) => {
                  event.stopPropagation();
                  selectCaption(caption);
                }}
              >
                {lane === "captions" ? (
                  <>
                    <span className="timeline-trim-handle" data-trim-edge="left" />
                    {caption.words[0]?.text || "Caption"}
                    <span className="timeline-trim-handle" data-trim-edge="right" />
                  </>
                ) : lane === "effects" ? style.presetId : lane === "zooms" ? "keyword zoom" : "sticker"}
              </button>
            );
          })}
          {lane === "effects" && !style?.presetId && <span className="timeline-unavailable">No preset applied</span>}
          {lane === "zooms" && !style?.sceneEffects?.zoomOnKeyword && <span className="timeline-unavailable">Off</span>}
          {lane === "stickers" && !style?.sceneEffects?.stickers && <span className="timeline-unavailable">Off</span>}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="editor-loading">
        <Loader2 size={28} className="spin" />
        <span>Opening the editor…</span>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="editor-loading">
        <CircleAlert size={28} />
        <span>{loadError}</span>
        <div className="editor-loading-actions">
          <Button variant="outline" onClick={() => navigate("/app")}>
            Back to studio
          </Button>
          <Button onClick={loadProject}>Try again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="editor">
      <header className="editor-topbar">
        <button type="button" onClick={() => navigate("/app")} aria-label="Back to studio">
          <ArrowLeft size={18} />
        </button>
        <div>
          {renaming ? (
            <input
              className="editor-title-input"
              value={titleDraft}
              autoFocus
              maxLength={120}
              onChange={(event) => setTitleDraft(event.target.value)}
              onBlur={saveTitle}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  saveTitle();
                }
                if (event.key === "Escape") {
                  setRenaming(false);
                  setTitleDraft(project?.title || "");
                }
              }}
            />
          ) : (
            <button type="button" className="editor-title" onClick={() => setRenaming(true)}>
              {project?.title || "Untitled project"}
            </button>
          )}
          <span className={saveState === "error" || conflict ? "sync-error" : ""}>
            {saveLabel({ conflict, dirty, saveState })}
            {styleState === "saving" ? " · Saving editor…" : ""}
          </span>
        </div>
        <div className="editor-actions">
          <button
            type="button"
            className="editor-history-button"
            title="Undo"
            aria-label="Undo"
            onClick={undo}
            disabled={!past.length}
          >
            <Undo2 size={16} />
          </button>
          <button
            type="button"
            className="editor-history-button"
            title="Redo"
            aria-label="Redo"
            onClick={redo}
            disabled={!future.length}
          >
            <Redo2 size={16} />
          </button>
          <label className="editor-aspect-control">
            <span>Aspect</span>
            <select
              aria-label="Caption aspect ratio"
              value={aspectRatio}
              onChange={(event) => updateStyle({ aspectRatio: event.target.value })}
            >
              <option value="portrait">9:16</option>
              <option value="landscape">16:9</option>
              <option value="square">1:1</option>
            </select>
          </label>
          <button
            type="button"
            className={`editor-preview-quality ${lowQualityPreview ? "active" : ""}`}
            onClick={() => setLowQualityPreview((value) => !value)}
            aria-pressed={lowQualityPreview}
          >
            Preview: {lowQualityPreview ? "Low" : "Full"}
          </button>
          <Button
            variant="outline"
            onClick={saveNow}
            loading={saveState === "saving"}
            disabled={conflict}
          >
            Save
          </Button>
          <Button variant="outline" onClick={handleShare} loading={shareBusy}>
            Share
          </Button>
          <Button onClick={handleExport}>
            Export <ArrowRight size={15} />
          </Button>
        </div>
      </header>

      <div className="editor-workspace">
        <aside className="transcript-panel">
          <div className="panel-head">
            <div>
              <span className="label">{leftTab === "Edit" ? "CAPTIONS" : leftTab}</span>
              <b>
                {leftTab === "Edit"
                  ? `${captions.length} captions · ${totalWords} words`
                  : leftTab === "Sounds"
                    ? "Licensed audio library"
                    : leftTab === "Brand"
                      ? "Workspace styles"
                      : leftTab === "Transitions"
                        ? `${TRANSITIONS.length} transitions`
                      : `${EFFECT_PRESETS.filter((preset) => preset.available).length} effect presets`}
              </b>
            </div>
            <div className="panel-head-actions">
              {leftTab === "Edit" ? (
                <button
                  type="button"
                  title="Find and replace"
                  aria-label="Find and replace"
                  onClick={() => setFindOpen(true)}
                >
                  <Search size={16} />
                </button>
              ) : null}
            </div>
          </div>

          <div className="editor-left-tabs" role="tablist" aria-label="Editor tools">
            {["Edit", "Templates", "Transitions", "Effects", "Background", "Overlays", "Stickers", "Sounds", "Brand"].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={leftTab === tab}
                className={leftTab === tab ? "active" : ""}
                onClick={() => setLeftTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {leftTab === "Edit" ? (
            <div className="editor-left-content">
          {conflict && (
            <div className="sync-banner">
              <CircleAlert size={15} />
              <span>{saveError || "This transcript changed in another tab."}</span>
              <button type="button" onClick={loadProject}>
                Reload
              </button>
            </div>
          )}
          {saveState === "error" && !conflict && (
            <div className="sync-banner">
              <CircleAlert size={15} />
              <span>{saveError}</span>
              <button type="button" onClick={saveNow}>
                Retry
              </button>
            </div>
          )}
          {transcriptProvider === "mock" && (
            <div className="transcript-warning" role="status">
              <CircleAlert size={15} />
              <span>
                These are sample captions from the mock speech provider; they were not
                transcribed from this video&apos;s audio.
              </span>
            </div>
          )}

          <div className="transcript-tools">
            <button
              type="button"
              className={`chip ${lowOnly ? "on" : ""}`}
              onClick={() => setLowOnly((value) => !value)}
            >
              <CircleAlert size={13} /> Low confidence ({lowCount})
            </button>
            <button type="button" onClick={groupSelectedCaptions} disabled={selectedCaptionIds.length < 2}>
              <Layers size={13} /> Merge selected lines ({selectedCaptionIds.length})
            </button>
            <span>{totalWords ? "Click a word to seek, click again to edit" : ""}</span>
          </div>

          <div className="editor-level-switch" role="group" aria-label="Editing level">
            <button type="button" className={scope === "word" ? "active" : ""}
              aria-pressed={scope === "word"} onClick={() => setScope("word")}>Word level</button>
            <button type="button" className={scope === "line" ? "active" : ""}
              aria-pressed={scope === "line"} onClick={() => {
                if (!activeWord && activeCaption?.words[0]) setActiveWordId(activeCaption.words[0].id);
                setScope("line");
              }}>Line level</button>
          </div>
          {scope === "line" && activeCaption ? (
            <div className="line-scope-controls">
              <label className="field">
                <span>Line being edited</span>
                <select
                  value={activeLineIndex}
                  onChange={(event) => {
                    const lineIndex = Number(event.target.value);
                    const wordsPerLine = Math.max(1, activeWord?.chunkWordsPerLine || style?.wordsPerLine || 1);
                    const word = activeCaption.words.find((_, index) =>
                      Math.floor(index / wordsPerLine) % Math.max(1, style?.maxLines || 1) === lineIndex
                    );
                    if (word) {
                      setActiveWordId(word.id);
                      setActiveCaptionId(activeCaption.id);
                    }
                  }}
                >
                  {Array.from({ length: Math.max(1, style?.maxLines || 1) }, (_, index) =>
                    <option key={index} value={index}>Line {index + 1}</option>
                  )}
                </select>
              </label>
              <div className="scope-hint">
                <span>Current scope: this line only</span>
                <button type="button" onClick={() => setScope("template")}>Whole template chunk</button>
              </div>
            </div>
          ) : null}

          {/* Always rendered, never mounted conditionally. A control that
              appears and disappears above the transcript changes the panel
              height, the transcript jumps under the pointer, and the second
              click of "click a word again to edit it" lands on the wrong
              element. The stepper is disabled with a reason until a word is
              selected. */}
          <label className="field words-on-screen-control">
            <span>Words on screen in this template chunk</span>
            <div className="stepper">
              <button type="button" aria-label="Show fewer words"
                disabled={!activeWord || (activeWord.chunkWordsPerLine || style?.wordsPerLine || 5) <= 1}
                title={activeWord ? undefined : "Select a word to change how many words it shares a line with"}
                onClick={() => setChunkWordsOnScreen(Math.max(1, (activeWord.chunkWordsPerLine || style?.wordsPerLine || 5) - 1))}>−</button>
              <output>{activeWord?.chunkWordsPerLine || style?.wordsPerLine || 5}</output>
              <button type="button" aria-label="Show more words"
                disabled={!activeWord || (activeWord.chunkWordsPerLine || style?.wordsPerLine || 5) >= 10}
                title={activeWord ? undefined : "Select a word to change how many words it shares a line with"}
                onClick={() => setChunkWordsOnScreen(Math.min(10, (activeWord.chunkWordsPerLine || style?.wordsPerLine || 5) + 1))}>+</button>
            </div>
          </label>

          {activeCaption && activeDynamicTemplate?.dynamicLayouts?.length ? (
            <label className="field layout-range-picker">
              <span>Layout for selected range</span>
              <select value={activeLayoutRange?.layoutId || "auto"}
                onChange={(event) => {
                  if (event.target.value !== "auto") applyLayoutRange(event.target.value);
                  else {
                    recordEditorHistory();
                    setLayoutRanges(layoutRanges.filter((range) =>
                      range.endMs <= activeCaption.startMs || range.startMs >= activeCaption.endMs
                    ));
                    setDirty(true);
                    setSaveState("dirty");
                  }
                }}>
                <option value="auto">Automatic layout cycle</option>
                {activeDynamicTemplate.dynamicLayouts.map((layout) =>
                  <option key={layout.id} value={layout.id}>{layout.name}</option>
                )}
              </select>
            </label>
          ) : null}

          {activeCaption && (
            <section className="highlighted-words" aria-label="Highlighted words">
              <span className="label">HIGHLIGHTED WORDS</span>
              <div>
                {activeCaption.words.map((word) => (
                  <label key={word.id}>
                    <input
                      type="checkbox"
                      checked={Boolean(word.emphasis)}
                      onChange={(event) => setWordEmphasis(activeCaption.id, word.id, event.target.checked)}
                    />
                    {word.text}
                  </label>
                ))}
              </div>
            </section>
          )}

          <div className="transcript-list">
            {captions.length === 0 ? (
              <div className="transcript-empty">
                <p>No transcript yet.</p>
                <span>Processing may still be running for this project.</span>
                <Button
                  variant="outline"
                  onClick={() => navigate(`/app/projects/${projectId}/processing`)}
                >
                  Check processing
                </Button>
              </div>
            ) : (
              captions.map((caption) => {
                const hasLow = caption.words.some(
                  (word) => Number(word.confidence) < LOW_CONFIDENCE
                );
                const dimmed = lowOnly && !hasLow;
                const selected = caption.id === activeCaptionId;
                const checked = selectedCaptionIds.includes(caption.id);
                return (
                  <div
                    key={caption.id}
                    className={`transcript-item ${selected ? "active" : ""} ${dimmed ? "dimmed" : ""}`}
                    onClick={(event) => {
                      if (event.shiftKey || event.metaKey || event.ctrlKey) {
                        setSelectedCaptionIds((current) =>
                          current.includes(caption.id)
                            ? current.filter((id) => id !== caption.id)
                            : [...current, caption.id]
                        );
                      }
                      selectCaption(caption);
                    }}
                  >
                    <div className="transcript-line">
                      <input
                        type="checkbox"
                        className="caption-select-checkbox"
                        checked={checked}
                        aria-label={`Select caption group at ${formatTimecode(caption.startMs)}`}
                        onClick={(event) => event.stopPropagation()}
                        onChange={() => setSelectedCaptionIds((current) =>
                          checked
                            ? current.filter((id) => id !== caption.id)
                            : [...current, caption.id]
                        )}
                      />
                      <button type="button" className="caption-time" onClick={() => selectCaption(caption)}>
                        {formatTimecode(caption.startMs)}
                      </button>
                      <p>
                        {caption.words.map((word) => {
                          const isEditing =
                            editing?.captionId === caption.id && editing?.wordId === word.id;
                          if (isEditing) {
                            return (
                              <input
                                key={word.id}
                                className="word-input"
                                value={editing.value}
                                autoFocus
                                style={{ width: `${Math.max(2, editing.value.length)}ch` }}
                                onChange={(event) =>
                                  setEditing((current) => ({
                                    ...current,
                                    value: event.target.value,
                                  }))
                                }
                                onBlur={commitWord}
                                onKeyDown={(event) => {
                                  if (event.key === "Enter") {
                                    event.preventDefault();
                                    commitWord();
                                  }
                                  if (event.key === "Escape") setEditing(null);
                                }}
                                onClick={(event) => event.stopPropagation()}
                              />
                            );
                          }
                          const isWordActive = word.id === activeWordId;
                          const isLow = Number(word.confidence) < LOW_CONFIDENCE;
                          return (
                            <button
                              key={word.id}
                              type="button"
                              className={`word-chip ${isWordActive ? "active" : ""} ${isLow ? "low" : ""}`}
                              title={isLow ? "Low-confidence word" : "Click to seek, click again to edit"}
                              onClick={(event) => {
                                event.stopPropagation();
                                selectWord(caption, word);
                              }}
                              onDoubleClick={(event) => {
                                event.stopPropagation();
                                startEditing(caption, word);
                              }}
                            >
                              {word.text}
                            </button>
                          );
                        })}
                      </p>
                      {hasLow && <CircleAlert size={14} />}
                    </div>

                    {selected && (
                      <div className="caption-actions" onClick={(event) => event.stopPropagation()}>
                        <button type="button" onClick={() => shiftCaption(caption, -100)}>
                          <Minus size={12} /> 0.1s
                        </button>
                        <button type="button" onClick={() => shiftCaption(caption, 100)}>
                          <Plus size={12} /> 0.1s
                        </button>
                        <button
                          type="button"
                          onClick={splitAtActiveWord}
                          disabled={activeWordIndex <= 0 || activeWordIndex >= caption.words.length - 1}
                        >
                          <Scissors size={12} /> Split
                        </button>
                        <button
                          type="button"
                          onClick={mergeWithNext}
                          disabled={
                            captions.findIndex((item) => item.id === caption.id) >=
                            captions.length - 1
                          }
                        >
                          <Layers size={12} /> Merge
                        </button>
                        <button
                          type="button"
                          className="danger"
                          aria-label="Delete selected caption"
                          onClick={removeActiveCaption}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
          <div className="doubt-note">
            <CircleAlert size={15} />
            <span>Dashed words fall below the confidence threshold. Review them before export.</span>
          </div>
            </div>
          ) : leftTab === "Overlays" ? (
            <div className="editor-left-content overlay-editor">
              <div className="overlay-actions">
                <Button variant="outline" onClick={() => createOverlay("text")}>+ Text</Button>
                <Button variant="outline" onClick={() => createOverlay("emoji", "✨")}>+ Emoji</Button>
              </div>
              <p className="scope-hint">Text and emoji overlays are persisted and rendered with the captions.</p>
              {overlays.map((overlay) => (
                <section className="overlay-card" key={overlay.id}>
                  <div className="overlay-card-heading">
                    <b>{overlay.type === "emoji" ? overlay.emoji || "Emoji" : overlay.type}</b>
                    <button type="button" className="danger" onClick={() => removeOverlay(overlay.id)}>Remove</button>
                  </div>
                  {overlay.type === "text" ? (
                    <>
                      <label className="field">
                        <span>Text</span>
                        <input value={overlay.text} maxLength={500}
                          onChange={(event) => updateOverlay(overlay.id, { text: event.target.value })} />
                      </label>
                      <label className="field">
                        <span>Colour</span>
                        <input type="color" value={overlay.style?.textColor || "#FFFFFF"}
                          onChange={(event) => updateOverlay(overlay.id, {
                            style: { ...overlay.style, textColor: event.target.value },
                          })} />
                      </label>
                    </>
                  ) : overlay.type === "emoji" ? (
                    <div className="emoji-picker" aria-label="Choose emoji">
                      {["✨", "🔥", "❤️", "⭐", "🎉", "💡", "🚀", "👏"].map((emoji) => (
                        <button type="button" key={emoji} aria-label={`Use ${emoji}`}
                          aria-pressed={overlay.emoji === emoji}
                          onClick={() => updateOverlay(overlay.id, { emoji })}>{emoji}</button>
                      ))}
                    </div>
                  ) : (
                    <p className="scope-hint">Sound upload requires a licensed asset; playback is not enabled.</p>
                  )}
                  <div className="control-row">
                    <label className="field"><span>Start (ms)</span>
                      <input type="number" min="0" value={overlay.startMs}
                        onChange={(event) => updateOverlay(overlay.id, {
                          startMs: Math.max(0, Math.min(Number(event.target.value) || 0, overlay.endMs - 100)),
                        })} />
                    </label>
                    <label className="field"><span>End (ms)</span>
                      <input type="number" min={overlay.startMs + 100} value={overlay.endMs}
                        onChange={(event) => updateOverlay(overlay.id, {
                          endMs: Math.max(overlay.startMs + 100, Number(event.target.value) || overlay.startMs + 100),
                        })} />
                    </label>
                  </div>
                  <div className="control-row">
                    <label className="field"><span>X (%)</span>
                      <input type="number" min="0" max="100" value={overlay.x}
                        onChange={(event) => updateOverlay(overlay.id, {
                          x: Math.min(100, Math.max(0, Number(event.target.value) || 0)),
                        })} />
                    </label>
                    <label className="field"><span>Y (%)</span>
                      <input type="number" min="0" max="100" value={overlay.y}
                        onChange={(event) => updateOverlay(overlay.id, {
                          y: Math.min(100, Math.max(0, Number(event.target.value) || 0)),
                        })} />
                    </label>
                  </div>
                  <label className="field"><span>Transition</span>
                    <select value={overlay.transition} onChange={(event) =>
                      updateOverlay(overlay.id, { transition: event.target.value })
                    }>
                      {["none", "fade", "slide", "wipe"].map((transition) =>
                        <option key={transition} value={transition}>{transition}</option>
                      )}
                    </select>
                  </label>
                </section>
              ))}
              {!overlays.length && <div className="transcript-empty">Add a text or emoji layer.</div>}
              <div className="scope-hint">Audio is not available until a licensed sound asset is supplied.</div>
            </div>
          ) : (
            <EffectLibrary
              tab={leftTab}
              style={style || defaultStyleFor("editorial")}
              captions={captions}
              favorites={favoritePresetIds}
              customPresets={customPresets}
              search={presetSearch}
              category={presetCategory}
              onSearch={setPresetSearch}
              onCategory={setPresetCategory}
              onToggleFavorite={toggleFavorite}
              onApplyPreset={applyPreset}
              onApplyTemplate={applyTemplate}
              onChangeStyle={updateStyle}
              onApplyTransition={updateStyle}
              onSavePreset={saveAsPreset}
              onRemix={remixPreset}
              preferencesReady={preferencesReady}
              preferencesSaving={preferencesSaving}
              clientId={project?.clientId || null}
            />
          )}
        </aside>

        <main className="video-stage">
          {video?.url ? (
            <div className="editor-player" style={{ aspectRatio: compositionSize.css }}>
              <Player
                ref={playerRef}
                component={CaptionComposition}
                inputProps={playerProps}
                durationInFrames={totalFrames}
                fps={FPS}
                initialFrame={1}
                compositionWidth={Math.round(compositionSize.width * previewScale)}
                compositionHeight={Math.round(compositionSize.height * previewScale)}
                controls={false}
                clickToPlay
                doubleClickToFullscreen
                spaceKeyToPlayOrPause={false}
                initiallyMuted={false}
                acknowledgeRemotionLicense
                style={{ width: "100%", height: "100%" }}
              />
              {style?.safeArea && style.safeArea !== "none" ? (
                <div className={`editor-safe-guide ${style.safeArea}`} aria-hidden />
              ) : null}
            </div>
          ) : (
            <div className="stage-empty">
              <CircleAlert size={22} />
              <b>No playable video</b>
              <span>The source file is missing or still being prepared.</span>
            </div>
          )}
          {playerError && <div className="stage-error">{playerError}</div>}
          <div className="playback">
            <span>{formatTimecode(currentMs, { withMs: true })}</span>
            <button
              type="button"
              onClick={() => playerRef.current?.toggle()}
              aria-label={playing ? "Pause preview" : "Play preview"}
            >
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <span>{formatTimecode(durationMs)}</span>
          </div>
        </main>

        <aside className="style-panel">
          <div className="panel-tabs">
            {["Style", "Position", "Motion"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <StylePanel
            tab={activeTab}
            style={{
              ...(style || defaultStyleFor("editorial")),
              ...(scope === "word"
                ? activeWord?.styleOverride || {}
                : scope === "template"
                  ? activeWord?.chunkStyleOverride || {}
                  : scope === "line"
                    ? activeCaption?.lineOverrides?.[String(activeLineIndex)] || {}
                    : scope === "all" ? {} : activeCaption?.styleOverride || {}),
            }}
            onChange={applyStyleAtScope}
            onTemplate={applyTemplate}
            state={styleState}
            error={styleError}
            scope={scope}
            onScope={setScope}
            onRemix={remixPreset}
            onSavePreset={saveAsPreset}
            preferencesReady={preferencesReady}
            preferencesSaving={preferencesSaving}
            hasScopeOverride={Boolean(
              scope === "word" ? activeWord?.styleOverride
                : scope === "template" ? activeWord?.chunkStyleOverride
                  : scope === "line" ? activeCaption?.lineOverrides?.[String(activeLineIndex)]
                    : activeCaption?.styleOverride
            )}
            onResetScope={resetScopedOverride}
            onApplyToAll={applyToAllTemplateChunk}
            onResetAll={resetAll}
          />
        </aside>
      </div>

      <div className="timeline">
        <div className="timeline-tools">
          <button
            type="button"
            className={snapEnabled ? "timeline-tool-active" : ""}
            title="Snap caption clips to nearby edges"
            aria-label="Snap to nearby caption edges"
            aria-pressed={snapEnabled}
            onClick={() => setSnapEnabled((enabled) => !enabled)}
          >
            Snap {snapEnabled ? "On" : "Off"}
          </button>
          <button
            type="button"
            title="Split at the selected word"
            aria-label="Split caption"
            onClick={splitAtActiveWord}
            disabled={!activeCaption || activeWordIndex <= 0 || activeWordIndex >= activeCaption.words.length - 1}
          >
            Split
          </button>
          <button
            type="button"
            title="Merge with the next caption"
            aria-label="Merge caption with next"
            onClick={mergeWithNext}
            disabled={captions.findIndex((caption) => caption.id === activeCaptionId) < 0 ||
              captions.findIndex((caption) => caption.id === activeCaptionId) >= captions.length - 1}
          >
            Merge
          </button>
          <button
            type="button"
            title="Merge selected caption lines into one caption group"
            onClick={groupSelectedCaptions}
            disabled={selectedCaptionIds.length < 2}
          >
            Merge selected lines
          </button>
          <button
            type="button"
            className={timelineTool === "select" ? "timeline-tool-active" : ""}
            aria-pressed={timelineTool === "select"}
            onClick={() => setTimelineTool(timelineTool === "select" ? "pointer" : "select")}
          >
            Select range
          </button>
          <button
            type="button"
            className={timelineTool === "multi" ? "timeline-tool-active" : ""}
            aria-pressed={timelineTool === "multi"}
            onClick={() => setTimelineTool(timelineTool === "multi" ? "pointer" : "multi")}
          >
            Multi-select
          </button>
          <button type="button" title="Copy style" onClick={copyCaptionStyle}>Copy style</button>
          <button
            type="button"
            title="Paste style to the selected scope"
            onClick={pasteCaptionStyle}
            disabled={!styleClipboard}
          >
            Paste style
          </button>
          <button
            type="button"
            title="Zoom in"
            aria-label="Zoom in"
            onClick={() => setZoom((value) => Math.min(MAX_ZOOM, value + 25))}
          >
            <Plus size={14} />
          </button>
          <span>{zoom}%</span>
          <button
            type="button"
            title="Zoom out"
            aria-label="Zoom out"
            onClick={() => setZoom((value) => Math.max(MIN_ZOOM, value - 25))}
          >
            <Minus size={14} />
          </button>
          <button type="button" onClick={() => setZoom(MIN_ZOOM)}>
            Fit
          </button>
        </div>
        <div className="timeline-scroll" ref={timelineScrollRef}>
          <div
            className="timeline-track"
            ref={trackRef}
            onClick={handleTrackClick}
            onPointerMove={seekFromTimelinePointer}
            onPointerUp={() => { scrubbingRef.current = false; }}
            onPointerCancel={() => { scrubbingRef.current = false; }}
            style={{ width: `${timelineTrackWidth}px`, minWidth: `${timelineTrackWidth}px` }}
          >
            <div className="ruler">
              {ticks.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
            <div className="timeline-lanes">
              {["words", "templates", "captions", "effects", "zooms", "stickers", "text", "emoji", "sound"].map(renderTimelineLane)}
            </div>
            <div
              className="playhead"
              style={{ left: `${totalFrames > 1 ? (currentFrame / totalFrames) * 100 : 0}%` }}
              onPointerDown={(event) => {
                scrubbingRef.current = true;
                event.currentTarget.setPointerCapture?.(event.pointerId);
                seekFromTimelinePointer(event);
              }}
              onClick={(event) => event.stopPropagation()}
              role="slider"
              aria-label="Timeline playhead"
              aria-valuemin={0}
              aria-valuemax={durationMs}
              aria-valuenow={currentMs}
              tabIndex={0}
            >
              <span />
            </div>
          </div>
        </div>
      </div>

      {findOpen && (
        <div className="modal-backdrop" onClick={() => setFindOpen(false)}>
          <div className="modal editorial-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setFindOpen(false)} aria-label="Close">
              <X size={18} />
            </button>
            <span className="label">FIND &amp; REPLACE</span>
            <h2>Fix words across the transcript.</h2>
            <div className="modal-form">
              <label className="field">
                <span>Find</span>
                <input
                  type="text"
                  value={find.find}
                  onChange={(event) => {
                    setFind({ ...find, find: event.target.value });
                    setFindMessage("");
                  }}
                  placeholder="e.g. subcript"
                />
              </label>
              <label className="field">
                <span>Replace with</span>
                <input
                  type="text"
                  value={find.replace}
                  onChange={(event) => setFind({ ...find, replace: event.target.value })}
                  placeholder="e.g. SUBSCRIPT"
                />
              </label>
              <div className="toggle-row">
                <span>Match case</span>
                <button
                  type="button"
                  className={`toggle ${find.caseSensitive ? "on" : ""}`}
                  onClick={() => setFind({ ...find, caseSensitive: !find.caseSensitive })}
                  aria-pressed={find.caseSensitive}
                >
                  <span />
                </button>
              </div>
              <div className="toggle-row">
                <span>Whole words only</span>
                <button
                  type="button"
                  className={`toggle ${find.wholeWord ? "on" : ""}`}
                  onClick={() => setFind({ ...find, wholeWord: !find.wholeWord })}
                  aria-pressed={find.wholeWord}
                >
                  <span />
                </button>
              </div>
              {find.find.trim() && (
                <p className="modal-hint">
                  {findWordMatches(captions, find.find, {
                    caseSensitive: find.caseSensitive,
                  }).length}{" "}
                  matching word(s)
                </p>
              )}
              {findMessage && <div className="modal-status">{findMessage}</div>}
              <div className="modal-actions">
                <Button variant="outline" onClick={() => setFindOpen(false)}>
                  Close
                </Button>
                <Button onClick={applyFind} disabled={!find.find.trim()}>
                  Replace all
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {shareOpen && (
        <div className="modal-backdrop" onClick={() => setShareOpen(false)}>
          <div className="modal editorial-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setShareOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <span className="label">CLIENT REVIEW</span>
            <h2>{share ? "Review link ready." : "Could not create the link."}</h2>
            {share ? (
              <>
                <p className="modal-hint">
                  Read-only review link · expires{" "}
                  {share.expiresAt ? new Date(share.expiresAt).toLocaleDateString() : "in 7 days"}
                  {share.emailStatus && share.emailStatus !== "not_sent"
                    ? ` · email ${share.emailStatus}`
                    : ""}
                </p>
                <div className="share-link-row">
                  <input readOnly value={share.url} onFocus={(event) => event.target.select()} />
                  <Button variant="outline" onClick={copyShareLink}>
                    <Copy size={14} /> Copy
                  </Button>
                </div>
                {copyMessage && <div className="modal-status">{copyMessage}</div>}
                <div className="modal-actions">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShareOpen(false);
                      window.open(share.url, "_blank", "noopener");
                    }}
                  >
                    <Link2 size={14} /> Open review page
                  </Button>
                  <Button onClick={() => setShareOpen(false)}>Done</Button>
                </div>
              </>
            ) : (
              <>
                <p className="modal-hint">{shareError}</p>
                <div className="modal-actions">
                  <Button variant="outline" onClick={() => setShareOpen(false)}>
                    Close
                  </Button>
                  <Button onClick={handleShare} loading={shareBusy}>
                    Try again
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="editor-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function previewCaption(captions) {
  const words = captions[0]?.words?.slice(0, 6) || [];
  const source = words.length
    ? words
    : ["Your", "words", "appear", "here"].map((text, index) => ({
        id: `preview-${index}`,
        text,
      }));
  const previewWords = source.map((word, index) => ({
    ...word,
    startMs: index * 480,
    endMs: index * 480 + 430,
  }));
  return [{
    id: "editor-preview",
    startMs: 0,
    endMs: previewWords[previewWords.length - 1].endMs,
    words: previewWords,
  }];
}

function EffectLibrary({
  tab,
  style,
  captions,
  favorites,
  customPresets,
  search,
  category,
  onSearch,
  onCategory,
  onToggleFavorite,
  onApplyPreset,
  onApplyTemplate,
  onChangeStyle,
  onApplyTransition,
  onSavePreset,
  onRemix,
  preferencesReady,
  preferencesSaving,
  clientId = null,
}) {
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [templateSearch, setTemplateSearch] = useState("");
  const [templateCategory, setTemplateCategory] = useState("Featured");
  const [showAllEffects, setShowAllEffects] = useState(false);
  const [savedStyles, setSavedStyles] = useState([]);
  const [brandName, setBrandName] = useState("");
  const [brandClientId, setBrandClientId] = useState(clientId || "");
  const [brandState, setBrandState] = useState("");
  const [brandBusy, setBrandBusy] = useState(false);
  const [clients, setClients] = useState([]);
  const [editingStyleId, setEditingStyleId] = useState(null);
  const sampleCaptions = useMemo(() => previewCaption(captions), [captions]);
  const sampleText = sampleCaptions[0].words.map((word) => word.text).join(" ");

  useEffect(() => {
    setBrandClientId(clientId || "");
  }, [clientId]);

  useEffect(() => {
    if (tab !== "Brand") return undefined;
    let active = true;
    api.get("/api/styles")
      .then((data) => {
        if (active) setSavedStyles(data.items || []);
      })
      .catch((error) => {
        if (active) setBrandState(error.message || "Could not load workspace styles.");
      });
    api.get("/api/clients")
      .then((data) => {
        if (active) setClients(data.items || []);
      })
      .catch(() => {
        if (active) setClients([]);
      });
    return () => {
      active = false;
    };
  }, [tab]);

  const saveBrandStyle = async () => {
    const name = brandName.trim();
    if (!name) {
      setBrandState("Enter a name before saving.");
      return;
    }
    setBrandBusy(true);
    setBrandState("");
    try {
      if (editingStyleId) {
        const result = await api.patch(`/api/styles/${editingStyleId}`, {
          name,
          clientId: brandClientId || null,
          settings: style,
          isBrandStyle: true,
        });
        setSavedStyles((current) =>
          current.map((item) => (item.id === editingStyleId ? result.style : item))
        );
        setBrandState("Brand style updated.");
      } else {
        const result = await api.post("/api/styles", {
          name,
          clientId: brandClientId || null,
          templateId: style.templateId,
          settings: style,
          isBrandStyle: true,
        });
        setSavedStyles((current) => [result.style, ...current]);
        setBrandState("Brand style saved to this workspace.");
      }
      setBrandName("");
      setEditingStyleId(null);
    } catch (error) {
      setBrandState(error.message || "Could not save this brand style.");
    } finally {
      setBrandBusy(false);
    }
  };

  const editBrandStyle = (saved) => {
    const savedStyle = { ...defaultStyleFor(saved.templateId), ...(saved.settings || {}) };
    setEditingStyleId(saved.id);
    setBrandName(saved.name || "");
    setBrandClientId(saved.clientId || "");
    setBrandState("");
    onChangeStyle(savedStyle);
  };

  const deleteBrandStyle = async (saved) => {
    setBrandBusy(true);
    setBrandState("");
    try {
      await api.delete(`/api/styles/${saved.id}`);
      setSavedStyles((current) => current.filter((item) => item.id !== saved.id));
      if (editingStyleId === saved.id) {
        setEditingStyleId(null);
        setBrandName("");
      }
      setBrandState(`"${saved.name}" deleted.`);
    } catch (error) {
      setBrandState(error.message || "Could not delete this brand style.");
    } finally {
      setBrandBusy(false);
    }
  };

  if (tab === "Stickers") {
    return (
      <div className="editor-library-content">
        <p className="library-intro">Frame-synced accents are rendered with the caption composition.</p>
        <div className="toggle-row">
          <span>Deterministic glyph accent</span>
          <button
            type="button"
            className={`toggle ${style.sceneEffects?.stickers ? "on" : ""}`}
            onClick={() => onChangeStyle({
              sceneEffects: { ...style.sceneEffects, stickers: !style.sceneEffects?.stickers },
            })}
            aria-pressed={Boolean(style.sceneEffects?.stickers)}
            aria-label="Toggle the deterministic glyph accent"
          >
            <span />
          </button>
        </div>
        <p className="library-note">No external sticker assets are bundled; this control toggles the built-in geometric glyph accent.</p>
      </div>
    );
  }

  if (tab === "Sounds") {
    return (
      <div className="editor-library-content">
        <span className="tag">UNAVAILABLE</span>
        <h3>Sound effects are disabled</h3>
        <p className="library-note">No licence-verified sound assets are bundled. Word-synced audio is not simulated.</p>
      </div>
    );
  }

  if (tab === "Transitions") {
    return (
      <div className="editor-library-content">
        <p className="library-intro">Four distinct caption entrances. The examples below show the visual difference; each choice is used by preview and export.</p>
        <div className="editor-template-list">
          {TRANSITIONS.map((transition) => {
            const selected = style.sceneEffects?.transition === transition.id;
            return (
              <article className="editor-template-card" key={transition.id}>
                <div
                  className={`transition-demo transition-demo-${transition.id}`}
                  role="img"
                  aria-label={`${transition.label} transition example`}
                >
                  {transition.id === "none" ? (
                    <>
                      <span>NOW</span><span className="transition-demo-cut" />
                      <span>NEXT</span>
                    </>
                  ) : (
                    <>
                      <span className="transition-demo-word">CAPTION</span>
                      {transition.id === "slide" && <span className="transition-demo-arrow" aria-hidden="true">↑</span>}
                    </>
                  )}
                </div>
                <div className="editor-template-meta">
                  <div><b>{transition.label}</b><small>{selected ? "Applied" : "Transition"}</small></div>
                  <div className="editor-card-actions">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onApplyTransition({
                        sceneEffects: { ...style.sceneEffects, transition: transition.id },
                      })}
                    >
                      {selected ? "Applied" : "Apply"}
                    </button>
                  </div>
                </div>
                <p>{transition.id === "none" ? "No transition between caption groups." : `${transition.label} transition between caption groups.`}</p>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  if (tab === "Background") {
    const backgrounds = [
      { id: "original", label: "None · original footage" },
      { id: "green", label: "Green screen" },
      { id: "blue", label: "Blue screen" },
      { id: "black", label: "Black screen" },
      { id: "transparent", label: "Transparent preview" },
    ];
    return (
      <div className="editor-library-content">
        <p className="library-intro">Set the composition background. Transparent output is available through the overlay export format.</p>
        <div className="background-options" role="group" aria-label="Editor background">
          {backgrounds.map((background) => (
            <button
              type="button"
              key={background.id}
              aria-pressed={(style.canvasBackground || "original") === background.id}
              className={(style.canvasBackground || "original") === background.id ? "selected" : ""}
              onClick={() => onChangeStyle({ canvasBackground: background.id })}
            >
              <span className={`background-swatch ${background.id}`} aria-hidden />
              {background.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (tab === "Brand") {
    return (
      <div className="editor-library-content">
        <label className="field">
          <span>
            {editingStyleId ? "Update the selected brand style" : "Save current style as a brand style"}
          </span>
          <input
            value={brandName}
            maxLength={80}
            onChange={(event) => setBrandName(event.target.value)}
            placeholder="e.g. Studio captions"
          />
        </label>
        <label className="field">
          <span>Client <small>OPTIONAL</small></span>
          <select value={brandClientId} onChange={(event) => setBrandClientId(event.target.value)}>
            <option value="">Workspace style (no client)</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </label>
        <div className="library-toolbar-actions">
          <Button onClick={saveBrandStyle} loading={brandBusy} disabled={!brandName.trim()}>
            {editingStyleId ? "Update brand style" : "Save brand style"}
          </Button>
          {editingStyleId ? (
            <button
              type="button"
              onClick={() => {
                setEditingStyleId(null);
                setBrandName("");
                setBrandState("");
              }}
            >
              Cancel
            </button>
          ) : null}
        </div>
        {brandState && <p className="library-note" role="status">{brandState}</p>}
        <div className="library-list">
          {savedStyles.map((saved) => {
              const savedStyle = { ...defaultStyleFor(saved.templateId), ...(saved.settings || {}) };
              const preset = getEffectPreset(savedStyle.presetId);
              const clientName = clients.find((item) => item.id === saved.clientId)?.name;
              return (
                <article className="editor-effect-card" key={saved.id}>
                  <LiveEffectPreview
                    className="editor-effect-preview"
                    captions={sampleCaptions}
                    style={savedStyle}
                    placeholderText={sampleText}
                    label={saved.name}
                    available={preset?.available ?? true}
                  />
                  <div className="editor-effect-meta">
                    <div>
                      <b>{saved.name}</b>
                      <small>
                        {saved.isBrandStyle ? "Brand style" : "Saved style"}
                        {clientName ? ` · ${clientName}` : ""}
                      </small>
                    </div>
                  </div>
                  <div className="editor-card-actions">
                    <button type="button" onClick={() => onChangeStyle(savedStyle)}>Apply style</button>
                    <button type="button" onClick={() => editBrandStyle(saved)}>Edit</button>
                    <button type="button" onClick={() => deleteBrandStyle(saved)}>Delete</button>
                  </div>
                </article>
              );
          })}
          {!savedStyles.length && !brandState && <p className="library-note">No saved workspace styles yet.</p>}
        </div>
      </div>
    );
  }

  if (tab === "Templates") {
    const categories = [...new Set(CAPTION_TEMPLATES.map((template) => template.category))].sort();
    const hasTemplateSearch = Boolean(templateSearch.trim());
    const visibleTemplates = CAPTION_TEMPLATES.filter((template) =>
      (
        templateCategory === "All" ||
        (templateCategory === "Featured"
          ? hasTemplateSearch || FEATURED_TEMPLATE_IDS.has(template.id)
          : template.category === templateCategory)
      ) &&
      `${template.name} ${template.description} ${template.id}`
        .toLowerCase()
        .includes(templateSearch.trim().toLowerCase())
    );
    return (
      <div className="editor-library-content">
        <p className="library-intro">
          Showing {visibleTemplates.length} of {CAPTION_TEMPLATES.length} templates. Featured styles are curated to avoid near-duplicates; choose a category or search to browse the full library.
        </p>
        <div className="library-toolbar">
          <label className="field">
            <span>Search templates</span>
            <input
              value={templateSearch}
              onChange={(event) => setTemplateSearch(event.target.value)}
              placeholder="Search styles and effects"
            />
          </label>
          <label className="field">
            <span>Template category</span>
            <select value={templateCategory} onChange={(event) => setTemplateCategory(event.target.value)}>
              <option value="Featured">Featured</option>
              <option value="All">All templates</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="editor-template-list">
          {visibleTemplates.map((template) => {
            return (
              <article className="editor-template-card" key={template.id}>
                <LiveEffectPreview
                  className="editor-template-preview"
                  captions={sampleCaptions}
                  style={template.defaults}
                  placeholderText={sampleText}
                  label={template.name}
                />
                <div className="editor-template-meta">
                  <div><b>{template.name}</b><small>{template.category}</small></div>
                  <div className="editor-card-actions">
                    <button type="button" onClick={() => onApplyTemplate(template.id)}>Apply</button>
                  </div>
                </div>
                <p>{template.description}</p>
              </article>
            );
          })}
          {!visibleTemplates.length && <p className="library-note">No templates match this search.</p>}
        </div>
      </div>
    );
  }

  const filteredPresets = EFFECT_PRESETS.filter((preset) => (
    preset.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || preset.category === category) &&
    (!favoriteOnly || favorites.includes(preset.id))
  ));
  const featuredMode = !showAllEffects && !search.trim() && category === "All" && !favoriteOnly;
  const visiblePresets = featuredMode
    ? filteredPresets.filter((preset) => FEATURED_PRESET_IDS.has(preset.id))
    : filteredPresets;

  return (
    <div className="editor-library-content">
      <div className="library-toolbar">
        <label className="field">
          <span>Search effects</span>
          <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search presets" />
        </label>
        <div className="seg-group library-categories">
          {["All", ...EFFECT_PRESET_CATEGORIES].map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "on" : ""}
              onClick={() => onCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="library-toolbar-actions">
          <button type="button" onClick={() => setShowAllEffects((value) => !value)}>
            {showAllEffects ? "Show featured effects" : `Browse all ${EFFECT_PRESETS.length} effects`}
          </button>
          <button type="button" className={favoriteOnly ? "active" : ""} onClick={() => setFavoriteOnly((value) => !value)}>
            {favoriteOnly ? "Showing favourites" : "Favourites"}
          </button>
          <button type="button" onClick={onRemix} disabled={!getEffectPreset(style.presetId)?.available}>Remix layers</button>
          <button type="button" onClick={onSavePreset} disabled={!preferencesReady || preferencesSaving}>
            {preferencesSaving ? "Saving preset…" : "Save as preset"}
          </button>
        </div>
      </div>
      <p className="library-note">
        {featuredMode
          ? `Showing ${visiblePresets.length} distinct featured effects. Browse the full library or filter by category.`
          : `Showing ${visiblePresets.length} matching effects.`}
      </p>
      <div className="editor-effect-list">
        {customPresets.map((custom) => {
          const customPreset = getEffectPreset(custom.style?.presetId);
          return (
            <article className="editor-effect-card" key={custom.id}>
              <LiveEffectPreview
                className="editor-effect-preview"
                captions={sampleCaptions}
                style={custom.style || {}}
                placeholderText={sampleText}
                label={custom.name}
                available={customPreset?.available ?? true}
              />
              <div className="editor-effect-meta"><b>{custom.name}</b><small>Saved to workspace</small></div>
              <div className="editor-card-actions">
                <button type="button" onClick={() => onChangeStyle(custom.style)}>Apply custom style</button>
              </div>
            </article>
          );
        })}
        {visiblePresets.map((preset) => {
          const previewStyle = {
            ...style,
            presetId: preset.id,
            presetSeed: 17,
            effectLayers: preset.layers,
            effectId: "fade",
          };
          return (
            <article className={`editor-effect-card ${preset.id === style.presetId ? "selected" : ""}`} key={preset.id}>
              <LiveEffectPreview
                className="editor-effect-preview"
                captions={sampleCaptions}
                style={previewStyle}
                placeholderText={sampleText}
                label={preset.name}
                available={preset.available}
              >
                {!preset.available && <b className="unavailable-overlay">Unavailable</b>}
              </LiveEffectPreview>
              <div className="editor-effect-meta">
                <div><b>{preset.name}</b><small>{preset.category}</small></div>
                <button
                  type="button"
                  className={`favorite-button ${favorites.includes(preset.id) ? "active" : ""}`}
                  aria-label={`${favorites.includes(preset.id) ? "Remove" : "Add"} ${preset.name} ${favorites.includes(preset.id) ? "from" : "to"} favourites`}
                  onClick={() => onToggleFavorite(preset.id)}
                  disabled={!preferencesReady || preferencesSaving}
                >
                  {favorites.includes(preset.id) ? "★" : "☆"}
                </button>
              </div>
              <p>{preset.description}</p>
              {preset.unavailableReason && <small className="library-note">{preset.unavailableReason}</small>}
              <div className="editor-card-actions">
                <button type="button" onClick={() => onApplyPreset(preset)} disabled={!preset.available}>Apply</button>
              </div>
            </article>
          );
        })}
        {!visiblePresets.length && <p className="library-note">No effects match these filters.</p>}
      </div>
    </div>
  );
}

function StylePanel({
  tab,
  style,
  onChange,
  onTemplate,
  state,
  error,
  scope,
  onScope,
  onRemix,
  onSavePreset,
  preferencesReady,
  preferencesSaving,
  hasScopeOverride,
  onResetScope,
  onApplyToAll,
  onResetAll,
}) {
  const [fontError, setFontError] = useState("");
  const customFont = style.customFontData && style.customFontFamily
    ? { family: style.customFontFamily, label: style.customFontName || style.customFontFamily }
    : null;
  const font = CAPTION_FONTS.find((item) => item.family === style.fontFamily) || CAPTION_FONTS[0];
  const weights = customFont && style.fontFamily === customFont.family ? [400, 600, 700] : font.weights;
  const preset = getEffectPreset(style.presetId);
  const layers = style.effectLayers || preset?.layers || [];
  const layoutLayer = layers.find((layer) => layer.type === "layout");
  const textLayer = layers.find((layer) => layer.type === "text");
  const animationLayer = layers.find((layer) => layer.type === "animation");
  const backdropLayer = layers.find((layer) => layer.type === "backdrop");
  const extraLayer = layers.find((layer) => layer.type === "extra");
  const videoLayer = layers.find((layer) => layer.type === "video");

  const updateLayer = (type, patch) => {
    if (!layers.length) return;
    onChange({
      effectLayers: layers.map((layer) => layer.type === type ? { ...layer, ...patch } : layer),
    });
  };

  const setFont = (family) => {
    if (customFont && family === customFont.family) {
      onChange({ fontFamily: family });
      return;
    }
    const next = CAPTION_FONTS.find((item) => item.family === family) || CAPTION_FONTS[0];
    const weight = next.weights.includes(style.fontWeight)
      ? style.fontWeight
      : next.weights[next.weights.length - 1];
    onChange({ fontFamily: family, fontWeight: weight });
  };

  const handleFontFile = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    setFontError("");
    if (!file) return;
    if (!/\.(woff2?|ttf|otf)$/i.test(file.name)) {
      setFontError("Use a WOFF2, WOFF, TTF or OTF font file.");
      return;
    }
    if (file.size > 2_000_000) {
      setFontError("Fonts must be smaller than 2 MB so they can travel with the project.");
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setFontError("That file could not be read.");
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (!/^data:[^;,]*;base64,(d09GMg|d09GRg|T1RUTw|AAEAAA|dHJ1ZQ)/.test(dataUrl)) {
        setFontError("That file is not a valid font.");
        return;
      }
      const baseName = file.name.replace(/\.[^.]+$/, "");
      const family = `Custom ${baseName.replace(/[^\w -]/g, "").trim().slice(0, 40) || "Font"}`;
      onChange({
        customFontName: file.name,
        customFontFamily: family,
        customFontData: dataUrl,
        fontFamily: family,
      });
    };
    reader.readAsDataURL(file);
  };

  const clearCustomFont = () => {
    setFontError("");
    onChange({
      customFontName: "",
      customFontFamily: "",
      customFontData: "",
      fontFamily: "Inter Tight",
      fontWeight: 600,
    });
  };

  const setScene = (id, value) => {
    onChange({ sceneEffects: { ...style.sceneEffects, [id]: value } });
  };

  return (
    <div className="style-controls">
      {state === "error" && <div className="style-error">{error}</div>}
      <label className="field scope-field">
        <span>Apply changes to</span>
        <div className="select-wrap">
          <select value={scope} onChange={(event) => onScope(event.target.value)}>
            <option value="word">Selected word</option>
            <option value="line">Selected line</option>
            <option value="selected-lines">Selected lines</option>
            <option value="template">Template chunk</option>
            <option value="all">All captions</option>
          </select>
          <ChevronDown size={14} />
        </div>
      </label>
      {scope !== "all" ? (
        <div className="scope-hint">
          <span>
            {scope === "selected-lines"
              ? "Use the caption checkboxes to select several lines."
              : scope === "template"
                ? "This applies to adjacent captions using the active template."
                : "This override is saved with the transcript."}
          </span>
          {hasScopeOverride && <button type="button" onClick={onResetScope}>Reset override</button>}
        </div>
      ) : null}
      <div className="scope-hint">
        <button type="button" onClick={() => onApplyToAll(style)}>Apply current style to template chunk</button>
        <button type="button" onClick={onResetAll}>Reset all customisations</button>
      </div>
      {tab === "Style" && (
        <>
          <label className="field">
            <span>Template</span>
            <div className="select-wrap">
              <select value={style.templateId} onChange={(event) => onTemplate(event.target.value)}>
                {CAPTION_TEMPLATES.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name} {template.number}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          <div className="control-row">
            <label className="field">
              <span>Font</span>
              <div className="select-wrap">
                <select value={style.fontFamily} onChange={(event) => setFont(event.target.value)}>
                  {customFont ? <option value={customFont.family}>{customFont.label}</option> : null}
                  {CAPTION_FONTS.map((item) => (
                    <option key={item.id} value={item.family}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </div>
            </label>
            <label className="field">
              <span>Weight</span>
              <div className="select-wrap">
                <select
                  value={style.fontWeight}
                  onChange={(event) => onChange({ fontWeight: Number(event.target.value) })}
                >
                  {weights.map((weight) => (
                    <option key={weight} value={weight}>
                      {weight}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </div>
            </label>
          </div>
          <label className="field custom-font-upload">
            <span>Custom font upload</span>
            <input type="file" accept=".woff,.woff2,.ttf,.otf" onChange={handleFontFile} />
            {customFont ? (
              <div className="custom-font-active">
                <span>{customFont.label}</span>
                <button type="button" onClick={clearCustomFont}>Remove</button>
              </div>
            ) : (
              <small>WOFF2, WOFF, TTF or OTF · up to 2 MB. Saved with the project and used in exports.</small>
            )}
            {fontError ? <small className="field-error" role="alert">{fontError}</small> : null}
          </label>
          <label className="field">
            <span>
              Size <b>{style.fontSize} px</b>
            </span>
            <input
              type="range"
              min="24"
              max="100"
              value={style.fontSize}
              onChange={(event) => onChange({ fontSize: Number(event.target.value) })}
            />
          </label>
          <label className="field">
            <span>
              Line height <b>{style.lineHeight.toFixed(2)}</b>
            </span>
            <input
              type="range"
              min="80"
              max="180"
              value={Math.round(style.lineHeight * 100)}
              onChange={(event) => onChange({ lineHeight: Number(event.target.value) / 100 })}
            />
          </label>
          <label className="field">
            <span>
              Letter spacing <b>{style.letterSpacing.toFixed(2)} em</b>
            </span>
            <input
              type="range"
              min="-8"
              max="20"
              value={Math.round(style.letterSpacing * 100)}
              onChange={(event) => onChange({ letterSpacing: Number(event.target.value) / 100 })}
            />
          </label>
          <div className="control-row">
            <label className="field">
              <span>Words per line</span>
              <input
                type="number"
                min="1"
                max="10"
                value={style.wordsPerLine}
                onChange={(event) => onChange({ wordsPerLine: Math.min(10, Math.max(1, Number(event.target.value) || 1)) })}
              />
            </label>
            <label className="field">
              <span>Max lines</span>
              <input
                type="number"
                min="1"
                max="4"
                value={style.maxLines}
                onChange={(event) => onChange({ maxLines: Math.min(4, Math.max(1, Number(event.target.value) || 1)) })}
              />
            </label>
          </div>
          <div className="control-row">
            <label className="field">
              <span>Text colour</span>
              <input
                type="color"
                value={style.textColor}
                onChange={(event) => onChange({ textColor: event.target.value })}
              />
            </label>
            <label className="field">
              <span>Active colour</span>
              <input
                type="color"
                value={style.activeColor}
                onChange={(event) => onChange({ activeColor: event.target.value })}
              />
            </label>
          </div>
          <label className="field">
            <span>Text opacity <b>{Math.round(style.textOpacity * 100)}%</b></span>
            <input type="range" min="0" max="1" step="0.01" value={style.textOpacity} onChange={(event) => onChange({ textOpacity: Number(event.target.value) })} />
          </label>
          <label className="field">
            <span>Blend mode</span>
            <div className="select-wrap">
              <select value={style.blendMode} onChange={(event) => onChange({ blendMode: event.target.value })}>
                {["normal", "screen", "multiply", "overlay", "difference", "lighten"].map((mode) => <option key={mode}>{mode}</option>)}
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          <div className="stroke-layer-list">
            <div className="stroke-layer-heading">
              <span className="label">STROKE LAYERS</span>
              <button
                type="button"
                onClick={() => onChange({ strokeLayers: [...(style.strokeLayers || []), { width: 2, color: style.strokeColor }].slice(0, 4) })}
                disabled={(style.strokeLayers || []).length >= 4}
              >
                Add stroke
              </button>
            </div>
            {(style.strokeLayers || []).map((stroke, index) => (
              <div className="control-row" key={`stroke-${index}`}>
                <label className="field">
                  <span>Stroke {index + 1} · {stroke.width}px</span>
                  <input
                    type="range"
                    min="0"
                    max="12"
                    value={stroke.width}
                    onChange={(event) => onChange({
                      strokeLayers: style.strokeLayers.map((item, current) => current === index ? { ...item, width: Number(event.target.value) } : item),
                    })}
                  />
                </label>
                <label className="field">
                  <span>Colour</span>
                  <input
                    type="color"
                    value={stroke.color}
                    onChange={(event) => onChange({
                      strokeLayers: style.strokeLayers.map((item, current) => current === index ? { ...item, color: event.target.value } : item),
                    })}
                  />
                </label>
              </div>
            ))}
          </div>
          {textLayer ? (
            <div className="preset-layer-editor">
              <span className="label">PRESET TEXT LAYER</span>
              <label className="field">
                <span>Fill</span>
                <select value={textLayer.fill} onChange={(event) => updateLayer("text", { fill: event.target.value })}>
                  {["solid", "gradient", "foil", "chrome", "liquid"].map((fill) => <option key={fill}>{fill}</option>)}
                </select>
              </label>
              <div className="control-row">
                <label className="field"><span>Preset fill</span><input type="color" value={textLayer.color} onChange={(event) => updateLayer("text", { color: event.target.value })} /></label>
                <label className="field"><span>Preset active</span><input type="color" value={textLayer.activeColor} onChange={(event) => updateLayer("text", { activeColor: event.target.value })} /></label>
              </div>
              <label className="field">
                <span>Stroke width <b>{textLayer.strokeWidth}px</b></span>
                <input type="range" min="0" max="12" value={textLayer.strokeWidth} onChange={(event) => updateLayer("text", { strokeWidth: Number(event.target.value) })} />
              </label>
              <label className="field">
                <span>Glow <b>{textLayer.glow}px</b></span>
                <input type="range" min="0" max="48" value={textLayer.glow} onChange={(event) => updateLayer("text", { glow: Number(event.target.value) })} />
              </label>
              <label className="field">
                <span>Text shadow <b>{textLayer.shadow}px</b></span>
                <input type="range" min="0" max="40" value={textLayer.shadow} onChange={(event) => updateLayer("text", { shadow: Number(event.target.value) })} />
              </label>
              <label className="field">
                <span>Extrusion <b>{textLayer.extrusion}px</b></span>
                <input type="range" min="0" max="10" value={textLayer.extrusion} onChange={(event) => updateLayer("text", { extrusion: Number(event.target.value) })} />
              </label>
              <div className="stroke-layer-list">
                <div className="stroke-layer-heading">
                  <span className="label">PRESET STROKES</span>
                  <button
                    type="button"
                    onClick={() => updateLayer("text", {
                      strokes: [...(textLayer.strokes || []), { width: 2, color: textLayer.strokeColor }].slice(0, 4),
                    })}
                    disabled={(textLayer.strokes || []).length >= 4}
                  >
                    Add stroke
                  </button>
                </div>
                {(textLayer.strokes || []).map((stroke, index) => (
                  <div className="control-row" key={`preset-stroke-${index}`}>
                    <label className="field">
                      <span>Layer {index + 1} · {stroke.width}px</span>
                      <input
                        type="range"
                        min="0"
                        max="12"
                        value={stroke.width}
                        onChange={(event) => updateLayer("text", {
                          strokes: textLayer.strokes.map((item, current) => current === index
                            ? { ...item, width: Number(event.target.value) }
                            : item),
                        })}
                      />
                    </label>
                    <label className="field">
                      <span>Colour</span>
                      <input
                        type="color"
                        value={stroke.color}
                        onChange={(event) => updateLayer("text", {
                          strokes: textLayer.strokes.map((item, current) => current === index
                            ? { ...item, color: event.target.value }
                            : item),
                        })}
                      />
                    </label>
                    <button
                      type="button"
                      aria-label={`Remove preset stroke ${index + 1}`}
                      onClick={() => updateLayer("text", {
                        strokes: textLayer.strokes.filter((_, current) => current !== index),
                      })}
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          <div className="toggle-row">
            <span>Uppercase</span>
            <button
              type="button"
              className={`toggle ${style.uppercase ? "on" : ""}`}
              onClick={() => onChange({ uppercase: !style.uppercase })}
              aria-pressed={style.uppercase}
            >
              <span />
            </button>
          </div>
          <div className="toggle-row">
            <span>Italic</span>
            <button
              type="button"
              className={`toggle ${style.italic ? "on" : ""}`}
              onClick={() => onChange({ italic: !style.italic })}
              aria-pressed={style.italic}
            >
              <span />
            </button>
          </div>
          <div className="toggle-row">
            <span>Text shadow</span>
            <button
              type="button"
              className={`toggle ${style.shadow ? "on" : ""}`}
              onClick={() => onChange({ shadow: !style.shadow })}
              aria-pressed={style.shadow}
            >
              <span />
            </button>
          </div>
          <div className="panel-divider" />
          <span className="label">BACKGROUND</span>
          <div className="seg-group">
            {["none", "band", "full"].map((option) => (
              <button
                key={option}
                type="button"
                className={style.background === option ? "on" : ""}
                onClick={() => onChange({ background: option })}
              >
                {option === "none" ? "None" : option === "band" ? "Band" : "Full"}
              </button>
            ))}
          </div>
          {style.background !== "none" && (
            <div className="control-row">
              <label className="field">
                <span>Colour</span>
                <input
                  type="color"
                  value={style.backgroundColor}
                  onChange={(event) => onChange({ backgroundColor: event.target.value })}
                />
              </label>
              <label className="field">
                <span>
                  Opacity <b>{Math.round(style.backgroundOpacity * 100)}%</b>
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={Math.round(style.backgroundOpacity * 100)}
                  onChange={(event) =>
                    onChange({ backgroundOpacity: Number(event.target.value) / 100 })
                  }
                />
              </label>
            </div>
          )}
          <div className="control-row">
            <label className="field">
              <span>Box colour</span>
              <input
                type="color"
                value={style.boxColor}
                onChange={(event) => onChange({ boxColor: event.target.value })}
              />
            </label>
            <label className="field">
              <span>Box text</span>
              <input
                type="color"
                value={style.activeTextColor}
                onChange={(event) => onChange({ activeTextColor: event.target.value })}
              />
            </label>
          </div>
        </>
      )}

      {tab === "Position" && (
        <>
          <label className="field">
            <span>Aspect ratio</span>
            <div className="select-wrap">
              <select value={style.aspectRatio} onChange={(event) => onChange({ aspectRatio: event.target.value })}>
                <option value="portrait">Portrait · 9:16</option>
                <option value="landscape">Landscape · 16:9</option>
                <option value="square">Square · 1:1</option>
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          <span className="label">PLACEMENT</span>
          <div className="seg-group">
            {["top", "center", "bottom"].map((option) => (
              <button
                key={option}
                type="button"
                className={style.position === option ? "on" : ""}
                onClick={() => onChange({ position: option })}
              >
                {option}
              </button>
            ))}
          </div>
          <label className="field">
            <span>
              Offset <b>{Math.round(style.offset * 100)}%</b>
            </span>
            <input
              type="range"
              min="0"
              max="45"
              value={Math.round(style.offset * 100)}
              onChange={(event) => onChange({ offset: Number(event.target.value) / 100 })}
            />
          </label>
          {[
            ["Horizontal position", "positionX", -40, 40, 1, "%"],
            ["Vertical position", "positionY", -40, 40, 1, "%"],
            ["Rotation", "rotation", -180, 180, 1, "°"],
            ["Scale", "scale", 0.25, 2.5, 0.05, "×"],
            ["Skew", "skewX", -45, 45, 1, "°"],
            ["3D tilt X", "tiltX", -80, 80, 1, "°"],
            ["3D tilt Y", "tiltY", -80, 80, 1, "°"],
          ].map(([label, key, min, max, step, suffix]) => (
            <label className="field" key={key}>
              <span>{label} <b>{Number(style[key]).toFixed(step < 1 ? 2 : 0)}{suffix}</b></span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={style[key]}
                onChange={(event) => onChange({ [key]: Number(event.target.value) })}
              />
            </label>
          ))}
          <div className="seg-group">
            {["left", "center", "right"].map((option) => (
              <button
                key={option}
                type="button"
                className={style.align === option ? "on" : ""}
                onClick={() => onChange({ align: option })}
              >
                {option}
              </button>
            ))}
          </div>
          <label className="field">
            <span>
              Max width <b>{Math.round(style.maxWidth * 100)}%</b>
            </span>
            <input
              type="range"
              min="40"
              max="100"
              value={Math.round(style.maxWidth * 100)}
              onChange={(event) => onChange({ maxWidth: Number(event.target.value) / 100 })}
            />
          </label>
          <div className="panel-divider" />
          <span className="label">SAFE AREA</span>
          <div className="seg-group">
            {["none", "tiktok", "reels", "shorts"].map((option) => (
              <button
                key={option}
                type="button"
                className={style.safeArea === option ? "on" : ""}
                onClick={() => onChange({ safeArea: option })}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="alignment-grid">
            {["top", "center", "bottom"].flatMap((position) =>
              ["left", "center", "right"].map((align) => (
                <button
                  key={`${position}-${align}`}
                  type="button"
                  className={style.position === position && style.align === align ? "active" : ""}
                  onClick={() => onChange({ position, align })}
                  title={`${position} ${align}`}
                  aria-label={`Position ${position}, align ${align}`}
                >
                  <span />
                </button>
              ))
            )}
          </div>
        </>
      )}

      {tab === "Motion" && (
        <>
          <div className="editor-motion-actions">
            <button type="button" onClick={onRemix}>Remix layers</button>
            <button type="button" onClick={onSavePreset} disabled={!preferencesReady || preferencesSaving}>
              {preferencesSaving ? "Saving preset…" : "Save as preset"}
            </button>
          </div>
          <label className="field">
            <span>Text effect</span>
            <div className="select-wrap">
              <select
                value={style.effectId || DEFAULT_EFFECT_ID}
                onChange={(event) => onChange({ effectId: event.target.value })}
              >
                {TEXT_EFFECTS.map((effect) => (
                  <option key={effect.id} value={effect.id}>
                    {effect.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          <label className="field">
            <span>Layered preset</span>
            <div className="select-wrap">
              <select
                value={style.presetId || ""}
                onChange={(event) => {
                  const selected = getEffectPreset(event.target.value);
                  onChange({
                    presetId: selected?.id || null,
                    presetSeed: Date.now() % 2147483647,
                    effectLayers: selected ? structuredClone(selected.layers) : null,
                  });
                }}
              >
                <option value="">Single effect only</option>
                {EFFECT_PRESETS.filter((item) => item.available).map((item) => (
                  <option key={item.id} value={item.id}>{item.category} · {item.name}</option>
                ))}
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          {layoutLayer ? (
            <div className="preset-layer-editor">
              <span className="label">LAYOUT LAYER</span>
              <label className="field">
                <span>Word layout</span>
                <select value={layoutLayer.mode} onChange={(event) => updateLayer("layout", { mode: event.target.value })}>
                  {["line", "stack", "tower", "keyword", "ransom", "orbit"].map((mode) => <option key={mode}>{mode}</option>)}
                </select>
              </label>
              <div className="control-row">
                <label className="field">
                  <span>Words per line <b>{layoutLayer.wordsPerLine}</b></span>
                  <input type="range" min="1" max="10" value={layoutLayer.wordsPerLine} onChange={(event) => updateLayer("layout", { wordsPerLine: Number(event.target.value) })} />
                </label>
                <label className="field">
                  <span>Max lines <b>{layoutLayer.maxLines}</b></span>
                  <input type="range" min="1" max="4" value={layoutLayer.maxLines} onChange={(event) => updateLayer("layout", { maxLines: Number(event.target.value) })} />
                </label>
              </div>
              <label className="field">
                <span>Word size variation <b>{Math.round(layoutLayer.sizeVariation * 100)}%</b></span>
                <input type="range" min="0" max="1" step="0.01" value={layoutLayer.sizeVariation} onChange={(event) => updateLayer("layout", { sizeVariation: Number(event.target.value) })} />
              </label>
            </div>
          ) : null}
          {animationLayer ? (
            <div className="preset-layer-editor">
              <span className="label">ANIMATION LAYER</span>
              <div className="control-row">
                {[
                  ["In", "entrance", ["slam", "shake", "scale", "flicker", "arc", "streak", "burst", "glitch", "cube", "orbit", "liquid", "wipe", "smoke", "fade", "rise", "stamp"]],
                  ["Active", "active", ["pulse", "shake", "glow", "flicker", "wave", "spin", "fill", "none"]],
                ].map(([label, key, options]) => (
                  <label className="field" key={key}>
                    <span>{label}</span>
                    <select value={animationLayer[key]} onChange={(event) => updateLayer("animation", { [key]: event.target.value })}>
                      {options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                ))}
              </div>
              <label className="field">
                <span>Out animation</span>
                <select value={animationLayer.exit} onChange={(event) => updateLayer("animation", { exit: event.target.value })}>
                  {["fade", "shrink", "smoke", "none"].map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Stagger <b>{animationLayer.staggerFrames} frames</b></span>
                <input type="range" min="0" max="24" value={animationLayer.staggerFrames} onChange={(event) => updateLayer("animation", { staggerFrames: Number(event.target.value) })} />
              </label>
              <div className="control-row">
                <label className="field">
                  <span>In duration <b>{animationLayer.durationFrames} frames</b></span>
                  <input type="range" min="1" max="90" value={animationLayer.durationFrames} onChange={(event) => updateLayer("animation", { durationFrames: Number(event.target.value) })} />
                </label>
                <label className="field">
                  <span>Delay <b>{animationLayer.delayFrames} frames</b></span>
                  <input type="range" min="0" max="90" value={animationLayer.delayFrames} onChange={(event) => updateLayer("animation", { delayFrames: Number(event.target.value) })} />
                </label>
              </div>
              <div className="control-row">
                <label className="field">
                  <span>Easing</span>
                  <select value={animationLayer.easing} onChange={(event) => updateLayer("animation", { easing: event.target.value })}>
                    {["linear", "quad", "cubic", "spring"].map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Speed <b>{animationLayer.speed.toFixed(1)}×</b></span>
                  <input type="range" min="0.2" max="3" step="0.1" value={animationLayer.speed} onChange={(event) => updateLayer("animation", { speed: Number(event.target.value) })} />
                </label>
              </div>
              {animationLayer.easing === "spring" ? (
                <>
                  <label className="field">
                    <span>Spring damping <b>{animationLayer.spring.damping}</b></span>
                    <input type="range" min="1" max="40" value={animationLayer.spring.damping} onChange={(event) => updateLayer("animation", { spring: { ...animationLayer.spring, damping: Number(event.target.value) } })} />
                  </label>
                  <div className="control-row">
                    <label className="field">
                      <span>Spring stiffness <b>{animationLayer.spring.stiffness}</b></span>
                      <input type="range" min="20" max="400" value={animationLayer.spring.stiffness} onChange={(event) => updateLayer("animation", { spring: { ...animationLayer.spring, stiffness: Number(event.target.value) } })} />
                    </label>
                    <label className="field">
                      <span>Spring mass <b>{animationLayer.spring.mass.toFixed(2)}</b></span>
                      <input type="range" min="0.1" max="5" step="0.1" value={animationLayer.spring.mass} onChange={(event) => updateLayer("animation", { spring: { ...animationLayer.spring, mass: Number(event.target.value) } })} />
                    </label>
                  </div>
                </>
              ) : null}
              <label className="field">
                <span>Intensity <b>{animationLayer.intensity.toFixed(1)}</b></span>
                <input type="range" min="0" max="3" step="0.1" value={animationLayer.intensity} onChange={(event) => updateLayer("animation", { intensity: Number(event.target.value) })} />
              </label>
            </div>
          ) : null}
          {backdropLayer ? (
            <div className="preset-layer-editor">
              <span className="label">BEHIND-TEXT LAYER</span>
              <div className="control-row">
                <label className="field">
                  <span>Shape</span>
                  <select value={backdropLayer.kind} onChange={(event) => updateLayer("backdrop", { kind: event.target.value })}>
                    {["none", "box", "brush", "highlight", "burst", "underline", "lines", "scanline"].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label className="field"><span>Colour</span><input type="color" value={backdropLayer.color} onChange={(event) => updateLayer("backdrop", { color: event.target.value })} /></label>
              </div>
              <label className="field">
                <span>Opacity <b>{Math.round(backdropLayer.opacity * 100)}%</b></span>
                <input type="range" min="0" max="1" step="0.01" value={backdropLayer.opacity} onChange={(event) => updateLayer("backdrop", { opacity: Number(event.target.value) })} />
              </label>
            </div>
          ) : null}
          {extraLayer ? (
            <div className="preset-layer-editor">
              <span className="label">EXTRA LAYER</span>
              <div className="control-row">
                <label className="field">
                  <span>Particle type</span>
                  <select value={extraLayer.kind} onChange={(event) => updateLayer("extra", { kind: event.target.value })}>
                    {["none", "sparks", "arcs", "flame", "confetti", "pixels", "matrix", "smoke", "stars"].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Count <b>{extraLayer.count}</b></span>
                  <input type="range" min="0" max="24" value={extraLayer.count} onChange={(event) => updateLayer("extra", { count: Number(event.target.value) })} />
                </label>
              </div>
              <label className="field">
                <span>Saved particle seed <b>{extraLayer.seed}</b></span>
                <input
                  type="number"
                  min="0"
                  max="2147483647"
                  value={extraLayer.seed}
                  onChange={(event) => {
                    const seed = Number(event.target.value);
                    if (Number.isInteger(seed) && seed >= 0 && seed <= 2147483647) {
                      updateLayer("extra", { seed });
                    }
                  }}
                />
              </label>
            </div>
          ) : null}
          {videoLayer ? (
            <div className="preset-layer-editor">
              <span className="label">VIDEO REACTION LAYER · MP4 ONLY</span>
              {[
                ["Punch zoom", "punchZoom", 0, 0.3, 0.01, "×"],
                ["Shake", "shake", 0, 24, 1, "px"],
                ["Flash", "flash", 0, 1, 0.01, ""],
                ["Saturation", "saturation", 0, 2, 0.01, "×"],
                ["Blur", "blur", 0, 12, 0.5, "px"],
              ].map(([label, key, min, max, step, suffix]) => (
                <label className="field" key={key}>
                  <span>{label} <b>{Number(videoLayer[key]).toFixed(step < 1 ? 2 : 0)}{suffix}</b></span>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={videoLayer[key]}
                    onChange={(event) => updateLayer("video", { [key]: Number(event.target.value) })}
                  />
                </label>
              ))}
            </div>
          ) : null}
          <label className="field">
            <span>
              Intensity <b>{Number(style.effectSettings?.intensity ?? 1).toFixed(1)}</b>
            </span>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={Number(style.effectSettings?.intensity ?? 1)}
              onChange={(event) =>
                onChange({
                  effectSettings: {
                    ...style.effectSettings,
                    intensity: Number(event.target.value),
                  },
                })
              }
            />
          </label>
          <label className="field">
            <span>
              Speed <b>{Number(style.effectSettings?.speed ?? 1).toFixed(1)}</b>
            </span>
            <input
              type="range"
              min="0.2"
              max="3"
              step="0.1"
              value={Number(style.effectSettings?.speed ?? 1)}
              onChange={(event) =>
                onChange({
                  effectSettings: {
                    ...style.effectSettings,
                    speed: Number(event.target.value),
                  },
                })
              }
            />
          </label>
          <div className="panel-divider" />
          <label className="field">
            <span>Caption transition</span>
            <div className="select-wrap">
              <select
                value={style.sceneEffects?.transition || "fade"}
                onChange={(event) => setScene("transition", event.target.value)}
              >
                {TRANSITIONS.map((transition) => (
                  <option key={transition.id} value={transition.id}>
                    {transition.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </div>
          </label>
          {SCENE_EFFECTS.filter((effect) => effect.available).map((effect) => {
            const active = Boolean(style.sceneEffects?.[effect.id]);
            return (
              <div className="toggle-row" key={effect.id} title={effect.description}>
                <span>{effect.name}</span>
                <button
                  type="button"
                  className={`toggle ${active ? "on" : ""}`}
                  onClick={() => setScene(effect.id, !active)}
                  aria-pressed={active}
                >
                  <span />
                </button>
              </div>
            );
          })}
          {SCENE_EFFECTS.filter((effect) => !effect.available).map((effect) => (
            <div className="toggle-row disabled" key={effect.id} title={effect.unavailableReason}>
              <span>{effect.name}</span>
              <small>Unavailable</small>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
