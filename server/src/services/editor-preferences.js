import { EditorPreference } from "@subscript/shared/models";
import { withTransaction } from "@subscript/shared/db";

function serialize(preference) {
  return {
    favorites: preference?.favorites || [],
    customPresets: preference?.customPresets || [],
    localStorageImportedAt: preference?.localStorageImportedAt || null,
  };
}

export async function getEditorPreferences(user, workspace) {
  const preference = await EditorPreference.findOne({
    userId: user._id,
    workspaceId: workspace._id,
  }).lean();
  return serialize(preference);
}

export async function saveEditorPreferences(user, workspace, input) {
  const preference = await EditorPreference.findOneAndUpdate(
    { userId: user._id, workspaceId: workspace._id },
    {
      $set: {
        favorites: input.favorites,
        customPresets: input.customPresets,
      },
      $setOnInsert: { userId: user._id, workspaceId: workspace._id },
    },
    { upsert: true, returnDocument: "after", runValidators: true }
  ).lean();
  return serialize(preference);
}

export async function importLocalEditorPreferences(user, workspace, input) {
  return withTransaction(async (session) => {
    let preference = await EditorPreference.findOne({
      userId: user._id,
      workspaceId: workspace._id,
    }).session(session);
    if (preference?.localStorageImportedAt) return serialize(preference);
    if (!preference) {
      preference = new EditorPreference({
        userId: user._id,
        workspaceId: workspace._id,
      });
    }
    preference.favorites = input.favorites;
    preference.customPresets = input.customPresets;
    preference.localStorageImportedAt = new Date();
    await preference.save({ session });
    return serialize(preference);
  });
}
