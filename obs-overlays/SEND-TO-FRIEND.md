# Hardwood 1v1: OBS Overlay Kit

Everything you need is in this one message. Read Part 1, then make the files in Part 2.

# Part 1: Tutorial

This folder has a full set of OBS overlays you can use while you stream Hardwood 1v1.
Follow the steps in order. It takes about 20 minutes the first time.

---

## What's in the folder

| File | What it does | Used in scene |
|---|---|---|
| `config.js` | **Your words.** Your name, team names, socials, countdown length | (edit this one, used by all) |
| `scoreboard.html` | Scoreboard with scores and a game clock | Gameplay |
| `lower-third.html` | Name bar that slides in at the bottom-left | Gameplay |
| `webcam-frame.html` | Gold frame around your webcam, with your name tag | Gameplay |
| `starting-soon.html` | Big countdown before you go live | Starting Soon |
| `brb.html` | "Be right back" screen with blinking dots | BRB |
| `ending.html` | Thanks-for-watching screen with your socials | Ending |

---

## Step 1: Install OBS and make the folder

1. **OBS Studio** (free): https://obsproject.com/download
2. Make a new folder on your computer called `obs-overlays`. For example, `Documents\obs-overlays`.
3. Make one file for each file listed in **Part 2** below. Copy the text from each box, paste it into a file with the exact same name, and save it in that folder.
   - The file names must match exactly, for example `scoreboard.html`.
   - Don't rename or move the files after you save them. They need to stay together.

## Step 2: Set up your canvas

1. Open OBS.
2. Go to **Settings → Video**.
3. Set **Base (Canvas) Resolution** to `1920x1080`.
4. Set **Output (Scaled) Resolution** to `1920x1080`.
5. Click **OK**.

---

## Step 3: Edit your words (`config.js`)

1. Open the `obs-overlays` folder.
2. Right-click `config.js`, choose **Open with → Notepad**.
3. Change the words. **Keep the quotes `""` around each word.** Example:

```js
streamerName: "CoolKid",
homeTeam: "CoolKid",
awayTeam: "RIVAL",
lowerThirdName: "Guest Name",
lowerThirdLine: "Hardwood 1v1 - Ranked",
socials: "twitch.tv/coolkid",
startingSoonText: "STARTING SOON",
countdownMinutes: 5,
brbText: "BE RIGHT BACK",
endText: "THANKS FOR WATCHING"
```

4. Save the file (**Ctrl+S**).

You can come back and change these any time. After a change, see **Refresh** in Step 4.

---

## Step 4: Make your scenes

You need **4 scenes**. Make them one at a time.

To make a scene: at the bottom, under **Scenes**, click **+**, type a name, press **OK**.

### Adding a browser source (used for every overlay)

This is the link step. Every overlay is added the same way:

1. Select the scene you want in the **Scenes** box.
2. Under **Sources**, click **+**.
3. Choose **Browser**.
4. Type a name (for example `Scoreboard`), click **OK**.
5. In the window that opens, fill in:
   - ✅ Tick **Local file**
   - Click **Browse** and pick the overlay file (for example `scoreboard.html`)
   - **Width:** `1920`
   - **Height:** `1080`
   - **FPS:** `30`
   - Leave everything else as it is.
6. Click **OK**.

The overlay now shows in your preview. If it covers your screen, move it to the top of the list (see Layering below).

> **Refresh:** after you edit `config.js`, right-click the browser source in **Sources** and choose **Refresh cache of current page** (or **Properties → Refresh**).

### Scene 1: Starting Soon

| Add this source | Local file | Size |
|---|---|---|
| Browser: `Starting Soon` | `starting-soon.html` | 1920 × 1080 |

Press **Start** the moment your countdown gets going. The countdown starts on its own when the scene loads.

### Scene 2: Gameplay (the main one)

Add these **in this order**, top of the list first:

| # | Source type | Name | What to add | Local file | Size |
|---|---|---|---|---|---|
| 1 | Browser | `Lower Third` | `lower-third.html` | ✅ | 1920 × 1080 |
| 2 | Browser | `Scoreboard` | `scoreboard.html` | ✅ | 1920 × 1080 |
| 3 | Video Capture Device | `Webcam` | your webcam | n/a | 384 × 216 |
| 4 | Browser | `Webcam Frame` | `webcam-frame.html` | ✅ | 1920 × 1080 |
| 5 | Window Capture or Game Capture | `Game` | the Hardwood 1v1 browser window | n/a | fill the screen |

