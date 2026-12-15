import { Workspace, Profile, Client, Project, Video, Transcript } from "@subscript/shared/models";
import { getBalanceSeconds, getReservedSeconds } from "./ledger.js";
import { forbidden, notFound } from "../errors.js";

export async function ensureWorkspace(user) {
  let workspace = await Workspace.findOne({ ownerId: user._id, deletedAt: null });
  if (!workspace) {
    workspace = await Workspace.create({
      ownerId: user._id,
      name: `${user.name?.split(" ")[0] || "Your"} studio`,
    });
  }
  return workspace;
}

export async function getWorkspaceContext(user) {
  if (!user) throw forbidden("Sign in to continue");
  if (user.role === "client") throw forbidden("Client accounts cannot open the editor");
  const workspace = await ensureWorkspace(user);
  const [profile, balanceSeconds, reservedSeconds] = await Promise.all([
    Profile.findOne({ userId: user._id }).lean(),
    getBalanceSeconds(workspace._id),
    getReservedSeconds(workspace._id),
  ]);
  return { workspace, profile, balanceSeconds, reservedSeconds };
}

export async function assertProject(user, projectId, { allowDeleted = false } = {}) {
  if (user.role === "client") throw forbidden();
  const workspace = await ensureWorkspace(user);
  const project = await Project.findOne({
    _id: projectId,
    workspaceId: workspace._id,
    ...(allowDeleted ? {} : { deletedAt: null }),
  }).lean();
  if (!project) throw notFound("Project not found", "PROJECT_NOT_FOUND");
  return { project, workspace };
}

export async function assertClient(user, clientId) {
  const workspace = await ensureWorkspace(user);
  const client = await Client.findOne({ _id: clientId, workspaceId: workspace._id, deletedAt: null }).lean();
  if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  return { client, workspace };
}

export async function getProjectBundle(project) {
  const [video, transcript] = await Promise.all([
    Video.findOne({ projectId: project._id, deletedAt: null }).sort({ createdAt: -1 }).lean(),
    Transcript.findOne({ projectId: project._id }).lean(),
  ]);
  return { video, transcript };
}

export async function dashboardSummary(workspace) {
  const [projects, clients, videos] = await Promise.all([
    Project.countDocuments({ workspaceId: workspace._id, deletedAt: null }),
    Client.countDocuments({ workspaceId: workspace._id, deletedAt: null, archived: false }),
    Video.countDocuments({ workspaceId: workspace._id, deletedAt: null, status: "ready" }),
  ]);
  return { projects, clients, videos };
}
