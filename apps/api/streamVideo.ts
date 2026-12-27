import type { Request, Response } from "express";
import { pipeline } from "node:stream/promises";
import { download } from "../../packages/infrastructure/storage";
export async function streamVideo(
  req: Request,
  res: Response,
  p: { source: string; size: number; type: string },
) {
  const ranges = req.range(p.size);
  if (
    ranges !== undefined &&
    (typeof ranges === "number" ||
      ranges.type !== "bytes" ||
      ranges.length !== 1)
  ) {
    res
      .set("Content-Range", "bytes */" + p.size)
      .status(416)
      .end();
    return;
  }
  const range = ranges?.[0];
  res.type(p.type).set({
    "Accept-Ranges": "bytes",
    "Content-Length": String(range ? range.end - range.start + 1 : p.size),
  });
  if (range)
    res
      .status(206)
      .set(
        "Content-Range",
        "bytes " + range.start + "-" + range.end + "/" + p.size,
      );
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  try {
    await pipeline(await download(p.source, range), res);
  } catch (e) {
    // A player cancels outstanding range requests when seeking.
    if (
      !res.destroyed ||
      !["ERR_STREAM_PREMATURE_CLOSE", "ERR_STREAM_UNABLE_TO_PIPE"].includes(
        (e as NodeJS.ErrnoException).code ?? "",
      )
    )
      throw e;
  }
}
