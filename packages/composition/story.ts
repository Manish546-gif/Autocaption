import type { VideoCue } from "./videoEffects";
export const storyNames = [
  "Paste Up",
  "Before / After",
  "It's On",
  "Offer Belt",
  "You're Invited",
] as const;
export type StoryName = (typeof storyNames)[number];
export const storySource: Record<string, StoryName | undefined> = {
  "Paste Up Raw": "Paste Up",
  "Eye Contact Before After": "Before / After",
  "Announcement Its On": "It's On",
  "Offer Belt": "Offer Belt",
  "Youre Invited": "You're Invited",
};
export const storyDetails: Record<
  StoryName,
  { frames: number; note: string; lines: string[] }
> = {
  "Paste Up": {
    frames: 301,
    note: "The raw sample is unedited. Studio adds the cut-paper treatment from Paste Up Mix.",
    lines: [
      "EVERY CITY HAS ONE",
      "building",
      "EVERYONE",
      "PHOTOGRAPHS.",
      "story",
      "landmark",
      "IT’S NEVER THE TALLEST. IT’S THE ONE WITH A STORY.",
      "THAT’S WHAT TURNS A BUILDING INTO A LANDMARK.",
    ],
  },
  "Before / After": {
    frames: 240,
    note: "Switches the label halfway through your footage. Uses the original gaze.",
    lines: ["Before", "After"],
  },
  "It's On": {
    frames: 370,
    note: "Announcement, event details and closing card.",
    lines: [
      "SAVE THE DATE",
      "NIGHT MARKET",
      "5 DEC",
      "6 PM",
      "RIVERSIDE PARK, AUSTIN",
      "FREE ENTRY",
      "SEE YOU THERE",
      "BOOK NOW",
    ],
  },
  "Offer Belt": {
    frames: 450,
    note: "Rolling filmstrip sampled from your video, with an offer and discount code.",
    lines: ["30% OFF", "CODE FALL30", "SHOP NOW"],
  },
  "You're Invited": {
    frames: 392,
    note: "Invitation card and closing title.",
    lines: [
      "LILY’S 30TH",
      "13 DEC",
      "7 PM",
      "COCKTAIL",
      "LILY & FRIENDS",
      "RSVP BY DEC 6",
    ],
  },
};
export function isStory(name: string): name is StoryName {
  return storyNames.some((n) => n === name);
}
export type StoryEvent = { name: StoryName; at: number; cue: VideoCue };
export function storyAt(cue: VideoCue, p: number): StoryEvent | undefined {
  if (!isStory(cue.name)) return;
  const name = cue.name;
  return {
    name,
    at: Math.min(
      storyDetails[name].frames - 1,
      Math.floor(p * storyDetails[name].frames + 0.015),
    ),
    cue,
  };
}
