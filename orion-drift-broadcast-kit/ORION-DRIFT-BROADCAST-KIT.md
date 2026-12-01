# Orion Drift Broadcast Kit

Everything you need is in this one message. Read Part 1, then make the files in Part 2.

# Part 1: Tutorial

This kit has the overlays for an Orion Drift Casting broadcast: a VS intro, casters bar, standings, bracket, play of the game, team stats, starting soon, BRB and an ending screen.

Everything is driven by one file, `config.js`. Type in your teams, stats and standings there, and the overlays update.

---

## What's in the folder

| File | What it shows | Scene |
|---|---|---|
| `config.js` | **Your names, teams, stats, standings, bracket.** Edit this one | used by all |
| `starting-soon.html` | Countdown before the broadcast | Starting Soon |
| `vs-intro.html` | Matchup screen: both teams, seeds, records, stats | VS Intro |
| `casters.html` | "On the mic" bar with the casters' names | VS Intro, Standings, Bracket, Stats |
| `bracket.html` | Bracket with matches | Bracket |
| `standings.html` | Standings table | Standings |
| `play-of-the-game.html` | Play of the game title and text | Play of the Game |
| `team-stats.html` | Side-by-side team stats | Team Stats |
| `brb.html` | Be right back screen | BRB |
| `ending.html` | Thanks for watching and socials | Ending |

---

## Step 1: Install OBS and make the folder

1. Install **OBS Studio** (free): https://obsproject.com/download
2. Make a folder called `orion-drift-broadcast-kit` on your computer.
3. Make one file for each file listed in **Part 2** below. Copy the text from each box, paste it into a file with the exact same name, and save it in that folder.
   - File names must match exactly, for example `vs-intro.html`.
   - Keep all the files together in the same folder.

## Step 2: Set the canvas

1. In OBS, go to **Settings → Video**.
2. Set **Base (Canvas) Resolution** to `1920x1080`.
3. Set **Output (Scaled) Resolution** to `1920x1080`.
4. Click **OK**.

## Step 3: Fill in `config.js`

Open `config.js` in Notepad and change the words and numbers. Keep the quotes `""` and the commas.

- `presenter`: your name or league name, at the top of the VS screen
- `eventTitle`: the title on the VS screen
- `socials`: your channel
- `casters`: the names on the casters bar
- `teamA` and `teamB`: team names, seeds, records and a colour
- `stats`: one line per stat, in the order `["label", team A, team B]`
- `standings`: one line per team, in the order `["team", wins, losses]`, best team first
- `bracket`: the rounds. Each match is `["team", "team"]`
- `playTitle` and `playText`: the play of the game
- `startingSoonText`, `countdownMinutes`, `brbText`, `endText`: the other screens

Save the file. After every save, right-click the browser source in OBS and choose **Refresh cache of current page**.

## Step 4: Make the scenes

To make a scene: under **Scenes**, click **+**, type the name, click **OK**.

### Adding a browser source (every overlay uses this)

1. Select the scene.
2. Under **Sources**, click **+** → **Browser**.
3. Type a name, click **OK**.
4. Tick **Local file**, click **Browse**, and pick the file.
5. Set **Width** `1920` and **Height** `1080`.
6. Click **OK**.

### The scenes to make

| Scene name | Browser sources to add (top of list first) |
|---|---|
| **Starting Soon** | `starting-soon.html` |
| **VS Intro** | `casters.html`, then `vs-intro.html` |
| **Bracket** | `casters.html`, then `bracket.html` |
| **Standings** | `casters.html`, then `standings.html` |
| **Play of the Game** | `play-of-the-game.html` |
| **Team Stats** | `casters.html`, then `team-stats.html` |
| **BRB** | `brb.html` |
| **Ending** | `ending.html` |

**Game capture:** for the scenes where you show the game, add your **Game Capture** or **Window Capture** below the overlays, and set the order in the list so the overlays sit on top.

