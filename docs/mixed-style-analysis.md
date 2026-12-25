# Phase 6 · Editor reference

The supplied recording demonstrates the editor. Its on-screen footage and branding are not product assets. Timings refer to the 19-minute, 55-second tutorial. Review used sampled frames across the recording and closer inspection of the controls. Exact font metrics, animation curves and unshown settings cannot be recovered from the 556 × 360 recording.

| Time | Visible behavior | Studio implementation |
| --- | --- | --- |
| 01:40–02:15 | A compact preset grid sits to the left of a tall player. A large orange word sits between two smaller italic lines. | Dark tiles, violet selection, sticky desktop preview and the Ember Stack preset. |
| 02:40–03:05 | Word and line controls, per-line typography, position, size, color chips and a selectable emphasis word. | Edit scope, direct drag and resize, Pose controls, palette and highlight chips. Sky Stack offers a cyan variant. |
| 03:30–04:20 | Caption bounds move around the frame. | Selection outline and lower-right resize handle. Geometry is stored at composition scale. |
| 08:20–11:40 | Dynamic property labels and depth settings appear in a second project. | Listing and colored labels. The layer field preserves intent for future mask rendering. |
| 14:52–16:12 | The number of words changes and contrasting captions occupy different regions. | Words per line and number of lines are configurable in Style. Independent simultaneous tracks are future timeline work. |
| 17:30–17:50 | Emoji and audio menus overlay the timeline. The transition grid shows spring, slam, slide and rotation. | Hoverable motion cards, individual timings and looping. Sound and emoji tracks remain outside this phase. |
| 18:10–19:50 | Red and white line treatments, a repeated line selector and foreground separation. | Signal Red, line selection and repeated line styling. Actual subject occlusion remains in Phase 8. |

## Validation

The browser exercise uses an isolated MongoDB replica set, authenticated uploads and stored timestamps. It checks direct movement and resizing, undo, word groups, a transition, private pack storage, JSON round trips, mobile width, reopening and export. One fixture uses a tutorial excerpt. A separate portrait example is cropped from the existing W3C accessibility clip. Neither is distributed in the repository.