Then:
- Drag the **Game** source to the bottom of the list (it should be the last one).
- For the **Webcam** source, right-click it, **Transform → Edit Transform** and make sure the size matches the frame: `384 × 216`, placed at the top-right with 40 pixels from the edges. The gold frame sits on top of it.

> **Why the frame is on top of the webcam:** the frame is see-through in the middle, so your webcam shows through, and the gold border is drawn on top of it.

### Scene 3: BRB

| Add this source | Local file | Size |
|---|---|---|
| Browser: `BRB` | `brb.html` | 1920 × 1080 |

### Scene 4: Ending

| Add this source | Local file | Size |
|---|---|---|
| Browser: `Ending` | `ending.html` | 1920 × 1080 |

---

## Step 5: Controls (keyboard)

The scoreboard and lower third use keyboard keys. To make the keys work:

1. In **Sources**, right-click the browser source (`Scoreboard` or `Lower Third`).
2. Click **Interact**.
3. A window opens. Click inside it once. Now the keys work.
4. Close the window when you're done.

### Scoreboard keys

| Key | What it does |
|---|---|
| **Q** | Home team +1 point |
| **A** | Home team -1 point |
| **E** | Away team +1 point |
| **D** | Away team -1 point |
| **Space** | Start / pause the game clock |
| **R** | Reset the clock to 0:00 |
| **H** | Show or hide the key list on screen |

### Lower third keys

| Key | What it does |
|---|---|
| **T** | Slide the name bar in / out |
| **H** | Show or hide the key list on screen |

> **Tip:** the scores and clock reset when you refresh the source or restart OBS. Start each match with **R** and set the scores to 0 by pressing **A** and **D** as needed.

---

## Step 6: Layering (what covers what)

In the **Sources** box, the item at the **top** is drawn on top. Use this order for the Gameplay scene:

1. Lower Third
2. Scoreboard
3. Webcam Frame
4. Webcam
5. Game (bottom)

To move something, click it and use the **up / down arrows** at the bottom of the Sources box.

---

## Step 7: Start streaming

1. Go to a scene (for example, **Starting Soon**), set it up, and click **Start Streaming** (bottom right).
2. When the game is ready, click the **Gameplay** scene.
3. When you're done, click **Ending**, then **Stop Streaming**.
4. Use **BRB** any time you step away.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| The overlay is blank or a black box | Make sure **Local file** is ticked and the file is picked. Check the file is still in the `obs-overlays` folder. |
| The overlay didn't update after editing `config.js` | Save the file, then right-click the browser source and click **Refresh cache of current page**. |
| The keys don't do anything | Right-click the source → **Interact**, then click inside the window. |
| Something is covering the game | Move the overlay down in the **Sources** list (see Layering). |
| The text is in the wrong place or cut off | Check the **Size** is `1920 × 1080` for the browser sources. |
| The webcam is too big or too small | Right-click the webcam → **Transform → Edit Transform** and set it to `384 × 216`. |

---

## Quick checklist

- [ ] OBS installed, canvas set to 1920 × 1080
- [ ] `obs-overlays` folder downloaded and unzipped
- [ ] `config.js` edited with your names and socials
- [ ] Starting Soon scene: `starting-soon.html`
- [ ] Gameplay scene: Lower Third, Scoreboard, Webcam, Webcam Frame, Game
- [ ] BRB scene: `brb.html`
- [ ] Ending scene: `ending.html`
- [ ] Keys tested with **Interact**
- [ ] Test stream or recording to check it all looks right

Have fun, and be cool in chat.

---

# Part 2: The overlay files

Make each file below. Copy the text in each box, paste it into a file with the same name, and save it in your `obs-overlays` folder.

## File: `config.js`

````js
// ============================================================
//  EDIT YOUR WORDS HERE. Save this file, then press "Refresh"
//  on the browser source in OBS (or restart OBS).
//  Keep the quotes "" around each word.
// ============================================================
window.OVERLAY_CONFIG = {
  streamerName: "YourName",              // shown on the webcam frame
  homeTeam: "HOME",                      // scoreboard, left side
  awayTeam: "AWAY",                      // scoreboard, right side
  lowerThirdName: "Guest Name",          // lower third, big line
  lowerThirdLine: "Hardwood 1v1 - Ranked", // lower third, small line
  socials: "twitch.tv/yourname",         // ending screen
  startingSoonText: "STARTING SOON",
  countdownMinutes: 5,                   // how long the starting soon countdown runs
  brbText: "BE RIGHT BACK",
  endText: "THANKS FOR WATCHING"
};
````

