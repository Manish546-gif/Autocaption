import { Router } from "express";
import {
  workspaceUpdateSchema,
  clientCreateSchema,
  clientUpdateSchema,
  customWordsSchema,
  styleCreateSchema,
  styleUpdateSchema,
} from "@subscript/shared";
import { Workspace } from "@subscript/shared/models";
import { requireAuth } from "../security.js";
import { validate, body } from "../middleware/validate.js";
import { getWorkspaceContext } from "../services/access.js";
import { serializeWorkspace } from "../services/auth.js";
import {
  listClients,
  createClient,
  getClient,
  updateClient,
  deleteClient,
  setCustomWords,
} from "../services/clients.js";
import {
  listTemplates,
  listStyles,
  createStyle,
  updateStyle,
  deleteStyle,
} from "../services/styles.js";
import { dashboardSummary } from "../services/access.js";

const router = Router();
router.use(requireAuth);

router.get("/workspace", async (req, res) => {
  const context = await getWorkspaceContext(req.user);
  res.json({
    workspace: serializeWorkspace(context.workspace),
    profile: context.profile,
    balanceSeconds: context.balanceSeconds,
    reservedSeconds: context.reservedSeconds,
    summary: await dashboardSummary(context.workspace),
  });
});

router.patch("/workspace", validate(workspaceUpdateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const update = {};
  if (body(req).name !== undefined) update.name = body(req).name;
  if (body(req).settings !== undefined) {
    update.settings = { ...(workspace.settings?.toObject?.() || workspace.settings || {}), ...body(req).settings };
  }
  const updated = await Workspace.findOneAndUpdate(
    { _id: workspace._id, ownerId: req.user._id },
    { $set: update },
    { returnDocument: "after" }
  ).lean();
  res.json({ workspace: serializeWorkspace(updated) });
});

router.get("/clients", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await listClients(workspace, { includeArchived: req.query.includeArchived === "true" }) });
});

router.post("/clients", validate(clientCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json({ client: await createClient(workspace, body(req)) });
});

router.get("/clients/:id", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ client: await getClient(workspace, req.params.id) });
});

router.patch("/clients/:id", validate(clientUpdateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ client: await updateClient(workspace, req.params.id, body(req)) });
});

router.delete("/clients/:id", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await deleteClient(workspace, req.params.id));
});

router.put("/clients/:id/words", validate(customWordsSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ client: await setCustomWords(workspace, req.params.id, body(req).words) });
});

router.get("/templates", async (req, res) => {
  res.json({ items: await listTemplates() });
});

router.get("/styles", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await listStyles(workspace, { clientId: req.query.clientId }) });
});

router.post("/styles", validate(styleCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json({ style: await createStyle(req.user, workspace, body(req)) });
});

router.patch("/styles/:id", validate(styleUpdateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ style: await updateStyle(workspace, req.params.id, body(req)) });
});

router.delete("/styles/:id", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await deleteStyle(workspace, req.params.id));
});

export default router;
