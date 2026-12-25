import { db, ensure } from "../db";
import { templates, type Template } from "../templates";
export async function snapshot(
  project: string,
  owner: string,
  { transcript, version }: { transcript: string; version: number },
  template: Template = templates[0],
): Promise<import("../templates").CaptionDocument> {
  if (version) {
    const saved = await db.revisions.findOne({
      owner,
      project,
      transcript,
      version,
    });
    ensure(saved, 409, "Saved version missing");
    return saved.document;
  }
  const source = await db.transcripts.findOne({
    _id: transcript,
    owner,
    project,
  });
  ensure(source, 404, "Transcript unavailable");
  return {
    template,
    words: source.words.map(({ id, text, startMs, endMs }) => ({
      id,
      text,
      startMs,
      endMs,
    })),
  };
}
