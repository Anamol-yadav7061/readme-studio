# README Studio

**README Studio** is a beautiful, free, browser-based GitHub profile README builder.  
Answer a few questions, pick your skills, choose a theme — and get a polished `README.md` ready to paste into your GitHub profile.

🔗 **Repo:** https://github.com/Anamol-yadav7061/readme-studio

> Everything runs in your browser. No signup. No data leaves your device.

## ✨ Features

- **Step-by-step wizard** — 6 simple steps (About you, What you do, Skills, Links, Extras, Style)
- **Lots of fields** — name, GitHub username, tagline, bio, location, pronouns, portfolio, what you're working on/learning/building, fun fact, and more
- **Skills picker** — select from popular languages, frameworks, and tools (with icon preview in the generated README)
- **Social & support links** — X/Twitter, LinkedIn, Instagram, YouTube, Dev.to, Medium, Hashnode, Discord, Email, Portfolio, Buy Me a Coffee, Ko-fi
- **Extras** — GitHub stats card, streak stats, top languages, trophies, typing animation banner, visitor/follower badges, random dev quote
- **Custom sections** — add your own banner image, custom typing lines, and an extra section
- **Themes** — Tokyo Night, Radical, Dracula, Gruvbox, GitHub Dark, Nord, One Dark, Transparent
- **Layout options** — left-aligned or centered README
- **Live preview** — see your README update as you type (Preview + Markdown tabs)
- **One-click export** — copy to clipboard or download `README.md`
- **Autosave** — your progress is saved in the browser (localStorage)
- **Sample data** — one click to see a full example
- **Private** — 100% client-side, no backend

## 🚀 How it works

1. Open the app in your browser.
2. Fill in the steps (you can skip anything you want).
3. Pick your skills, socials, theme, and extras.
4. Watch the live preview update on the right.
5. Click **Copy** or **Download** to get your `README.md`.
6. Create a GitHub repo named the same as your username (e.g. `yourname/yourname`).
7. Add the generated `README.md` to that repo — it will show on your GitHub profile.

## 🖥️ Run locally

No build step needed. It's a static web app.

```bash
# clone the repo
git clone https://github.com/Anamol-yadav7061/readme-studio.git
cd readme-studio

# open index.html in your browser
# (or serve it with any static server)
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## 🌐 Deploy (GitHub Pages)

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Set Source to **Deploy from a branch** → `main` → `/ (root)`.
4. Your README Studio will be live.

## 📁 Project structure

```text
.
├── index.html   # App layout
├── style.css    # Styles (dark, responsive UI)
├── app.js       # Wizard logic + README generator
├── README.md
└── LICENSE
```

## 🛠️ Tech

- Plain HTML, CSS, JavaScript (no framework, no build)
- GitHub README stats/services used in generated output:
  - [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
  - [streak-stats](https://github.com/DenverCoder1/github-readme-streak-stats)
  - [skillicons.dev](https://skillicons.dev)
  - [readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg)
  - [github-profile-trophy](https://github.com/ryo-ma/github-profile-trophy)
  - [komarev profile views](https://github.com/antonkomarev/github-profile-views-counter)

## 🤝 Contributing

Ideas and PRs are welcome:
- More README sections/templates
- More themes
- Import existing README
- Drag-and-drop section ordering
- More badges/icons

## License

MIT — see [LICENSE](LICENSE).
