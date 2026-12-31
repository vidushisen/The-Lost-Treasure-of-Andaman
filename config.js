export const GAME_CONFIG = {
  player: { walkSpeed: 7, jumpSpeed: 7, gravity: 18, eyeHeight: 2 },
  world: { islandRadius: 42, seaLevel: -0.55 },
  interactionDistance: 4,
  chapters: [
    { title: "The Mysterious Island", objective: "Explore the beach and find the weathered map.", item: "WEATHERED MAP" },
    { title: "Deep Blue Adventure", objective: "Dive into the lagoon and discover the sunken relic.", item: "SUNKEN RELIC" },
    { title: "The Forgotten Jungle", objective: "Follow the jungle trail and uncover the stone tablet.", item: "STONE TABLET" },
    { title: "The Secret Underground", objective: "Enter the ancient chamber and solve its glowing clue.", item: "ANCIENT SIGIL" },
    { title: "The Lost Treasure", objective: "Reach the treasure chamber and claim the discovery.", item: "THE TREASURE" }
  ]
};