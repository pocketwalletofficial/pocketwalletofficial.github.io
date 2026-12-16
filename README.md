# PocketWallet — Android App Distribution Website

A minimal, responsive, static landing page for distributing the **PocketWallet** Android application ([source repository](https://github.com/ferdoushasanpr/pocketwallet)).

Built with plain **HTML5**, **CSS3**, and **Vanilla JavaScript**—zero external frameworks or build tools required.

---

## Project Structure

```text
pocketwallet-distribution-site/
├── index.html                  # Single-page landing page
├── assets/
│   ├── css/
│   │   └── style.css           # Light-lime & minimal cartoon theme styles
│   ├── js/
│   │   └── main.js             # APK download configuration & UI interactions
│   └── images/
│       ├── app-icon.png        # 512x512 PocketWallet icon
│       ├── app-icon-192.png    # 192x192 favicon / navbar icon
│       └── og-preview.png      # 1200x630 Open Graph social preview
├── README.md
└── .gitignore
```

---

## Configuring the APK Download URL & App Metadata

Open `assets/js/main.js` and edit the configuration block at the top of the file:

```js
const APK_DOWNLOAD_URL = "https://expo.dev/accounts/ferdoushasanpr/projects/pocketwallet/builds/57cd3a83-66c6-49cc-a54f-48a718719fc8";

const APP_METADATA = {
  appName: "PocketWallet",
  version: "1.0.0",
  apkSize: "",            // Optional: e.g. "28 MB"
  minAndroidVersion: "",  // Optional: e.g. "Android 8.0+"
};
```

- **Direct `.apk` links:** If `APK_DOWNLOAD_URL` ends with `.apk`, clicking any download button triggers an automatic file download (`PocketWallet-v<version>.apk`).
- **Hosted build URLs (e.g. Expo EAS):** Clicking any download button opens the build page safely in a new tab (with a toast notification and fallback link).
- **Empty / unconfigured URL:** Displays a friendly fallback message without throwing errors.
- **Optional metadata:** Filling in `apkSize` or `minAndroidVersion` automatically reveals those badges in the download section.

---

## Running Locally

Because this is a pure static site, you can serve it with any static file server:

```bash
# Using Python 3
python3 -m http.server 8080

# Or using Node.js (if installed)
npx serve .
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

---

## Deploying to Cloudflare Pages

1. Push this repository to GitHub (or upload the folder directly in the Cloudflare dashboard).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select your repository.
3. Configure build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root directory)
4. Click **Save and Deploy**.

*(Alternatively, deploy from the CLI with `npx wrangler pages deploy . --project-name pocketwallet-site`.)*

---

## Deploying to GitHub Pages

1. Push the files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