## File: `scoreboard.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Scoreboard</title>
<style>
  html, body { margin: 0; height: 100%; background: transparent; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; }
  #board {
    position: absolute; left: 40px; bottom: 40px;
    display: flex; align-items: stretch;
    background: #1d1d1d; color: #fff;
    border: 3px solid #ffcc00; font-weight: bold;
  }
  .team { display: flex; align-items: center; gap: 12px; padding: 8px 16px; min-width: 200px; }
  .team.away { flex-direction: row-reverse; text-align: right; }
  .name { font-size: 24px; letter-spacing: 1px; text-transform: uppercase; }
  .score {
    font-size: 44px; line-height: 60px; min-width: 64px; text-align: center;
    background: #000; color: #ffcc00; padding: 0 12px;
  }
  #clock {
    display: flex; align-items: center; justify-content: center;
    min-width: 130px; padding: 0 16px;
    background: #ffcc00; color: #111; font-size: 34px;
  }
  #clock.paused { background: #888; }
  #help {
    position: absolute; left: 40px; top: 40px; color: #fff; font-size: 14px;
    background: rgba(0,0,0,.6); padding: 8px 10px; display: none; line-height: 1.5;
  }
  #help.show { display: block; }
</style>
</head>
<body>

<div id="board">
  <div class="team home">
    <div class="name" id="homeName">HOME</div>
    <div class="score" id="homeScore">0</div>
  </div>
  <div class="team away">
    <div class="name" id="awayName">AWAY</div>
    <div class="score" id="awayScore">0</div>
  </div>
  <div id="clock" class="paused">0:00</div>
</div>

<div id="help">
  Q / A = home +1 / -1 &nbsp; E / D = away +1 / -1<br>
  SPACE = start / pause clock &nbsp; R = reset clock<br>
  H = show / hide this help
</div>

<script src="config.js"></script>
<script>
  const cfg = window.OVERLAY_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  $("homeName").textContent = cfg.homeTeam || "HOME";
  $("awayName").textContent = cfg.awayTeam || "AWAY";

  let homeScore = 0, awayScore = 0;
  let seconds = 0, timer = null;

  function drawScore() {
    $("homeScore").textContent = homeScore;
    $("awayScore").textContent = awayScore;
  }

  function drawClock() {
    const m = Math.floor(seconds / 60);
    const s = String(seconds % 60).padStart(2, "0");
    $("clock").textContent = m + ":" + s;
  }

  function toggleClock() {
    const clock = $("clock");
    if (timer) {
      clearInterval(timer); timer = null;
      clock.classList.add("paused");
    } else {
      timer = setInterval(() => { seconds++; drawClock(); }, 1000);
      clock.classList.remove("paused");
    }
  }

  function resetClock() {
    if (timer) { clearInterval(timer); timer = null; }
    seconds = 0;
    $("clock").classList.add("paused");
    drawClock();
  }

  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "q") homeScore++;
    else if (k === "a") homeScore = Math.max(0, homeScore - 1);
    else if (k === "e") awayScore++;
    else if (k === "d") awayScore = Math.max(0, awayScore - 1);
    else if (e.code === "Space") { e.preventDefault(); toggleClock(); }
    else if (k === "r") resetClock();
    else if (k === "h") $("help").classList.toggle("show");
    drawScore();
  });

  drawScore();
  drawClock();
</script>
</body>
</html>
````

## File: `lower-third.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lower Third</title>
<style>
  html, body { margin: 0; height: 100%; background: transparent; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; }
  #bar {
    position: absolute; left: 40px; bottom: 200px;
    background: #fff; color: #111; border-left: 12px solid #ffcc00;
    padding: 10px 22px 12px 18px;
    transform: translateX(-120%); transition: transform .4s ease;
  }
  #bar.show { transform: translateX(0); }
  #name { font-size: 34px; font-weight: bold; text-transform: uppercase; }
  #line { font-size: 18px; margin-top: 4px; color: #333; }
  #tip {
    position: absolute; left: 40px; top: 40px; color: #fff; font-size: 14px;
    background: rgba(0,0,0,.6); padding: 6px 8px; display: none;
  }
  #tip.show { display: block; }
</style>
</head>
<body>

<div id="bar">
  <div id="name"></div>
  <div id="line"></div>
