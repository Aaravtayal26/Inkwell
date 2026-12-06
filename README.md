# Inkwell: setup guide

Files: index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon.svg, README.md
All of them must sit together at the TOP LEVEL of the repository (not inside a folder).

## 1. Publish (GitHub Pages, free)
1. Create a new PUBLIC repository (free accounts can only use Pages on public repositories).
2. Add file > **Upload files**, drag in every file above (upload them, do not paste code into the editor), then **Commit changes**.
3. Settings > Pages > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
4. After a minute or two your link appears (https://YOURNAME.github.io/REPONAME/).

## 2. Install on the tablet
Open the link in Chrome, wait for it to load, then three-dot menu > **Save and share** (or the main menu) > **Install app** / **Add to Home screen**.
If the option is missing, untick **Desktop site** and reload. The icon then appears in your app drawer.

## 3. Features
Notebooks with any number of pages, 6 pens plus eraser, lasso (move, resize, duplicate, align handwriting), text, images and PDF import,
shape snap, Restyle ink (change colour or thickness by touching or hovering over writing), portrait / landscape / infinite pages,
PNG and PDF export, customisable toolbar, light and dark themes. Hover the pen over an icon to see its name.

## 4. Backups
Notes live in the browser on each device. Cloud icon > **Download backup** / **Restore backup** moves them between devices or addresses.
PDF import loads the PDF reader from the internet, so it needs a connection.

## 5. Optional Google Drive sync (about 10 minutes)
1. console.cloud.google.com: create a project.
2. APIs & Services > Library > enable **Google Drive API**.
3. OAuth consent screen: External, fill the basics, add your Google account under **Test users**.
4. Credentials > Create credentials > **OAuth client ID** > Web application.
   Authorised JavaScript origins: `https://YOURNAME.github.io` (no repository name, no trailing slash).
5. Paste the Client ID in Inkwell > cloud icon > **Connect and sync**. Sign-in lasts about an hour, so tap **Sync now** when you open the app.
