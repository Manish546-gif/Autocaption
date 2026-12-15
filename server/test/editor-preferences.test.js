import { describe, expect, it } from "vitest";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

describe("editor preferences", () => {
  it("isolates preferences by user and workspace and imports local data once", async () => {
    const alice = client();
    const bob = client();
    await registerUser(alice, { email: "editor-pref-a@example.com" });
    await registerUser(bob, { email: "editor-pref-b@example.com" });

    const imported = await csrf(alice.post("/api/editor/preferences/import")).send({
      favorites: ["preset-pop"],
      customPresets: [{
        id: "custom-1",
        name: "My preset",
        style: { templateId: "editorial", fontSize: 64 },
      }],
    });
    expect(imported.status).toBe(200);
    expect(imported.body.favorites).toEqual(["preset-pop"]);
    expect(imported.body.customPresets[0].name).toBe("My preset");
    expect(imported.body.localStorageImportedAt).toBeTruthy();

    const secondImport = await csrf(alice.post("/api/editor/preferences/import")).send({
      favorites: [],
      customPresets: [],
    });
    expect(secondImport.status).toBe(200);
    expect(secondImport.body.favorites).toEqual(["preset-pop"]);

    const bobPreferences = await bob.get("/api/editor/preferences");
    expect(bobPreferences.status).toBe(200);
    expect(bobPreferences.body.favorites).toEqual([]);
    expect(bobPreferences.body.customPresets).toEqual([]);

    const updated = await csrf(alice.put("/api/editor/preferences")).send({
      favorites: ["preset-pop", "preset-karaoke"],
      customPresets: [],
    });
    expect(updated.status).toBe(200);
    expect(updated.body.favorites).toEqual(["preset-pop", "preset-karaoke"]);
  });
});
