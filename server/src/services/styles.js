import { Style, Template, Client } from "@subscript/shared/models";
import { CAPTION_TEMPLATES, resolveStyle } from "@subscript/shared";
import { notFound } from "../errors.js";

export function serializeStyle(style) {
  return {
    id: style._id || style.id,
    name: style.name,
    clientId: style.clientId || null,
    templateId: style.templateId,
    settings: style.settings || {},
    isBrandStyle: Boolean(style.isBrandStyle),
    createdAt: style.createdAt,
    updatedAt: style.updatedAt,
  };
}

export async function listTemplates({ includeInactive = false } = {}) {
  const stored = await Template.find(includeInactive ? {} : { active: true }).sort({ sort: 1 }).lean();
  const byKey = new Map(stored.map((template) => [template.key, template]));
  const builtin = CAPTION_TEMPLATES.map((template, index) => {
    const override = byKey.get(template.id);
    if (override && !override.active && !includeInactive) return null;
    return {
      id: template.id,
      name: override?.name || template.name,
      description: override?.description || template.description,
      category: override?.category || template.category,
      defaults: override?.defaults && Object.keys(override.defaults).length ? override.defaults : template.defaults,
      effects: override?.effects?.length ? override.effects : [template.defaults.effectId].filter(Boolean),
      active: override ? override.active : true,
      builtin: true,
      sort: override?.sort ?? index,
    };
  }).filter(Boolean);
  const custom = stored
    .filter((template) => !template.builtin && (includeInactive || template.active))
    .map((template) => ({
      id: template.key,
      name: template.name,
      description: template.description,
      category: template.category,
      defaults: template.defaults,
      effects: template.effects,
      active: template.active,
      builtin: false,
      sort: template.sort,
    }));
  return [...builtin, ...custom].sort((a, b) => (a.sort || 0) - (b.sort || 0));
}

export async function listStyles(workspace, { clientId } = {}) {
  const query = { workspaceId: workspace._id };
  if (clientId) query.clientId = clientId;
  const styles = await Style.find(query).sort({ isBrandStyle: -1, updatedAt: -1 }).lean();
  return styles.map(serializeStyle);
}

export async function createStyle(user, workspace, input) {
  if (input.clientId) {
    const exists = await Client.exists({ _id: input.clientId, workspaceId: workspace._id || workspace.id, deletedAt: null });
    if (!exists) throw notFound("Client not found", "CLIENT_NOT_FOUND");
  }
  const style = await Style.create({
    workspaceId: workspace._id || workspace.id,
    clientId: input.clientId || null,
    name: input.name,
    templateId: input.templateId,
    settings: input.settings || {},
    isBrandStyle: Boolean(input.isBrandStyle),
    createdBy: user._id,
  });
  if (input.isBrandStyle && input.clientId) {
    await Client.updateOne(
      { _id: input.clientId, workspaceId: workspace._id },
      { $set: { brandStyleId: style._id } }
    );
  }
  return serializeStyle(style.toObject());
}

export async function updateStyle(workspace, styleId, input) {
  const style = await Style.findOneAndUpdate(
    { _id: styleId, workspaceId: workspace._id },
    { $set: input },
    { returnDocument: "after" }
  ).lean();
  if (!style) throw notFound("Style not found", "STYLE_NOT_FOUND");
  return serializeStyle(style);
}

export async function deleteStyle(workspace, styleId) {
  const style = await Style.findOneAndDelete({ _id: styleId, workspaceId: workspace._id }).lean();
  if (!style) throw notFound("Style not found", "STYLE_NOT_FOUND");
  return { ok: true };
}

export async function applyStyleToProject(workspace, project, styleId) {
  const style = await Style.findOne({ _id: styleId, workspaceId: workspace._id }).lean();
  if (!style) throw notFound("Style not found", "STYLE_NOT_FOUND");
  const merged = resolveStyle(style.templateId, style.settings);
  return merged;
}
