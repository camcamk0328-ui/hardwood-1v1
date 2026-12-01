// ============================================================
//  EDIT YOUR WORDS AND NUMBERS HERE. Save, then press
//  "Refresh cache of current page" on the browser source in OBS.
//  Keep the quotes "" around every word. Keep the commas.
// ============================================================
window.ODC_CONFIG = {
  presenter: "YOUR NAME PRESENTS",
  eventTitle: "TONIGHT'S MATCHUP",
  socials: "twitch.tv/yourname",
  casters: ["Caster One", "Caster Two"],

  // Two teams for the VS screen and team stats
  teamA: { name: "RIPTIDE", seed: "#6", record: "11-5", color: "#2c5fb3" },
  teamB: { name: "TEAM TWO", seed: "#82", record: "0-0", color: "#7a3fb0" },

  // Stats rows: [label, team A value, team B value]
  stats: [
    ["Seed", "#6", "#82"],
    ["Win %", "69%", "0%"],
    ["Record", "11-5", "0-0"],
    ["Goals / Match", "17.7", "0.0"],
    ["MMR", "1028", "1000"],
    ["Round Win %", "68%", "0%"]
  ],

  // Standings table, top team first
  standings: [
    ["Riptide", 11, 5],
    ["Team Two", 0, 0],
    ["Team Three", 0, 0],
    ["Team Four", 0, 0]
  ],

  // Bracket: each round is a list of matches, each match is [team, team]
  bracket: [
    [["Riptide", "Team Two"], ["Team Three", "Team Four"]],
    [["Winner 1", "Winner 2"]],
    [["Champion", "TBD"]]
  ],

  // Play of the game
  playTitle: "PLAY OF THE GAME",
  playText: "Player name made the save of the night",

  startingSoonText: "STARTING SOON",
  countdownMinutes: 5,
  brbText: "BE RIGHT BACK",
  endText: "THANKS FOR WATCHING"
};
