# XiVii FFx (`@xivii.1m`) — Official Showcase Website

A fast, zero-build monochrome dark glassmorphism website built for the **XiVii FFx** YouTube channel (`https://www.youtube.com/@xivii.1m`), ready to deploy straight to **GitHub Pages**.

## What&rsquo;s Included

- **Responsive monochrome dark glassmorphism UI** (inspired by `cfg-tamilan.github.io/Portfolio`)
- **Live channel data** from `@xivii.1m`:
  - Channel avatar, bio, rounded subscriber count, live channel views, and likes
  - All 7 Shorts with category filters (`All`, `Solo Leveling`, `JJK`, `Dragon Ball`, `MHA`, `Marvel`) and sorting (`Newest`, `Most Viewed`, `Most Liked`)
  - Built-in **YouTube Shorts Player Modal** with keyboard controls (`Esc`, `←`, `→`) and direct YouTube links
  - Animated circular progress rings (`My Journey`), Paid Edits &amp; Collab workflow, FAQ accordion, and Contact/Share/Copy buttons
- **GitHub Pages ready** with `.nojekyll` and `.github/workflows/deploy.yml`

## Project Structure

```text
xivii-1m/
├── .github/workflows/
│   ├── deploy.yml                 # Deploys site on code pushes to main
│   └── sync-youtube.yml           # Auto-syncs YouTube hourly & redeploys Pages
├── .gitignore
├── .nojekyll                      # Serves static files cleanly on GitHub Pages
├── assets/
│   └── favicon.svg                # Monochrome XV monogram icon
├── data/
│   └── channel.json               # Auto-updated channel stats & videos
├── scripts/
│   └── update_channel.py          # Pure Python YouTube API / RSS sync script
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Automatic Updates (New Videos, Subs, Views &amp; Likes)

Your repo includes **[`.github/workflows/sync-youtube.yml`](.github/workflows/sync-youtube.yml)** which runs **every hour automatically** on GitHub Actions (free), checks YouTube for changes, updates `data/channel.json`, commits it, and redeploys GitHub Pages — **zero manual editing required**.

### Mode 1: Works Automatically (No Setup Needed)
Out of the box (without any API key), the workflow reads the subscriber and total view counts shown on YouTube's public About page, and uses its official RSS feed for channel `UCzBTJgCoaaUBXzI1cnOZlTQ`:
- Refreshes the **rounded subscriber count** (for example, `1.06K`; YouTube does not expose an exact count here)
- Refreshes the **total channel views**
- Automatically adds **new uploads** (title, thumbnail, date, category filter pill)
- Updates **view counts** on recent uploads

### Mode 2: Full Live Sync (Optional — Exact Subs, Views, Likes &amp; Durations)
To auto-update **exact subscriber count, total channel views, video likes, video durations, and avatar**, add a free **YouTube Data API v3** key once (takes ~3 minutes):

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create/select a project.
2. Go to **APIs &amp; Services → Library**, search for **YouTube Data API v3**, and click **Enable**.
3. Go to **APIs &amp; Services → Credentials → Create Credentials → API key** and copy the key.
   *(Free quota is 10,000 units/day; hourly syncing uses less than 150 units/day!)*
4. In your GitHub repo, go to **Settings → Secrets and variables → Actions → New repository secret**:
   - **Name:** `YOUTUBE_API_KEY`
   - **Secret:** paste your API key
   - Click **Add secret**.
5. Also in GitHub repo **Settings → Actions → General → Workflow permissions**, select **Read and write permissions** and click **Save** (so the sync bot can commit updated `data/channel.json`).
6. Go to the **Actions** tab → **Sync YouTube Channel** → **Run workflow** to test immediately!

After that, your website updates itself every hour whenever you post a new video, gain subscribers, or get new views and likes. Without an API key, the public page can still refresh the rounded subscriber count. New anime series (like Naruto, One Piece, Demon Slayer, etc.) automatically get their own filter button too!

## How to Host on GitHub Pages (Free)

### Option 1: Using Git (Recommended)

1. Create a new **public** repository on [GitHub](https://github.com/new), e.g. `xivii-1m` (leave README/gitignore unchecked).
2. Open a terminal inside this folder and run:

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial commit: XiVii FFx website"
   git remote add origin https://github.com/YOUR-USERNAME/xivii-1m.git
   git push -u origin main
   ```

3. On GitHub, go to your repository **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
   - GitHub will automatically run the included `.github/workflows/deploy.yml` workflow whenever you push to `main`.
   - Alternatively, you can choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. After ~1 minute, your site will be live at:
   `https://YOUR-USERNAME.github.io/xivii-1m/`

> Tip: If you name your repository `YOUR-USERNAME.github.io`, your site will be hosted at `https://YOUR-USERNAME.github.io/`.

### Option 2: Upload via GitHub Website (No Git Required)

1. Create a new public repo on GitHub.
2. Click **uploading an existing file** and drag all files/folders from this project (except `.git`).
3. Commit changes, then enable **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## How to Add a New YouTube Short

Open `data/channel.json` and add a new object to the top of the `"videos"` array (grab the 11-character ID from `youtube.com/shorts/VIDEO_ID`):

To keep a video off the website even after automatic sync, add its ID to the `excludedVideoIds` array in `data/channel.json`.

```json
{
  "id": "VIDEO_ID",
  "title": "Character — Series Name",
  "rawTitle": "Full YouTube title with hashtags",
  "series": "Solo Leveling",
  "category": "solo-leveling",
  "views": 1200,
  "viewsLabel": "1.2K",
  "likes": 180,
  "duration": "0:20",
  "publishedAt": "2026-12-20",
  "publishedLabel": "Dec 20, 2026",
  "badge": "Latest",
  "tags": ["#anime", "#amv"]
}
```

Valid `category` values: `solo-leveling`, `jjk`, `dragon-ball`, `mha`, `marvel`.

Update `"subscribers"`, `"totalViews"`, and `"totalLikes"` in the `"stats"` section whenever you hit new milestones, then commit &amp; push — GitHub Pages updates automatically!

> Also update `DEFAULT_CHANNEL_DATA` inside `script.js` if you want double-clicking `index.html` offline (`file://`) to show your latest edits too. (On GitHub Pages, `data/channel.json` is loaded automatically.)

## Local Preview

- Double-click `index.html` directly (bundled fallback data ensures everything renders cleanly), **or**
- Serve over HTTP with Python: `python -m http.server 8000` and open `http://localhost:8000`.
