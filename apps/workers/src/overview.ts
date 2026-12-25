import { promisify } from "node:util";
import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { db, ensure } from "../../../packages/db";
import { claim, finish } from "../../../packages/services/billing";
import {
  bounded,
  download,
  save,
  remove,
} from "../../../packages/infrastructure/storage";

export async function overview(id: string) {
  const j = await claim(id, "overview");
  if (!j) return;
  const root = await mkdtemp(join(tmpdir(), "studio-strip-"));
  const src = join(root, "input"),
    image = join(root, "film.jpg"),
    wave = join(root, "audio.png");
  const prefix =
    "private/" + j.owner + "/" + j.project + "/overview/" + j.attempt + "/";
  let published = false;
  try {
    const p = await db.projects.findOne({
      _id: j.project,
      owner: j.owner,
      state: "ready",
    });
    ensure(p?.source && p.duration, 404, "Video unavailable");
    await bounded(await download(p.source), src, p.size);
    const run = (...args: string[]) =>
      promisify(execFile)(
        process.env.FFMPEG_PATH || require("@ffmpeg-installer/ffmpeg").path,
        [
          "-hide_banner",
          "-nostdin",
          "-protocol_whitelist",
          "file",
          "-format_whitelist",
          "mov,matroska,webm",
          "-threads",
          "2",
          "-i",
          src,
          ...args,
        ],
        {
          windowsHide: true,
          timeout: 110000,
          maxBuffer: 4000000,
          env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot },
        },
      );
    const n = Math.min(180, Math.max(1, Math.ceil(p.duration * 2)));
    const { stderr } = await run(
      "-filter_complex",
      "[0:v:0]scale=96:54:force_original_aspect_ratio=increase,crop=96:54,split[a][b];[a]fps=" +
        n +
        "/" +
        p.duration +
        ":round=up,tile=" +
        n +
        "x1[strip];[b]select=gt(scene\\,0.34),showinfo,nullsink",
      "-map",
      "[strip]",
      "-frames:v",
      "1",
      "-q:v",
      "4",
      image,
    );
    const cuts = Array.from(stderr.matchAll(/pts_time:([\d.]+)/g), (m) =>
      Math.round(Number(m[1]) * 1000),
    )
      .filter((t) => t > 0 && t < p.duration! * 1000)
      .slice(0, 2000);
    await save(prefix + "film", image, "image/jpeg");
    let audio = false;
    try {
      await run(
        "-filter_complex",
        "[0:a:0]aformat=channel_layouts=mono,showwavespic=s=" +
          Math.min(16000, Math.ceil(p.duration * 100)) +
          "x80:colors=0xb496ff:scale=sqrt",
        "-frames:v",
        "1",
        wave,
      );
      await save(prefix + "audio", wave, "image/png");
      audio = true;
    } catch (e) {
      if (
        !String((e as { stderr?: string }).stderr).includes(
          "matches no streams",
        )
      )
        throw e;
    }
    published = await finish(j, {
      publish: async (session) => {
        await db.jobs.updateOne(
          { _id: id },
          { $set: { atlas: { prefix, cuts, audio, n } } },
          { session },
        );
      },
    });
  } catch {
    await finish(j, { error: "Timeline media unavailable", retry: true });
  } finally {
    await rm(root, { recursive: true, force: true });
    if (
      !published &&
      !(await db.jobs.findOne({ _id: id, "atlas.prefix": prefix }))
    )
      await Promise.allSettled([
        remove(prefix + "film"),
        remove(prefix + "audio"),
      ]);
  }
}
