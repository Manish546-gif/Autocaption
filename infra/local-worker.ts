import { dispatchSegment } from "../apps/workers/src/segment";
import { connect } from "../packages/db";
import { run } from "../apps/workers/src/worker";
import { dispatchSpeech } from "../apps/workers/src/speech";
import { dispatchRender } from "../apps/workers/src/render";
process.once("disconnect", () => process.exit(0));
connect().then(() => {
  for (const dispatch of [run, dispatchSpeech, dispatchRender, dispatchSegment])
    setInterval(
      () =>
        dispatch().catch(() =>
          console.error("Local job dispatch failed", dispatch.name),
        ),
      1000,
    );
});
