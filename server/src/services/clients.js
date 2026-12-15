import { Client, Project, Style } from "@subscript/shared/models";
import { notFound } from "../errors.js";

export function serializeClient(client, stats = {}) {
  return {
    id: client._id || client.id,
    name: client.name,
    email: client.email || "",
    company: client.company || "",
    notes: client.notes || "",
    customWords: client.customWords || [],
    brandStyleId: client.brandStyleId || null,
    archived: Boolean(client.archived),
    projectCount: stats.projectCount ?? client.projectCount ?? 0,
    createdAt: client.createdAt,
  };
}

export async function listClients(workspace, { includeArchived = false } = {}) {
  const query = { workspaceId: workspace._id || workspace.id, deletedAt: null };
  if (!includeArchived) query.archived = false;
  const clients = await Client.find(query).sort({ archived: 1, name: 1 }).lean();
  const counts = await Project.aggregate([
    { $match: { workspaceId: workspace._id || workspace.id, deletedAt: null, clientId: { $ne: null } } },
    { $group: { _id: "$clientId", count: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((row) => [String(row._id), row.count]));
  return clients.map((client) => serializeClient(client, { projectCount: countMap.get(String(client._id)) || 0 }));
}

export async function createClient(workspace, input) {
  const client = await Client.create({
    workspaceId: workspace._id || workspace.id,
    name: input.name,
    email: input.email || "",
    company: input.company || "",
    notes: input.notes || "",
  });
  return serializeClient(client.toObject());
}

export async function getClient(workspace, clientId) {
  const client = await Client.findOne({ _id: clientId, workspaceId: workspace._id || workspace.id, deletedAt: null }).lean();
  if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  const [projects, styles] = await Promise.all([
    Project.countDocuments({ workspaceId: workspace._id || workspace.id, clientId: client._id || client.id, deletedAt: null }),
    Style.find({ workspaceId: workspace._id || workspace.id, clientId: client._id }).lean(),
  ]);
  return {
    ...serializeClient(client, { projectCount: projects }),
    styles: styles.map((style) => ({
      id: style._id || style.id,
      name: style.name,
      templateId: style.templateId,
      isBrandStyle: style.isBrandStyle,
    })),
  };
}

export async function updateClient(workspace, clientId, input) {
  const update = { ...input };
  if (input.archived === false) update.archived = false;
  const client = await Client.findOneAndUpdate(
    { _id: clientId, workspaceId: workspace._id || workspace.id, deletedAt: null },
    { $set: update },
    { returnDocument: "after" }
  ).lean();
  if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  return serializeClient(client);
}

export async function deleteClient(workspace, clientId) {
  const projects = await Project.countDocuments({ workspaceId: workspace._id || workspace.id, clientId, deletedAt: null });
  if (projects > 0) {
    const client = await Client.findOneAndUpdate(
      { _id: clientId, workspaceId: workspace._id || workspace.id, deletedAt: null },
      { $set: { archived: true } },
      { returnDocument: "after" }
    ).lean();
    if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
    return { archived: true, projectCount: projects };
  }
  const client = await Client.findOneAndUpdate(
    { _id: clientId, workspaceId: workspace._id || workspace.id, deletedAt: null },
    { $set: { deletedAt: new Date(), archived: true } },
    { returnDocument: "after" }
  ).lean();
  if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  return { deleted: true };
}

export async function setCustomWords(workspace, clientId, words) {
  const clean = [...new Set(words.map((word) => String(word).trim()).filter(Boolean))].slice(0, 100);
  const client = await Client.findOneAndUpdate(
    { _id: clientId, workspaceId: workspace._id || workspace.id, deletedAt: null },
    { $set: { customWords: clean } },
    { returnDocument: "after" }
  ).lean();
  if (!client) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  return serializeClient(client);
}
