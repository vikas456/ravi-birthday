# 🎂 Happy Birthday Ravi

A birthday card web app built in React.

---

## Adding Your Photo

1. Copy your photo into `src/assets/` (create the folder if it doesn't exist).
   ```
   src/assets/ravi-photo.jpg
   ```

2. Open `src/components/CardInsideRight.js` and:
   - Uncomment the import at the top:
     ```js
     import photo from '../assets/ravi-photo.jpg';
     ```
   - Replace the placeholder `<div>` with the `<img>` tag:
     ```jsx
     <img src={photo} alt="Ravi" className="card-photo" />
     ```
   - Delete (or comment out) the `<div className="photo-placeholder">` block.

---

## Running Locally

```bash
npm install
npm start
```

The app opens at http://localhost:3000

---

## Deploying to Vercel

### Option A — Vercel CLI (recommended, ~2 minutes)

1. **Install the Vercel CLI** (if you haven't already):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from the project folder:**
   ```bash
   cd ravi-birthday
   vercel
   ```
   - When prompted, choose **Create a new project**
   - Framework: select **Create React App**
   - Root directory: leave as `.` (current folder)
   - Accept all other defaults

4. Vercel gives you a live URL instantly. Share it with Ravi!

5. **To redeploy** after making changes (e.g. adding the photo):
   ```bash
   vercel --prod
   ```

---

### Option B — Vercel Dashboard (no CLI)

1. Push this project to a GitHub repository.

2. Go to [vercel.com](https://vercel.com) → **Add New Project**

3. Import your GitHub repo.

4. Vercel auto-detects Create React App. Click **Deploy**.

5. Done — every push to `main` will auto-deploy.

---

## Project Structure

```
ravi-birthday/
├── public/
│   └── index.html
├── src/
│   ├── assets/          ← put your photo here
│   ├── components/
│   │   ├── BirthdayCard.js      ← main card + flip logic
│   │   ├── BirthdayCard.css     ← flip animation + layout
│   │   ├── CardFront.js         ← front of card
│   │   ├── CardInsideLeft.js    ← dancers + fireworks panel
│   │   ├── CardInsideRight.js   ← photo + message panel  ← edit this
│   │   ├── Cake.js              ← cake SVG with "30" candle
│   │   ├── Dancers.js           ← WCS dancer silhouettes
│   │   ├── Fireworks.js         ← sparkle burst animation
│   │   └── Fireworks.css        ← burst pulse keyframes
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```