**Casters bar position:** the casters bar is in the top-left corner. If it covers something, move it with the arrows under **Sources**, or change its position with **Edit Transform**.

**Layering:** in **Sources**, the item at the top is drawn on top of the others.

## Step 5: Start the broadcast

1. Click the **Starting Soon** scene, then **Start Streaming**.
2. Switch to **VS Intro** when the match is about to start.
3. Use **Standings**, **Bracket**, **Play of the Game** or **Team Stats** between matches.
4. Use **BRB** when you step away.
5. Finish on **Ending**, then **Stop Streaming**.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| The screen is blank | Check **Local file** is ticked and the file is picked. |
| Changes in `config.js` don't show | Save the file, then **Refresh cache of current page** on the source. |
| A name is cut off or too big | Shorten the name in `config.js`. The overlays are built for short names. |
| A table has too many rows | Keep standings to about 8 teams and stats to about 6 rows. |
| The casters bar covers the seeds | Move it with **Edit Transform**. |

## Checklist

- [ ] OBS installed, canvas 1920 × 1080
- [ ] `orion-drift-broadcast-kit` folder made with all files
- [ ] `config.js` filled in
- [ ] Scenes made: Starting Soon, VS Intro, Bracket, Standings, Play of the Game, Team Stats, BRB, Ending
- [ ] Test stream or recording checked

---

# Part 2: The overlay files

Make each file below. Copy the text in each box, paste it into a file with the same name, and save it in your `orion-drift-broadcast-kit` folder.

## File: `config.js`

````js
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
````

