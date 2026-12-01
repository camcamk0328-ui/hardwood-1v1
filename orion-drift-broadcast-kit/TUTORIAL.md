# Orion Drift Broadcast Kit: Tutorial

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
3. Make one file for each file listed in **Part 2** of `ORION-DRIFT-BROADCAST-KIT.md`. Copy the text from each box, paste it into a file with the exact same name, and save it in that folder.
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