</div>

<div id="tip">T = show / hide lower third &nbsp; H = help</div>

<script src="config.js"></script>
<script>
  const cfg = window.OVERLAY_CONFIG || {};
  document.getElementById("name").textContent = cfg.lowerThirdName || "";
  document.getElementById("line").textContent = cfg.lowerThirdLine || "";

  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "t") document.getElementById("bar").classList.toggle("show");
    if (k === "h") document.getElementById("tip").classList.toggle("show");
  });
</script>
</body>
</html>
````

## File: `webcam-frame.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Webcam Frame</title>
<style>
  html, body { margin: 0; height: 100%; background: transparent; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; }
  /* The middle is see-through, so your webcam shows through this frame. */
  #frame {
    position: absolute; right: 40px; top: 40px;
    width: 384px; height: 216px;   /* same size as the webcam source in OBS */
    box-sizing: border-box;
    border: 4px solid #ffcc00;
  }
  #tag {
    position: absolute; left: -4px; bottom: -4px;
    background: #1d1d1d; color: #ffcc00;
    font-size: 16px; font-weight: bold; padding: 4px 10px;
    text-transform: uppercase;
  }
</style>
</head>
<body>
<div id="frame">
  <div id="tag"></div>
</div>
<script src="config.js"></script>
<script>
  document.getElementById("tag").textContent =
    (window.OVERLAY_CONFIG && window.OVERLAY_CONFIG.streamerName) || "";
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
  html, body { margin: 0; height: 100%; background: #111; color: #fff; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; display: flex; flex-direction: column;
         align-items: center; justify-content: center; text-align: center; }
  #title { font-size: 64px; font-weight: bold; letter-spacing: 2px; }
  #timer { font-size: 150px; font-weight: bold; color: #ffcc00; margin: 20px 0; }
  #sub { font-size: 24px; color: #aaa; }
</style>
</head>
<body>
  <div id="title"></div>
  <div id="timer">0:00</div>
  <div id="sub">Get comfy, the game is about to start</div>

<script src="config.js"></script>
<script>
  const cfg = window.OVERLAY_CONFIG || {};
  document.getElementById("title").textContent = cfg.startingSoonText || "STARTING SOON";

  let left = Math.max(0, Math.round((cfg.countdownMinutes || 5) * 60));
  const timerEl = document.getElementById("timer");

  function draw() {
    const m = Math.floor(left / 60);
    const s = String(left % 60).padStart(2, "0");
    timerEl.textContent = m + ":" + s;
  }

  draw();
  setInterval(() => {
    if (left > 0) { left--; draw(); }
    if (left === 0) timerEl.textContent = "0:00";
  }, 1000);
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
  html, body { margin: 0; height: 100%; background: #111; color: #fff; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; display: flex; align-items: center;
         justify-content: center; text-align: center; }
  #text { font-size: 72px; font-weight: bold; letter-spacing: 2px; }
  #dots span { color: #ffcc00; animation: blink 1.2s infinite; }
  #dots span:nth-child(2) { animation-delay: .2s; }
  #dots span:nth-child(3) { animation-delay: .4s; }
  @keyframes blink { 0%, 100% { opacity: .15; } 50% { opacity: 1; } }
</style>
</head>
<body>
  <div>
    <div id="text"></div>
    <div id="dots" style="font-size:72px"><span>.</span><span>.</span><span>.</span></div>
  </div>

<script src="config.js"></script>
<script>
  document.getElementById("text").textContent =
    (window.OVERLAY_CONFIG && window.OVERLAY_CONFIG.brbText) || "BE RIGHT BACK";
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
<title>Ending Screen</title>
<style>
  html, body { margin: 0; height: 100%; background: #111; color: #fff; overflow: hidden; }
  body { font-family: Verdana, Arial, sans-serif; display: flex; align-items: center;
         justify-content: center; text-align: center; }
  #text { font-size: 64px; font-weight: bold; letter-spacing: 2px; }
  #socials { font-size: 30px; color: #ffcc00; margin-top: 24px; }
</style>
</head>
<body>
  <div>
    <div id="text"></div>
    <div id="socials"></div>
  </div>

<script src="config.js"></script>
<script>
  const cfg = window.OVERLAY_CONFIG || {};
  document.getElementById("text").textContent = cfg.endText || "THANKS FOR WATCHING";
  document.getElementById("socials").textContent = cfg.socials || "";
</script>
</body>
</html>
````