## File: `vs-intro.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>VS Intro</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; }
  #wrap { position: absolute; inset: 0; padding: 60px 80px; box-sizing: border-box;
          display: flex; flex-direction: column; align-items: center; }
  #presenter { font-size: 22px; letter-spacing: 6px; color: #aaa; }
  #title { font-size: 60px; font-weight: bold; margin-top: 8px; }
  #teams { display: flex; align-items: center; justify-content: space-between;
           width: 100%; margin-top: 30px; }
  .team { width: 380px; text-align: center; }
  .box { height: 260px; border: 4px solid #444; display: flex; align-items: center; justify-content: center;
         font-size: 40px; font-weight: bold; }
  .seed { font-size: 22px; color: #bbb; margin-top: 10px; }
  .tname { font-size: 46px; font-weight: bold; margin-top: 6px; }
  .rec { display: inline-block; font-size: 30px; background: #000; padding: 4px 16px; margin-top: 10px; }
  #vs { font-size: 90px; font-weight: bold; color: #888; }
  #stats { margin-top: 30px; width: 620px; border-collapse: collapse; font-size: 20px; }
  #stats td { padding: 6px 10px; border-bottom: 1px solid #333; }
  #stats td:nth-child(2), #stats td:nth-child(3) { text-align: center; width: 110px; }
  #stats td:nth-child(1) { text-align: center; color: #bbb; }
  #foot { position: absolute; bottom: 30px; left: 0; right: 0; text-align: center; font-size: 20px; color: #bbb; }
</style>
</head>
<body>
<div id="wrap">
  <div id="presenter"></div>
  <div id="title"></div>
  <div id="teams">
    <div class="team">
      <div class="box" id="boxA"></div>
      <div class="seed" id="seedA"></div>
      <div class="tname" id="nameA"></div>
      <div><span class="rec" id="recA"></span></div>
    </div>
    <div id="vs">VS</div>
    <div class="team">
      <div class="box" id="boxB"></div>
      <div class="seed" id="seedB"></div>
      <div class="tname" id="nameB"></div>
      <div><span class="rec" id="recB"></span></div>
    </div>
  </div>
  <table id="stats"></table>
  <div id="foot"></div>
</div>

<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  const $ = (id) => document.getElementById(id);

  $("presenter").textContent = c.presenter;
  $("title").textContent = c.eventTitle;
  $("boxA").textContent = c.teamA.name.slice(0, 2);
  $("boxB").textContent = c.teamB.name.slice(0, 2);
  $("boxA").style.background = c.teamA.color;
  $("boxB").style.background = c.teamB.color;
  $("seedA").textContent = c.teamA.seed + " SEED";
  $("seedB").textContent = c.teamB.seed + " SEED";
  $("nameA").textContent = c.teamA.name;
  $("nameB").textContent = c.teamB.name;
  $("recA").textContent = c.teamA.record;
  $("recB").textContent = c.teamB.record;

  const table = $("stats");
  c.stats.forEach(([label, a, b]) => {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + a + "</td><td>" + label + "</td><td>" + b + "</td>";
    table.appendChild(tr);
  });

  $("foot").textContent = c.casters.join("  &  ") + "   |   " + c.socials;
</script>
</body>
</html>
````

## File: `casters.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Casters</title>
<style>
  html, body { margin: 0; height: 100%; background: transparent; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; }
  #bar { position: absolute; left: 40px; top: 40px; background: #1a1a1a; color: #fff;
         border-left: 6px solid #888; padding: 8px 14px; }
  #label { font-size: 13px; letter-spacing: 2px; color: #aaa; }
  .caster { font-size: 22px; font-weight: bold; margin-top: 4px; }
</style>
</head>
<body>
<div id="bar">
  <div id="label">ON THE MIC</div>
  <div id="list"></div>
</div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  const list = document.getElementById("list");
  c.casters.forEach((name) => {
    const d = document.createElement("div");
    d.className = "caster";
    d.textContent = name;
    list.appendChild(d);
  });
</script>
</body>
</html>
````

## File: `bracket.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bracket</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; }
  h1 { text-align: center; font-size: 52px; margin: 40px 0 30px; letter-spacing: 2px; }
  #rounds { display: flex; justify-content: center; align-items: center; gap: 80px; }
  .round { display: flex; flex-direction: column; justify-content: space-around; gap: 30px; }
  .match { background: #000; border: 2px solid #444; width: 300px; }
  .team { padding: 12px 16px; font-size: 24px; border-bottom: 1px solid #333; }
  .team:last-child { border-bottom: none; }
</style>
</head>
<body>
<h1 id="title">BRACKET</h1>
<div id="rounds"></div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  const wrap = document.getElementById("rounds");
  c.bracket.forEach((matches) => {
    const col = document.createElement("div");
    col.className = "round";
    matches.forEach(([a, b]) => {
      const m = document.createElement("div");
      m.className = "match";
      m.innerHTML = '<div class="team">' + a + '</div><div class="team">' + b + '</div>';
      col.appendChild(m);
    });
    wrap.appendChild(col);
  });
</script>
</body>
</html>
````

## File: `standings.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Standings</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; align-items: center; justify-content: center; }
  #box { width: 900px; }
  h1 { text-align: center; font-size: 56px; margin: 0 0 24px; letter-spacing: 2px; }
  table { width: 100%; border-collapse: collapse; font-size: 30px; }
  th { background: #000; color: #aaa; font-size: 20px; padding: 10px; }
  td { padding: 12px 10px; border-bottom: 1px solid #333; }
  td.num, th.num { text-align: center; width: 110px; }
  tr:nth-child(even) td { background: #222; }
</style>
</head>
<body>
<div id="box">
  <h1>STANDINGS</h1>
  <table>
    <thead><tr><th class="num">#</th><th>TEAM</th><th class="num">W</th><th class="num">L</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
</div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  const rows = document.getElementById("rows");
  c.standings.forEach(([team, w, l], i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = '<td class="num">' + (i + 1) + '</td><td>' + team + '</td>' +
                   '<td class="num">' + w + '</td><td class="num">' + l + '</td>';
    rows.appendChild(tr);
  });
</script>
</body>
</html>
````

## File: `play-of-the-game.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Play of the Game</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; flex-direction: column;
         align-items: center; justify-content: center; text-align: center; }
  #label { font-size: 28px; letter-spacing: 6px; color: #aaa; }
  #title { font-size: 90px; font-weight: bold; margin: 10px 0 20px; }
  #text { font-size: 34px; background: #000; padding: 12px 24px; }
</style>
</head>
<body>
  <div id="label">REPLAY</div>
  <div id="title"></div>
  <div id="text"></div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  document.getElementById("title").textContent = c.playTitle;
  document.getElementById("text").textContent = c.playText;
</script>
</body>
</html>
````

## File: `team-stats.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Team Stats</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; align-items: center; justify-content: center; }
  #box { width: 1000px; }
  #head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .tn { font-size: 40px; font-weight: bold; width: 340px; }
  .tn.right { text-align: right; }
  #vs { font-size: 26px; color: #888; letter-spacing: 4px; }
  table { width: 100%; border-collapse: collapse; font-size: 28px; }
  td { padding: 12px 10px; border-bottom: 1px solid #333; }
  td.v { text-align: center; width: 180px; }
  td.l { text-align: center; color: #bbb; font-size: 22px; }
</style>
</head>
<body>
<div id="box">
  <div id="head">
    <div class="tn" id="nA"></div>
    <div id="vs">TEAM STATS</div>
    <div class="tn right" id="nB"></div>
  </div>
  <table id="t"></table>
</div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  document.getElementById("nA").textContent = c.teamA.name;
  document.getElementById("nB").textContent = c.teamB.name;
  const t = document.getElementById("t");
  c.stats.forEach(([label, a, b]) => {
    const tr = document.createElement("tr");
    tr.innerHTML = '<td class="v">' + a + '</td><td class="l">' + label + '</td><td class="v">' + b + '</td>';
    t.appendChild(tr);
  });
</script>
</body>
</html>
````

## File: `starting-soon.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Starting Soon</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; flex-direction: column;
         align-items: center; justify-content: center; text-align: center; }
  #title { font-size: 70px; font-weight: bold; letter-spacing: 3px; }
  #timer { font-size: 150px; font-weight: bold; color: #bbb; margin: 20px 0; }
  #sub { font-size: 26px; color: #888; }
</style>
</head>
<body>
  <div id="title"></div>
  <div id="timer">0:00</div>
  <div id="sub"></div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  document.getElementById("title").textContent = c.startingSoonText;
  document.getElementById("sub").textContent = c.presenter;
  let left = Math.max(0, Math.round((c.countdownMinutes || 5) * 60));
  const timerEl = document.getElementById("timer");
  function draw() {
    timerEl.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  }
  draw();
  setInterval(() => { if (left > 0) { left--; draw(); } }, 1000);
</script>
</body>
</html>
````

## File: `brb.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Be Right Back</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; align-items: center; justify-content: center; }
  #text { font-size: 72px; font-weight: bold; letter-spacing: 3px; text-align: center; }
</style>
</head>
<body>
  <div id="text"></div>
<script src="config.js"></script>
<script>
  document.getElementById("text").textContent = window.ODC_CONFIG.brbText;
</script>
</body>
</html>
````

## File: `ending.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ending</title>
<style>
  html, body { margin: 0; height: 100%; background: #1a1a1a; color: #fff; overflow: hidden; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; align-items: center; justify-content: center; text-align: center; }
  #text { font-size: 64px; font-weight: bold; letter-spacing: 3px; }
  #socials { font-size: 30px; color: #bbb; margin-top: 24px; }
</style>
</head>
<body>
  <div>
    <div id="text"></div>
    <div id="socials"></div>
  </div>
<script src="config.js"></script>
<script>
  const c = window.ODC_CONFIG;
  document.getElementById("text").textContent = c.endText;
  document.getElementById("socials").textContent = c.socials;
</script>
</body>
</html>
````
