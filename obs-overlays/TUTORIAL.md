# OBS Overlay Tutorial (Hardwood 1v1 stream)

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

## Step 1: Install the tools

1. **OBS Studio** (free): https://obsproject.com/download
2. **The overlay files.** Download them from the game's repository:
   - Go to https://github.com/camcamk0328-ui/hardwood-1v1
   - Click the **Code** button, then **Download ZIP**. Unzip it.
   - Open the `obs-overlays` folder. Put it somewhere easy to find, for example `Documents\obs-overlays`.
   - Don't rename or move the files *inside* that folder. They need to stay together.
3. **The game:** download `index.html` from the same repository and open it in your browser to play.

---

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
