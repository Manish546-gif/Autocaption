import { Router } from "express";
import {
  projectCreateSchema,
  projectUpdateSchema,
  transcriptUpdateSchema,
  editorUpdateSchema,
  editorPreferencesSchema,
  styleSchema,
  exportCreateSchema,
  reviewLinkCreateSchema,
  paginationSchema,
} from "@subscript/shared";
import { requireAuth } from "../security.js";
import { validate, body, query } from "../middleware/validate.js";
import { getWorkspaceContext } from "../services/access.js";
import {
  getEditorPreferences,
  importLocalEditorPreferences,
  saveEditorPreferences,
} from "../services/editor-preferences.js";
import {
  listProjects,
  createProject,
  getProjectDetail,
  updateProject,
  deleteProject,
  retryProject,
  saveTranscript,
  saveStyle,
  saveEditorDocument,
  projectProcessingState,
} from "../services/projects.js";
import { createExport, listExports, getExport, downloadExport } from "../services/exports.js";
import {
  createReviewLink,
  listReviewLinks,
  revokeReviewLink,
  projectComments,
  resolveComment,
} from "../services/reviews.js";

const router = Router();
router.use(requireAuth);

router.get("/editor/preferences", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await getEditorPreferences(req.user, workspace));
});

router.put("/editor/preferences", validate(editorPreferencesSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await saveEditorPreferences(req.user, workspace, body(req)));
});

router.post("/editor/preferences/import", validate(editorPreferencesSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await importLocalEditorPreferences(req.user, workspace, body(req)));
});

router.get("/projects", validate(paginationSchema, "query"), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const params = query(req);
  res.json(
    await listProjects(req.user, {
      workspace,
      page: params.page,
      limit: params.limit,
      q: params.q || "",
      clientId: req.query.clientId,
      status: req.query.status,
      sort: params.sort || "recent",
    })
  );
});

router.post("/projects", validate(projectCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const project = await createProject(req.user, workspace, body(req));
  res.status(201).json(await getProjectDetail(req.user, project._id));
});

router.get("/projects/:id", async (req, res) => {
  res.json(await getProjectDetail(req.user, req.params.id));
});

router.patch("/projects/:id", validate(projectUpdateSchema), async (req, res) => {
  res.json({ project: await updateProject(req.user, req.params.id, body(req)) });
});

router.delete("/projects/:id", async (req, res) => {
  res.json(await deleteProject(req.user, req.params.id));
});

router.get("/projects/:id/state", async (req, res) => {
  res.json(await projectProcessingState(req.user, req.params.id));
});

router.post("/projects/:id/retry", async (req, res) => {
  res.json(await retryProject(req.user, req.params.id));
});

router.put("/projects/:id/transcript", validate(transcriptUpdateSchema), async (req, res) => {
  res.json(await saveTranscript(req.user, req.params.id, body(req)));
});

router.put("/projects/:id/editor", validate(editorUpdateSchema), async (req, res) => {
  res.json(await saveEditorDocument(req.user, req.params.id, body(req)));
});

router.get("/projects/:id/exports", async (req, res) => {
  res.json({ items: await listExports(req.user, req.params.id) });
});

router.post("/projects/:id/exports", validate(exportCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json(await createExport(req.user, workspace, req.params.id, body(req)));
});

router.get("/projects/:id/exports/:exportId", async (req, res) => {
  res.json(await getExport(req.user, req.params.exportId));
});

router.get("/projects/:id/exports/:exportId/download", async (req, res) => {
  // Returns JSON, not a redirect: the client opens the signed URL itself.
  const { url } = await downloadExport(req.user, req.params.exportId);
  res.json({ url });
});

router.patch("/projects/:id/style", validate(styleSchema), async (req, res) => {
  res.json(await saveStyle(req.user, req.params.id, body(req)));
});

router.get("/projects/:id/review-links", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await listReviewLinks(req.user, workspace, req.params.id) });
});

router.post("/projects/:id/share", validate(reviewLinkCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json({ reviewLink: await createReviewLink(req.user, workspace, req.params.id, body(req)) });
});

router.delete("/review-links/:id", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await revokeReviewLink(req.user, workspace, req.params.id));
});

router.get("/projects/:id/comments", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await projectComments(req.user, workspace, req.params.id) });
});

router.post("/comments/:id/resolve", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ comment: await resolveComment(req.user, workspace, req.params.id) });
});

export default router;
