/**
 * README Studio
 * A client-side GitHub profile README builder.
 * Everything runs in the browser — no data leaves the page.
 */

(() => {
  'use strict';

  // --------------------------------------------------
  // DATA
  // --------------------------------------------------
  const SKILLS = [
    { id: 'javascript', label: 'JavaScript', icon: 'https://skillicons.dev/icons?i=js' },
    { id: 'typescript', label: 'TypeScript', icon: 'https://skillicons.dev/icons?i=ts' },
    { id: 'python', label: 'Python', icon: 'https://skillicons.dev/icons?i=python' },
    { id: 'java', label: 'Java', icon: 'https://skillicons.dev/icons?i=java' },
    { id: 'c', label: 'C', icon: 'https://skillicons.dev/icons?i=c' },
    { id: 'cpp', label: 'C++', icon: 'https://skillicons.dev/icons?i=cpp' },
    { id: 'csharp', label: 'C#', icon: 'https://skillicons.dev/icons?i=cs' },
    { id: 'go', label: 'Go', icon: 'https://skillicons.dev/icons?i=go' },
    { id: 'rust', label: 'Rust', icon: 'https://skillicons.dev/icons?i=rust' },
    { id: 'php', label: 'PHP', icon: 'https://skillicons.dev/icons?i=php' },
    { id: 'ruby', label: 'Ruby', icon: 'https://skillicons.dev/icons?i=ruby' },
    { id: 'swift', label: 'Swift', icon: 'https://skillicons.dev/icons?i=swift' },
    { id: 'kotlin', label: 'Kotlin', icon: 'https://skillicons.dev/icons?i=kotlin' },
    { id: 'dart', label: 'Dart', icon: 'https://skillicons.dev/icons?i=dart' },
    { id: 'html', label: 'HTML5', icon: 'https://skillicons.dev/icons?i=html' },
    { id: 'css', label: 'CSS3', icon: 'https://skillicons.dev/icons?i=css' },
    { id: 'react', label: 'React', icon: 'https://skillicons.dev/icons?i=react' },
    { id: 'nextjs', label: 'Next.js', icon: 'https://skillicons.dev/icons?i=nextjs' },
    { id: 'vue', label: 'Vue', icon: 'https://skillicons.dev/icons?i=vue' },
    { id: 'angular', label: 'Angular', icon: 'https://skillicons.dev/icons?i=angular' },
    { id: 'svelte', label: 'Svelte', icon: 'https://skillicons.dev/icons?i=svelte' },
    { id: 'tailwind', label: 'Tailwind', icon: 'https://skillicons.dev/icons?i=tailwind' },
    { id: 'bootstrap', label: 'Bootstrap', icon: 'https://skillicons.dev/icons?i=bootstrap' },
    { id: 'nodejs', label: 'Node.js', icon: 'https://skillicons.dev/icons?i=nodejs' },
    { id: 'express', label: 'Express', icon: 'https://skillicons.dev/icons?i=express' },
    { id: 'django', label: 'Django', icon: 'https://skillicons.dev/icons?i=django' },
    { id: 'flask', label: 'Flask', icon: 'https://skillicons.dev/icons?i=flask' },
    { id: 'flutter', label: 'Flutter', icon: 'https://skillicons.dev/icons?i=flutter' },
    { id: 'reactnative', label: 'React Native', icon: 'https://skillicons.dev/icons?i=react' },
    { id: 'mongodb', label: 'MongoDB', icon: 'https://skillicons.dev/icons?i=mongodb' },
    { id: 'mysql', label: 'MySQL', icon: 'https://skillicons.dev/icons?i=mysql' },
    { id: 'postgres', label: 'PostgreSQL', icon: 'https://skillicons.dev/icons?i=postgres' },
    { id: 'firebase', label: 'Firebase', icon: 'https://skillicons.dev/icons?i=firebase' },
    { id: 'sqlite', label: 'SQLite', icon: 'https://skillicons.dev/icons?i=sqlite' },
    { id: 'git', label: 'Git', icon: 'https://skillicons.dev/icons?i=git' },
    { id: 'github', label: 'GitHub', icon: 'https://skillicons.dev/icons?i=github' },
    { id: 'docker', label: 'Docker', icon: 'https://skillicons.dev/icons?i=docker' },
    { id: 'linux', label: 'Linux', icon: 'https://skillicons.dev/icons?i=linux' },
    { id: 'aws', label: 'AWS', icon: 'https://skillicons.dev/icons?i=aws' },
    { id: 'gcp', label: 'GCP', icon: 'https://skillicons.dev/icons?i=gcp' },
    { id: 'azure', label: 'Azure', icon: 'https://skillicons.dev/icons?i=azure' },
    { id: 'vercel', label: 'Vercel', icon: 'https://skillicons.dev/icons?i=vercel' },
    { id: 'figma', label: 'Figma', icon: 'https://skillicons.dev/icons?i=figma' },
    { id: 'vscode', label: 'VS Code', icon: 'https://skillicons.dev/icons?i=vscode' },
    { id: 'androidstudio', label: 'Android Studio', icon: 'https://skillicons.dev/icons?i=androidstudio' },
    { id: 'postman', label: 'Postman', icon: 'https://skillicons.dev/icons?i=postman' }
  ];

  const THEMES = [
    { id: 'tokyonight', name: 'Tokyo Night', desc: 'Cool & popular', color1: '#1a1b27', color2: '#70a5fd', accent: '70a5fd' },
    { id: 'radical', name: 'Radical', desc: 'Bold & vibrant', color1: '#141321', color2: '#fe428e', accent: 'fe428e' },
    { id: 'dracula', name: 'Dracula', desc: 'Dark classic', color1: '#282a36', color2: '#bd93f9', accent: 'bd93f9' },
    { id: 'gruvbox', name: 'Gruvbox', desc: 'Warm retro', color1: '#282828', color2: '#fabd2f', accent: 'fabd2f' },
    { id: 'github_dark', name: 'GitHub Dark', desc: 'Clean & native', color1: '#0d1117', color2: '#58a6ff', accent: '58a6ff' },
    { id: 'nord', name: 'Nord', desc: 'Calm & icy', color1: '#2e3440', color2: '#88c0d0', accent: '88c0d0' },
    { id: 'onedark', name: 'One Dark', desc: 'Editor vibe', color1: '#282c34', color2: '#e06c75', accent: 'e06c75' },
    { id: 'transparent', name: 'Transparent', desc: 'Minimal', color1: '#000000', color2: '#7c8cff', accent: '7c8cff' }
  ];

  const STEPS = [
    { id: 'intro',    label: 'About you',   eyebrow: 'STEP 1 OF 6', title: "Let's start with you",      sub: 'The basics that make your README feel personal and real.' },
    { id: 'work',     label: 'What you do', eyebrow: 'STEP 2 OF 6', title: 'What are you building?',    sub: 'Tell people what you work on, learn, and care about.' },
    { id: 'skills',   label: 'Skills',      eyebrow: 'STEP 3 OF 6', title: 'Your tech stack',           sub: 'Pick the languages, frameworks, and tools you use.' },
    { id: 'socials',  label: 'Links',       eyebrow: 'STEP 4 OF 6', title: 'Where can people find you?',sub: 'Add your socials, portfolio, and support links.' },
    { id: 'extras',   label: 'Extras',      eyebrow: 'STEP 5 OF 6', title: 'Make it yours',             sub: 'Stats, trophies, quotes, GIFs — the fun stuff.' },
    { id: 'style',    label: 'Style & finish', eyebrow: 'STEP 6 OF 6', title: 'Final touches',          sub: 'Pick a theme, tweak the look, then copy or download.' }
  ];

  const DEFAULT_STATE = () => ({
    // intro
    name: '',
    github: '',
    tagline: '',
    location: '',
    portfolio: '',
    workingOn: '',
    // work
    bio: '',
    currentlyLearning: '',
    currentlyBuilding: '',
    lookingToCollaborate: '',
    askMeAbout: '',
    funFact: '',
    pronouns: '',
    // skills
    skills: [],
    // socials
    twitter: '',
    linkedin: '',
    instagram: '',
    youtube: '',
    devto: '',
    medium: '',
    hashnode: '',
    discord: '',
    email: '',
    buymeacoffee: '',
    kofi: '',
    // extras
    showStats: true,
    showStreak: true,
    showTopLangs: true,
    showTrophies: false,
    showQuote: false,
    showVisitors: true,
    showTyping: true,
    typingText: '',
    profileViewsBadge: true,
    bannerUrl: '',
    extraSectionTitle: '',
    extraSectionBody: '',
    // style
    theme: 'tokyonight',
    align: 'left'
  });

  let state = loadState();
  let currentStep = 0;
  let activeTab = 'preview';

  // --------------------------------------------------
  // STORAGE
  // --------------------------------------------------
  function loadState() {
    try {
      const raw = localStorage.getItem('readme-studio-v1');
      if (!raw) return DEFAULT_STATE();
      return { ...DEFAULT_STATE(), ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STATE();
    }
  }
  function saveState() {
    try { localStorage.setItem('readme-studio-v1', JSON.stringify(state)); } catch {}
  }
  function setState(patch) {
    state = { ...state, ...patch };
    saveState();
    updatePreview();
    updateProgress();
  }

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function escAttr(s) { return esc(s).replace(/'/g, '&#39;'); }
  function mdEsc(s) { return String(s || '').replace(/([\\`*_{}\[\]()#+\-.!|>])/g, '\\$1'); }
  function clean(s) { return String(s || '').trim(); }
  function has(s) { return clean(s).length > 0; }
  function githubUser() { return clean(state.github) || 'your-username'; }
  function displayName() { return clean(state.name) || 'Your Name'; }
  function theme() { return THEMES.find(t => t.id === state.theme) || THEMES[0]; }
  function skillById(id) { return SKILLS.find(s => s.id === id); }

  function linesFrom(text) {
    return String(text || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  }

  function computeProgress() {
    let score = 0;
    const total = 10;
    if (has(state.name)) score++;
    if (has(state.github)) score++;
    if (has(state.tagline) || has(state.bio)) score++;
    if (has(state.currentlyLearning) || has(state.currentlyBuilding) || has(state.workingOn)) score++;
    if (state.skills.length > 0) score++;
    if (has(state.twitter) || has(state.linkedin) || has(state.instagram) || has(state.youtube) || has(state.email) || has(state.portfolio) || has(state.devto) || has(state.medium)) score++;
    if (has(state.funFact) || has(state.askMeAbout)) score++;
    if (state.showStats || state.showStreak || state.showTopLangs) score++;
    if (has(state.buymeacoffee) || has(state.kofi) || state.showVisitors || state.showTyping) score++;
    if (has(state.location) || has(state.pronouns) || has(state.bannerUrl)) score++;
    return Math.round((score / total) * 100);
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function isSafeUrl(url) {
    const u = clean(url);
    if (!u) return false;
    return /^https?:\/\/.+/i.test(u);
  }

  function normalizeHandle(value) {
    let v = clean(value);
    v = v.replace(/^https?:\/\/(www\.)?/i, '');
    v = v.replace(/^(x\.com|twitter\.com|linkedin\.com\/in|github\.com|instagram\.com|youtube\.com\/@|dev\.to|medium\.com\/@|hashnode\.com\/@)\//i, '');
    v = v.replace(/^@/, '');
    v = v.replace(/\/+$/, '');
    return v;
  }

  function fullUrl(value, prefix) {
    const v = clean(value);
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    return prefix + normalizeHandle(v);
  }

  // --------------------------------------------------
  // MARKDOWN GENERATOR
  // --------------------------------------------------
  function generateMarkdown() {
    const t = theme();
    const user = githubUser();
    const name = displayName();
    const center = state.align === 'center';
    const alignTagOpen = center ? '<div align="center">\n\n' : '';
    const alignTagClose = center ? '\n\n</div>' : '';
    const out = [];

    // Banner
    if (isSafeUrl(state.bannerUrl)) {
      if (center) {
        out.push(`<p align="center"><img src="${clean(state.bannerUrl)}" alt="banner" width="100%" /></p>`);
      } else {
        out.push(`![banner](${clean(state.bannerUrl)})`);
      }
      out.push('');
    }

    // Typing banner
    if (state.showTyping && has(state.github)) {
      const defaultLines = [
        `Hi, I'm ${name}`,
        has(state.tagline) ? state.tagline : 'Welcome to my GitHub profile',
        has(state.currentlyBuilding) ? `Building: ${state.currentlyBuilding}` : 'Always learning something new'
      ];
      const custom = linesFrom(state.typingText);
      const lines = (custom.length ? custom : defaultLines).slice(0, 4);
      const typingUrl = 'https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=' + t.accent + '&center=' + (center ? 'true' : 'false') + '&vCenter=true&random=false&width=700&lines=' + encodeURIComponent(lines.join(';').replace(/;/g, ';')).replace(/%3B/g, ';');
      // Build proper lines param
      const linesParam = lines.map(l => encodeURIComponent(l)).join('&lines=');
      const typingFinal = `https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=${t.accent}&center=${center ? 'true' : 'false'}&vCenter=true&width=700&lines=${linesParam}`;
      if (center) {
        out.push(`<p align="center">`);
        out.push(`  <img src="${typingFinal}" alt="Typing SVG" />`);
        out.push(`</p>`);
      } else {
        out.push(`[![Typing SVG](${typingFinal})](https://git.io/typing-svg)`);
      }
      out.push('');
    }

    // Heading & tagline
    if (center) {
      out.push(`<h1 align="center">Hi, I'm ${mdEsc(name)} 👋</h1>`);
      if (has(state.tagline)) out.push(`<p align="center"><b>${mdEsc(state.tagline)}</b></p>`);
      if (has(state.location) || has(state.pronouns)) {
        const bits = [];
        if (has(state.location)) bits.push(`📍 ${mdEsc(state.location)}`);
        if (has(state.pronouns)) bits.push(`🗣️ ${mdEsc(state.pronouns)}`);
        out.push(`<p align="center">${bits.join(' &nbsp;•&nbsp; ')}</p>`);
      }
    } else {
      out.push(`# Hi, I'm ${mdEsc(name)} 👋`);
      out.push('');
      if (has(state.tagline)) {
        out.push(`**${mdEsc(state.tagline)}**`);
        out.push('');
      }
      const bits = [];
      if (has(state.location)) bits.push(`📍 ${mdEsc(state.location)}`);
      if (has(state.pronouns)) bits.push(`🗣️ ${mdEsc(state.pronouns)}`);
      if (bits.length) { out.push(bits.join(' &nbsp;•&nbsp; ')); out.push(''); }
    }

    // Badges row
    const badges = [];
    if (state.profileViewsBadge && has(state.github)) {
      badges.push(`[![Profile Views](https://komarev.com/ghpvc/?username=${encodeURIComponent(user)}&label=Profile%20views&color=${t.accent}&style=flat)](https://github.com/${encodeURIComponent(user)})`);
    }
    if (state.showVisitors && has(state.github)) {
      badges.push(`[![GitHub followers](https://img.shields.io/github/followers/${encodeURIComponent(user)}?label=Followers&style=flat&color=${t.accent})](https://github.com/${encodeURIComponent(user)})`);
    }
    if (badges.length) {
      if (center) {
        out.push(`<p align="center">`);
        out.push(`  ${badges.join(' ')}`);
        out.push(`</p>`);
      } else {
        out.push(badges.join(' '));
      }
      out.push('');
    }

    // About
    const aboutLines = [];
    if (has(state.bio)) aboutLines.push(mdEsc(state.bio));
    if (has(state.workingOn)) aboutLines.push(`- 🔭 I'm currently working on **${mdEsc(state.workingOn)}**`);
    if (has(state.currentlyBuilding)) aboutLines.push(`- 🛠️ I'm building **${mdEsc(state.currentlyBuilding)}**`);
    if (has(state.currentlyLearning)) aboutLines.push(`- 🌱 I'm currently learning **${mdEsc(state.currentlyLearning)}**`);
    if (has(state.lookingToCollaborate)) aboutLines.push(`- 🤝 I'm looking to collaborate on **${mdEsc(state.lookingToCollaborate)}**`);
    if (has(state.askMeAbout)) aboutLines.push(`- 💬 Ask me about **${mdEsc(state.askMeAbout)}**`);
    if (has(state.email)) aboutLines.push(`- 📫 Reach me at **${mdEsc(state.email)}**`);
    if (has(state.portfolio)) aboutLines.push(`- 🌐 Portfolio: [${mdEsc(clean(state.portfolio))}](${fullUrl(state.portfolio, 'https://')})`);
    if (has(state.funFact)) aboutLines.push(`- ⚡ Fun fact: **${mdEsc(state.funFact)}**`);

    if (aboutLines.length) {
      out.push('## About me');
      out.push('');
      out.push(aboutLines.join('\n'));
      out.push('');
    }

    // Skills
    if (state.skills.length > 0) {
      out.push('## Languages & Tools');
      out.push('');
      const icons = state.skills.map(id => skillById(id)).filter(Boolean);
      if (icons.length) {
        const iconList = icons.map(s => s.id).join(',');
        const iconUrl = `https://skillicons.dev/icons?i=${iconList}&perline=10`;
        if (center) {
          out.push(`<p align="center">`);
          out.push(`  <a href="https://skillicons.dev">`);
          out.push(`    <img src="${iconUrl}" alt="Skills" />`);
          out.push(`  </a>`);
          out.push(`</p>`);
        } else {
          out.push(`[![My Skills](${iconUrl})](https://skillicons.dev)`);
        }
        out.push('');
      }
    }

    // Socials
    const socials = [];
    const tw = normalizeHandle(state.twitter);
    const li = normalizeHandle(state.linkedin);
    const ig = normalizeHandle(state.instagram);
    const yt = normalizeHandle(state.youtube);
    const dev = normalizeHandle(state.devto);
    const med = normalizeHandle(state.medium);
    const hash = normalizeHandle(state.hashnode);
    const dc = clean(state.discord);

    if (tw) socials.push(`[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/${encodeURIComponent(tw)})`);
    if (li) socials.push(`[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/${encodeURIComponent(li)})`);
    if (ig) socials.push(`[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/${encodeURIComponent(ig)})`);
    if (yt) socials.push(`[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtube.com/@${encodeURIComponent(yt)})`);
    if (dev) socials.push(`[![Dev.to](https://img.shields.io/badge/dev.to-0A0A0A?style=for-the-badge&logo=devdotto&logoColor=white)](https://dev.to/${encodeURIComponent(dev)})`);
    if (med) socials.push(`[![Medium](https://img.shields.io/badge/Medium-12100E?style=for-the-badge&logo=medium&logoColor=white)](https://medium.com/@${encodeURIComponent(med)})`);
    if (hash) socials.push(`[![Hashnode](https://img.shields.io/badge/Hashnode-2962FF?style=for-the-badge&logo=hashnode&logoColor=white)](https://hashnode.com/@${encodeURIComponent(hash)})`);
    if (dc) socials.push(`[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/users/${encodeURIComponent(dc)})`);
    if (has(state.email)) socials.push(`[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:${encodeURIComponent(clean(state.email))})`);
    if (has(state.portfolio)) socials.push(`[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=vercel&logoColor=white)](${fullUrl(state.portfolio, 'https://')})`);

    if (socials.length) {
      out.push('## Connect with me');
      out.push('');
      if (center) {
        out.push(`<p align="center">`);
        out.push(`  ${socials.join(' ')}`);
        out.push(`</p>`);
      } else {
        out.push(socials.join(' '));
      }
      out.push('');
    }

    // GitHub stats
    const statBlocks = [];
    if (has(state.github)) {
      if (state.showStats) {
        statBlocks.push(`<img src="https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(user)}&show_icons=true&theme=${encodeURIComponent(t.id)}&hide_border=true&border_radius=10" alt="GitHub Stats" height="165" />`);
      }
      if (state.showTopLangs) {
        statBlocks.push(`<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(user)}&layout=compact&theme=${encodeURIComponent(t.id)}&hide_border=true&border_radius=10" alt="Top Languages" height="165" />`);
      }
    }

    if (statBlocks.length) {
      out.push('## GitHub Stats');
      out.push('');
      if (center) {
        out.push(`<p align="center">`);
        statBlocks.forEach(b => out.push(`  ${b}`));
        out.push(`</p>`);
      } else {
        out.push(`<p>`);
        statBlocks.forEach(b => out.push(`  ${b}`));
        out.push(`</p>`);
      }
      out.push('');
    }

    if (state.showStreak && has(state.github)) {
      out.push(center ? `<p align="center">` : `<p>`);
      out.push(`  <img src="https://streak-stats.demolab.com?user=${encodeURIComponent(user)}&theme=${encodeURIComponent(t.id)}&hide_border=true&border_radius=10" alt="GitHub Streak" />`);
      out.push(`</p>`);
      out.push('');
    }

    if (state.showTrophies && has(state.github)) {
      out.push('## Trophies');
      out.push('');
      out.push(center ? `<p align="center">` : `<p>`);
      out.push(`  <img src="https://github-profile-trophy.vercel.app/?username=${encodeURIComponent(user)}&theme=${encodeURIComponent(t.id === 'github_dark' ? 'darkhub' : t.id === 'transparent' ? 'flat' : t.id)}&no-frame=true&row=1&column=7" alt="Trophies" />`);
      out.push(`</p>`);
      out.push('');
    }

    // Support
    const support = [];
    if (has(state.buymeacoffee)) {
      const b = normalizeHandle(state.buymeacoffee);
      support.push(`<a href="https://www.buymeacoffee.com/${encodeURIComponent(b)}"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="45" alt="Buy Me A Coffee" /></a>`);
    }
    if (has(state.kofi)) {
      const k = normalizeHandle(state.kofi);
      support.push(`<a href="https://ko-fi.com/${encodeURIComponent(k)}"><img src="https://storage.ko-fi.com/cdn/kofi3.png?v=3" height="45" alt="Ko-fi" /></a>`);
    }
    if (support.length) {
      out.push('## Support');
      out.push('');
      if (center) {
        out.push(`<p align="center">`);
        support.forEach(s => out.push(`  ${s}`));
        out.push(`</p>`);
      } else {
        out.push(`<p>`);
        support.forEach(s => out.push(`  ${s}`));
        out.push(`</p>`);
      }
      out.push('');
    }

    // Extra section
    if (has(state.extraSectionTitle) || has(state.extraSectionBody)) {
      out.push(`## ${mdEsc(clean(state.extraSectionTitle) || 'More about me')}`);
      out.push('');
      if (has(state.extraSectionBody)) {
        out.push(clean(state.extraSectionBody));
        out.push('');
      }
    }

    // Quote
    if (state.showQuote) {
      out.push('## Dev Quote');
      out.push('');
      if (center) out.push(`<p align="center">`);
      out.push(`  <img src="https://quotes-github-readme.vercel.app/api?type=horizontal&theme=${encodeURIComponent(t.id === 'github_dark' ? 'dark' : t.id === 'transparent' ? 'light' : t.id)}" alt="Random Dev Quote" />`);
      if (center) out.push(`</p>`);
      out.push('');
    }

    // Footer
    out.push('---');
    out.push('');
    if (center) {
      out.push(`<p align="center">Made with ❤️ using <a href="https://github.com/Anamol-yadav7061/readme-studio">README Studio</a></p>`);
    } else {
      out.push(`Made with ❤️ using [README Studio](https://github.com/Anamol-yadav7061/readme-studio)`);
    }
    out.push('');

    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  // --------------------------------------------------
  // PREVIEW RENDERER (simple markdown -> HTML)
  // --------------------------------------------------
  function renderMarkdown(md) {
    if (!md || !md.trim()) {
      return `<div class="empty-state"><div class="empty-icon">✨</div><h3>Your README will appear here</h3><p>Start filling the form on the left and watch it come alive.</p></div>`;
    }
    // We'll render a friendly HTML preview by parsing our own generated structure.
    // For robustness we also fall back to a basic markdown-to-html for user-typed blocks.
    let html = '';
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let i = 0;
    let inCode = false;
    let codeBuf = [];
    let inList = false;
    let paraBuf = [];

    function flushPara() {
      if (paraBuf.length) {
        const text = paraBuf.join(' ').trim();
        if (text) html += `<p>${inlineFormat(text)}</p>`;
        paraBuf = [];
      }
    }
    function flushList() {
      if (inList) { html += '</ul>'; inList = false; }
    }

    function inlineFormat(s) {
      // images
      s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => `<img src="${escAttr(url)}" alt="${escAttr(alt)}" loading="lazy" />`);
      // links
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => `<a href="${escAttr(url)}" target="_blank" rel="noopener">${inlineFormatText(text)}</a>`);
      // bold
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      // inline code
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      return s;
    }
    function inlineFormatText(s) {
      return s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
    }

    while (i < lines.length) {
      const line = lines[i];

      // fenced code
      if (line.trim().startsWith('```')) {
        if (!inCode) {
          flushPara(); flushList();
          inCode = true; codeBuf = [];
        } else {
          html += `<pre><code>${esc(codeBuf.join('\n'))}</code></pre>`;
          inCode = false; codeBuf = [];
        }
        i++; continue;
      }
      if (inCode) { codeBuf.push(line); i++; continue; }

      // HTML block lines (our generator emits these)
      const trimmed = line.trim();
      if (trimmed.startsWith('<p align="center">') || trimmed.startsWith('<h1 align="center">') ||
          trimmed.startsWith('<p align="left">') || trimmed.startsWith('<p>') ||
          trimmed.startsWith('<a href="https://skillicons.dev">') || trimmed.startsWith('<img src="https://skillicons.dev') ||
          trimmed.startsWith('<img src="https://github-readme-stats') || trimmed.startsWith('<img src="https://streak-stats') ||
          trimmed.startsWith('<img src="https://github-profile-trophy') || trimmed.startsWith('<img src="https://quotes-github-readme') ||
          trimmed.startsWith('<a href="https://www.buymeacoffee') || trimmed.startsWith('<a href="https://ko-fi')) {
        flushPara(); flushList();
        // Collect contiguous HTML lines
        let block = line;
        // if it's a <p ...> that might span multiple lines
        if (trimmed.startsWith('<p') && !trimmed.includes('</p>')) {
          i++;
          while (i < lines.length && !lines[i].includes('</p>')) { block += '\n' + lines[i]; i++; }
          if (i < lines.length) { block += '\n' + lines[i]; }
          html += sanitizePreviewHtml(block);
          i++; continue;
        }
        if (trimmed.startsWith('<h1') && trimmed.includes('</h1>')) {
          html += sanitizePreviewHtml(trimmed);
          i++; continue;
        }
        // single line html
        html += sanitizePreviewHtml(line);
        i++; continue;
      }

      // heading
      const hm = line.match(/^(#{1,3})\s+(.*)$/);
      if (hm) {
        flushPara(); flushList();
        const level = hm[1].length;
        html += `<h${level}>${inlineFormat(esc(hm[2]))}</h${level}>`;
        i++; continue;
      }

      // hr
      if (/^---+$/.test(trimmed)) {
        flushPara(); flushList();
        html += '<hr />';
        i++; continue;
      }

      // blockquote
      if (trimmed.startsWith('> ')) {
        flushPara(); flushList();
        html += `<blockquote>${inlineFormat(esc(trimmed.slice(2)))}</blockquote>`;
        i++; continue;
      }

      // list
      const lm = line.match(/^[-*]\s+(.*)$/);
      if (lm) {
        flushPara();
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inlineFormat(esc(lm[1]))}</li>`;
        i++; continue;
      } else {
        flushList();
      }

      // empty line
      if (trimmed === '') {
        flushPara();
        i++; continue;
      }

      // paragraph text
      paraBuf.push(esc(trimmed));
      i++;
    }

    if (inCode) html += `<pre><code>${esc(codeBuf.join('\n'))}</code></pre>`;
    flushPara(); flushList();

    return `<div class="md-body">${html}</div>`;
  }

  function sanitizePreviewHtml(block) {
    // Allow only a small set of tags/attrs we generate ourselves.
    // This is for preview only (not executed). We still escape unknown bits.
    // Since we generate this HTML, we can pass it through with basic URL guarding.
    // Block <img src="..."> and <a href="..."> with unsafe URLs.
    let safe = block;
    // neutralize script-ish stuff
    safe = safe.replace(/<\s*script/gi, '&lt;script');
    safe = safe.replace(/on\w+\s*=/gi, 'data-blocked=');
    safe = safe.replace(/javascript:/gi, '');
    // convert markdown images that slipped through
    safe = safe.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => `<img src="${escAttr(url)}" alt="${escAttr(alt)}" loading="lazy" />`);
    // apply inline markdown inside text nodes of our generated blocks (bold/links)
    safe = safe.replace(/\*\*([^*<]+)\*\*/g, '<strong>$1</strong>');
    return safe;
  }

  // --------------------------------------------------
  // UI: FORM STEPS
  // --------------------------------------------------
  function buildStepNav() {
    const nav = document.getElementById('stepNav');
    nav.innerHTML = STEPS.map((s, idx) => `
      <button class="step-nav-item ${idx === currentStep ? 'active' : ''}" data-step="${idx}">
        <span class="step-nav-num">${idx + 1}</span>
        <span class="step-nav-label">${s.label}</span>
        <svg class="step-nav-check" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    `).join('');
    nav.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)));
    });
  }

  function buildDots() {
    const dots = document.getElementById('stepDots');
    dots.innerHTML = STEPS.map((_, idx) => `<div class="step-dot ${idx === currentStep ? 'active' : ''}" data-dot="${idx}"></div>`).join('');
  }

  function fieldInput(id, label, placeholder, opts = {}) {
    const value = escAttr(state[id] || '');
    const type = opts.type || 'text';
    const full = opts.full ? 'full' : '';
    const hint = opts.hint ? `<div class="field-hint">${opts.hint}</div>` : '';
    const opt = opts.optional ? '<span class="opt">(optional)</span>' : '';
    const mono = opts.mono ? 'input-mono' : '';
    return `
      <div class="field ${full}">
        <label for="f_${id}">${label} ${opt}</label>
        ${hint}
        <input class="input ${mono}" type="${type}" id="f_${id}" data-field="${id}" placeholder="${escAttr(placeholder)}" value="${value}" autocomplete="off" spellcheck="false" />
      </div>
    `;
  }

  function fieldTextarea(id, label, placeholder, opts = {}) {
    const value = esc(state[id] || '');
    const full = opts.full ? 'full' : '';
    const hint = opts.hint ? `<div class="field-hint">${opts.hint}</div>` : '';
    const opt = opts.optional ? '<span class="opt">(optional)</span>' : '';
    const rows = opts.rows || 4;
    return `
      <div class="field ${full}">
        <label for="f_${id}">${label} ${opt}</label>
        ${hint}
        <textarea class="textarea" id="f_${id}" data-field="${id}" placeholder="${escAttr(placeholder)}" rows="${rows}">${value}</textarea>
      </div>
    `;
  }

  function renderStepContent() {
    const container = document.getElementById('formContainer');
    const step = STEPS[currentStep];
    let inner = '';

    if (step.id === 'intro') {
      inner = `
        <div class="step-heading">
          <h2>The basics</h2>
          <p>Just the essentials. Your name and GitHub username are enough to generate a great README.</p>
        </div>
        <div class="field-grid">
          ${fieldInput('name', 'Your name', 'e.g. Anamol Yadav')}
          ${fieldInput('github', 'GitHub username', 'e.g. anamol-yadav', { hint: 'This powers your stats, streak, and profile links.', mono: true })}
          ${fieldInput('tagline', 'Tagline / headline', 'e.g. Full-stack developer who loves clean UI', { full: true, hint: 'One line that describes what you do.' })}
          ${fieldInput('location', 'Location', 'e.g. India', { optional: true })}
          ${fieldInput('pronouns', 'Pronouns', 'e.g. he/him', { optional: true })}
          ${fieldInput('portfolio', 'Portfolio / website', 'e.g. https://your-site.com', { full: true, optional: true, mono: true })}
        </div>
      `;
    }

    if (step.id === 'work') {
      inner = `
        <div class="step-heading">
          <h2>What you do</h2>
          <p>These show up as bullet points in your README. Fill the ones that fit — skip the rest.</p>
        </div>
        <div class="field-grid">
          ${fieldTextarea('bio', 'Short bio', 'A few lines about yourself...', { full: true, optional: true, rows: 3, hint: 'Optional. A small intro paragraph above the bullets.' })}
          ${fieldInput('workingOn', '🔭 Currently working on', 'e.g. a cool open-source project')}
          ${fieldInput('currentlyBuilding', '🛠️ Currently building', 'e.g. README Studio')}
          ${fieldInput('currentlyLearning', '🌱 Currently learning', 'e.g. C++, React, System Design')}
          ${fieldInput('lookingToCollaborate', '🤝 Looking to collaborate on', 'e.g. open-source web tools')}
          ${fieldInput('askMeAbout', '💬 Ask me about', 'e.g. JavaScript, Python, Linux, Android')}
          ${fieldInput('funFact', '⚡ Fun fact', 'e.g. I debug with coffee and curiosity')}
        </div>
      `;
    }

    if (step.id === 'skills') {
      const chips = SKILLS.map(s => {
        const selected = state.skills.includes(s.id) ? 'selected' : '';
        return `
          <button type="button" class="chip ${selected}" data-skill="${s.id}" title="${escAttr(s.label)}">
            <span>${esc(s.label)}</span>
          </button>
        `;
      }).join('');
      inner = `
        <div class="step-heading">
          <h2>Your tech stack</h2>
          <p>Click to select the languages, frameworks, and tools you know. You can pick as many as you like.</p>
        </div>
        <div class="field full" style="margin-bottom: 14px;">
          <label>Selected: <span id="skillCount" style="color:#9aa8ff;font-weight:700;">${state.skills.length}</span> <span class="opt">(click to toggle)</span></label>
        </div>
        <div class="chip-group" id="skillChips">${chips}</div>
        <div style="margin-top:18px;">
          <button class="btn btn-ghost btn-small" id="btnClearSkills">Clear skills</button>
        </div>
      `;
    }

    if (step.id === 'socials') {
      inner = `
        <div class="step-heading">
          <h2>Where can people find you?</h2>
          <p>Drop your usernames or full links. Leave blank anything you don't use.</p>
        </div>
        <div class="field-grid">
          ${fieldInput('twitter', 'X (Twitter) username', 'e.g. your_handle', { mono: true })}
          ${fieldInput('linkedin', 'LinkedIn username', 'e.g. your-name', { mono: true })}
          ${fieldInput('instagram', 'Instagram username', 'e.g. your_handle', { mono: true })}
          ${fieldInput('youtube', 'YouTube username', 'e.g. yourchannel', { mono: true })}
          ${fieldInput('devto', 'Dev.to username', 'e.g. yourname', { mono: true })}
          ${fieldInput('medium', 'Medium username', 'e.g. yourname', { mono: true })}
          ${fieldInput('hashnode', 'Hashnode username', 'e.g. yourname', { mono: true })}
          ${fieldInput('discord', 'Discord user ID / name', 'e.g. yourname', { mono: true })}
          ${fieldInput('email', 'Email address', 'e.g. you@example.com', { mono: true })}
          ${fieldInput('buymeacoffee', 'Buy Me a Coffee username', 'e.g. yourname', { optional: true, mono: true })}
          ${fieldInput('kofi', 'Ko-fi username', 'e.g. yourname', { optional: true, mono: true })}
        </div>
      `;
    }

    if (step.id === 'extras') {
      inner = `
        <div class="step-heading">
          <h2>Make it yours</h2>
          <p>Pick the extras you want in your README. Stats need your GitHub username to work.</p>
        </div>

        <div class="field full" style="margin-bottom:18px;">
          <label>Profile extras</label>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>GitHub stats card</h4>
              <p>Shows your GitHub stats (stars, commits, PRs, etc.).</p>
            </div>
            <button type="button" class="toggle ${state.showStats ? 'on' : ''}" data-toggle="showStats" aria-label="Toggle stats"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Streak stats</h4>
              <p>Shows your contribution streak.</p>
            </div>
            <button type="button" class="toggle ${state.showStreak ? 'on' : ''}" data-toggle="showStreak" aria-label="Toggle streak"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Top languages card</h4>
              <p>Shows the languages you use most on GitHub.</p>
            </div>
            <button type="button" class="toggle ${state.showTopLangs ? 'on' : ''}" data-toggle="showTopLangs" aria-label="Toggle top languages"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Profile trophies</h4>
              <p>Shows GitHub profile trophies.</p>
            </div>
            <button type="button" class="toggle ${state.showTrophies ? 'on' : ''}" data-toggle="showTrophies" aria-label="Toggle trophies"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Typing animation banner</h4>
              <p>An animated typing line at the top of your README. Looks dhakad.</p>
            </div>
            <button type="button" class="toggle ${state.showTyping ? 'on' : ''}" data-toggle="showTyping" aria-label="Toggle typing"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Visitor / follower badges</h4>
              <p>Shows profile views and follower count badges.</p>
            </div>
            <button type="button" class="toggle ${state.showVisitors ? 'on' : ''}" data-toggle="showVisitors" aria-label="Toggle visitors"></button>
          </div>
          <div class="toggle-row">
            <div class="toggle-info">
              <h4>Random dev quote</h4>
              <p>Adds a fun random dev quote card at the bottom.</p>
            </div>
            <button type="button" class="toggle ${state.showQuote ? 'on' : ''}" data-toggle="showQuote" aria-label="Toggle quote"></button>
          </div>
        </div>

        <div class="field-grid">
          ${fieldTextarea('typingText', 'Custom typing lines', 'Hi, I am Anamol\nI build cool stuff\nOpen to collaboration', { full: true, optional: true, rows: 3, hint: 'One line per row. Used in the typing animation (leave empty for auto). Max 4 lines recommended.' })}
          ${fieldInput('bannerUrl', 'Banner image URL', 'https://.../banner.png', { full: true, optional: true, mono: true, hint: 'Optional. A banner image shown at the very top (use a direct image URL).' })}
          ${fieldInput('extraSectionTitle', 'Extra section title', 'e.g. Fun stuff / My goals', { optional: true })}
          ${fieldTextarea('extraSectionBody', 'Extra section content', 'Write anything you want here (markdown supported)...', { full: true, optional: true, rows: 4, hint: 'Add any custom section: goals, blog posts, joke, anything.' })}
        </div>
      `;
    }

    if (step.id === 'style') {
      const themeCards = THEMES.map(t => `
        <button type="button" class="theme-card ${state.theme === t.id ? 'selected' : ''}" data-theme="${t.id}">
          <div class="theme-swatch" style="background: linear-gradient(135deg, ${t.color1} 0%, ${t.color2} 100%);"></div>
          <span>${t.name}</span>
          <p>${t.desc}</p>
        </button>
      `).join('');

      inner = `
        <div class="step-heading">
          <h2>Final touches</h2>
          <p>Pick a theme for your stats cards and choose the layout. Then copy or download your README.</p>
        </div>

        <div class="field full" style="margin-bottom: 20px;">
          <label>Stats theme</label>
          <div class="field-hint" style="margin-bottom:10px;">This theme is applied to GitHub stats, streak, trophies, and typing color.</div>
          <div class="theme-grid" id="themeGrid">${themeCards}</div>
        </div>

        <div class="field full" style="margin-bottom: 20px;">
          <label>Layout alignment</label>
          <div class="chip-group" id="alignGroup">
            <button type="button" class="chip ${state.align === 'left' ? 'selected' : ''}" data-align="left">⬅️ Left aligned</button>
            <button type="button" class="chip ${state.align === 'center' ? 'selected' : ''}" data-align="center">↔️ Centered</button>
          </div>
        </div>

        <div class="field full">
          <label>You're all set 🎉</label>
          <div class="field-hint" style="margin-bottom:12px;">Your README is ready. Copy it or download the file, then paste it into your GitHub profile repo (<code>username/username</code>) as <code>README.md</code>.</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnCopy2">Copy README</button>
            <button class="btn btn-ghost" id="btnDownload2">Download README.md</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="form-step active" data-step-panel="${step.id}">
        ${inner}
      </div>
    `;

    bindStepInputs();
  }

  function bindStepInputs() {
    // Text inputs / textareas
    document.querySelectorAll('[data-field]').forEach(el => {
      const field = el.dataset.field;
      const handler = () => {
        setState({ [field]: el.value });
      };
      el.addEventListener('input', handler);
    });

    // Skills
    document.querySelectorAll('[data-skill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.skill;
        const next = state.skills.includes(id)
          ? state.skills.filter(s => s !== id)
          : [...state.skills, id];
        setState({ skills: next });
        // update UI
        btn.classList.toggle('selected', next.includes(id));
        const count = document.getElementById('skillCount');
        if (count) count.textContent = next.length;
      });
    });

    const clearSkills = document.getElementById('btnClearSkills');
    if (clearSkills) {
      clearSkills.addEventListener('click', () => {
        setState({ skills: [] });
        document.querySelectorAll('[data-skill]').forEach(b => b.classList.remove('selected'));
        const count = document.getElementById('skillCount');
        if (count) count.textContent = '0';
      });
    }

    // Toggles
    document.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggle;
        const next = !state[key];
        setState({ [key]: next });
        btn.classList.toggle('on', next);
      });
    });

    // Themes
    document.querySelectorAll('[data-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        setState({ theme: btn.dataset.theme });
        document.querySelectorAll('[data-theme]').forEach(b => b.classList.toggle('selected', b.dataset.theme === state.theme));
      });
    });

    // Align
    document.querySelectorAll('[data-align]').forEach(btn => {
      btn.addEventListener('click', () => {
        setState({ align: btn.dataset.align });
        document.querySelectorAll('[data-align]').forEach(b => b.classList.toggle('selected', b.dataset.align === state.align));
      });
    });

    // Step-local actions
    const copy2 = document.getElementById('btnCopy2');
    if (copy2) copy2.addEventListener('click', copyMarkdown);
    const dl2 = document.getElementById('btnDownload2');
    if (dl2) dl2.addEventListener('click', downloadMarkdown);
  }

  // --------------------------------------------------
  // NAV / PROGRESS
  // --------------------------------------------------
  function goToStep(idx) {
    currentStep = Math.max(0, Math.min(STEPS.length - 1, idx));
    const step = STEPS[currentStep];
    document.getElementById('stepEyebrow').textContent = step.eyebrow;
    document.getElementById('stepTitle').textContent = step.title;
    document.getElementById('stepSub').textContent = step.sub;
    document.getElementById('stepCount').textContent = `${currentStep + 1} / ${STEPS.length}`;

    // nav
    document.querySelectorAll('.step-nav-item').forEach((el, i) => {
      el.classList.toggle('active', i === currentStep);
    });
    // dots
    document.querySelectorAll('.step-dot').forEach((el, i) => {
      el.classList.toggle('active', i === currentStep);
      el.classList.toggle('done', i < currentStep);
    });

    // prev/next
    document.getElementById('btnPrev').disabled = currentStep === 0;
    const next = document.getElementById('btnNext');
    if (currentStep === STEPS.length - 1) {
      next.innerHTML = `Done <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    } else {
      next.innerHTML = `Next <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    }

    renderStepContent();
    updateProgress();
    // scroll form panel top on mobile
    const panel = document.querySelector('.form-panel');
    if (panel && window.innerWidth < 980) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      document.querySelector('.panel-inner').scrollTop = 0;
    }
  }

  function updateProgress() {
    const pct = computeProgress();
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressPct').textContent = pct + '%';

    // mark nav items as done based on whether that section has data
    const completion = [
      has(state.name) || has(state.github) || has(state.tagline),
      has(state.bio) || has(state.workingOn) || has(state.currentlyLearning) || has(state.currentlyBuilding) || has(state.askMeAbout) || has(state.funFact),
      state.skills.length > 0,
      has(state.twitter) || has(state.linkedin) || has(state.instagram) || has(state.youtube) || has(state.email) || has(state.devto) || has(state.medium) || has(state.portfolio),
      has(state.bannerUrl) || has(state.extraSectionBody) || has(state.typingText) || state.showTrophies || state.showQuote,
      true
    ];
    document.querySelectorAll('.step-nav-item').forEach((el, i) => {
      el.classList.toggle('done', completion[i] && i !== currentStep);
    });
  }

  // --------------------------------------------------
  // PREVIEW / EXPORT
  // --------------------------------------------------
  function getMarkdown() {
    return generateMarkdown();
  }

  function updatePreview() {
    const md = getMarkdown();
    const render = document.getElementById('previewRender');
    const code = document.getElementById('markdownCode');
    const count = document.getElementById('charCount');
    if (render) render.innerHTML = renderMarkdown(md);
    if (code) code.textContent = md;
    if (count) count.textContent = md.length.toLocaleString() + ' characters';
  }

  async function copyMarkdown() {
    const md = getMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      showCopied();
      toast('README copied to clipboard!');
      burstConfetti();
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showCopied();
        toast('README copied to clipboard!');
        burstConfetti();
      } catch {
        toast('Could not copy. Please copy from the Markdown tab.');
      }
      document.body.removeChild(ta);
    }
  }

  function showCopied() {
    const label = document.getElementById('copyLabel');
    const btn = document.getElementById('btnCopy');
    if (label) label.textContent = 'Copied!';
    if (btn) btn.style.borderColor = '#5ee6a0';
    setTimeout(() => {
      if (label) label.textContent = 'Copy';
      if (btn) btn.style.borderColor = '';
    }, 1600);
  }

  function downloadMarkdown() {
    const md = getMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('README.md downloaded!');
    burstConfetti();
  }

  // --------------------------------------------------
  // SAMPLE / RESET
  // --------------------------------------------------
  function fillSample() {
    state = {
      ...DEFAULT_STATE(),
      name: 'Anamol Yadav',
      github: 'Anamol-yadav7061',
      tagline: 'Developer who loves building useful tools and clean UIs.',
      location: 'India',
      portfolio: 'https://github.com/Anamol-yadav7061',
      pronouns: 'he/him',
      bio: 'I enjoy turning ideas into real projects and learning by building.',
      workingOn: 'cool open-source tools',
      currentlyBuilding: 'README Studio',
      currentlyLearning: 'C++, JavaScript, and System Design',
      lookingToCollaborate: 'open-source web and CLI tools',
      askMeAbout: 'C++, Linux, Termux, JavaScript, and Android projects',
      funFact: 'I can spend hours polishing small details until they feel just right.',
      skills: ['cpp','python','javascript','html','css','nodejs','git','github','linux','vscode','androidstudio'],
      twitter: '',
      linkedin: '',
      instagram: '',
      youtube: '',
      devto: '',
      medium: '',
      hashnode: '',
      discord: '',
      email: '',
      buymeacoffee: '',
      kofi: '',
      showStats: true,
      showStreak: true,
      showTopLangs: true,
      showTrophies: false,
      showQuote: true,
      showVisitors: true,
      showTyping: true,
      typingText: "Hi, I'm Anamol Yadav\nI build useful tools\nAlways learning, always shipping",
      profileViewsBadge: true,
      bannerUrl: '',
      extraSectionTitle: 'My Goal',
      extraSectionBody: 'Build projects that are simple, useful, and worth starring.',
      theme: 'tokyonight',
      align: 'center'
    };
    saveState();
    renderStepContent();
    updatePreview();
    updateProgress();
    toast('Sample data filled. Make it yours!');
  }

  function resetAll() {
    if (!confirm('Clear all fields and start fresh?')) return;
    state = DEFAULT_STATE();
    saveState();
    renderStepContent();
    updatePreview();
    updateProgress();
    toast('All cleared.');
  }

  // --------------------------------------------------
  // CONFETTI (small, dependency-free)
  // --------------------------------------------------
  function burstConfetti() {
    const colors = ['#7c8cff', '#a78bfa', '#5ee6a0', '#f6c76e', '#ff7ab6', '#7dd3fc'];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const size = 6 + Math.random() * 7;
      p.style.position = 'fixed';
      p.style.left = (50 + (Math.random() - 0.5) * 20) + 'vw';
      p.style.bottom = '28px';
      p.style.width = size + 'px';
      p.style.height = (size * (0.6 + Math.random() * 0.8)) + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.borderRadius = Math.random() > 0.5 ? '2px' : '50%';
      p.style.pointerEvents = 'none';
      p.style.zIndex = '999';
      p.style.opacity = '1';
      document.body.appendChild(p);
      const dx = (Math.random() - 0.5) * 260;
      const dy = -(180 + Math.random() * 260);
      const rot = (Math.random() - 0.5) * 720;
      const dur = 900 + Math.random() * 700;
      const anim = p.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(0.2,0.8,0.2,1)', fill: 'forwards' });
      anim.onfinish = () => p.remove();
    }
  }

  // --------------------------------------------------
  // TABS / EVENTS
  // --------------------------------------------------
  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.ptab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.getElementById('previewRender').style.display = tab === 'preview' ? 'block' : 'none';
    document.getElementById('previewMarkdown').style.display = tab === 'markdown' ? 'block' : 'none';
  }

  function bindGlobalEvents() {
    document.getElementById('btnNext').addEventListener('click', () => {
      if (currentStep < STEPS.length - 1) {
        goToStep(currentStep + 1);
      } else {
        copyMarkdown();
      }
    });
    document.getElementById('btnPrev').addEventListener('click', () => goToStep(currentStep - 1));
    document.getElementById('btnCopy').addEventListener('click', copyMarkdown);
    document.getElementById('btnDownload').addEventListener('click', downloadMarkdown);
    document.getElementById('btnSample').addEventListener('click', fillSample);
    document.getElementById('btnReset').addEventListener('click', resetAll);

    document.querySelectorAll('.ptab').forEach(btn => {
      btn.addEventListener('click', () => setTab(btn.dataset.tab));
    });

    // keyboard: ctrl+enter to copy
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        copyMarkdown();
      }
    });
  }

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  function init() {
    buildStepNav();
    buildDots();
    bindGlobalEvents();
    goToStep(0);
    setTab('preview');
    updatePreview();
    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
