// ===== EDIT THIS PART =====
// Put links between the quotes. Anything left empty stays hidden.
const LINKS = {
  Email: "",       // you@example.com
  GitHub: "https://github.com/RamzyCodes101",
  LinkedIn: "",
  Figma: "",
  X: "https://x.com/VocalZeys",
  Instagram: ""
};
// note: the short label beside each project
const PROJECTS = [
  {name:"Shop back-end", note:"Back-end, in progress", text:"A system to help shops manage products, stock and sales. Product search and stock lists work now, and sales come next.", tools:"Now: JavaScript, Node.js. Planned: Express, PostgreSQL, React", url:"https://github.com/RamzyCodes101/shop-backend"},
  {name:"East Legon Innovation Hub", note:"Training centre website", text:"A website for a training centre in Accra that teaches young people digital skills. Visitors can explore each programme and apply online.", tools:"React, TypeScript, Tailwind CSS, Vite", url:"https://www.eastlegoninnovationhub.org/"},
  {name:"Rare Sportswear", note:"Online store", text:"An online store for sportswear, with product pages and checkout.", tools:"WordPress, WooCommerce", url:""},
  {name:"Ayos", note:"NGO website", text:"A website for an NGO that finds young sports talent in schools.", tools:"WordPress, Elementor", url:""},
  {name:"Fashinova", note:"Online store", text:"A fashion store with product pages, a shopping bag and Paystack checkout.", tools:"Next.js, React, TypeScript, Tailwind CSS, Paystack", url:"https://github.com/RamzyCodes101/Fashinova"}
];
const MORE = [
  {name:"Television Ghana", text:"online store, WordPress"},
  {name:"Pouvoir Football Club", text:"agency website, WordPress"},
  {name:"Guessing game", text:"JavaScript", url:"https://github.com/RamzyCodes101/guessing-game"},
  {name:"Tapp Africa", text:"marketing website", url:"https://github.com/RamzyCodes101/Tapp-Africa"}
];
// ===== END OF EDIT PART =====

const $ = s => document.querySelector(s);
const make = (tag, text = "", cls = "") => { const e = document.createElement(tag); e.textContent = text; e.className = cls; return e; };
const link = (text, url) => { const a = make("a", text); a.href = url; return a; };

// Projects
PROJECTS.forEach(p => {
  const row = make("article", "", "project"), body = make("div"), title = make("h3");
  title.append(p.url ? link(p.name, p.url) : p.name);
  body.append(title, make("p", p.text), make("p", p.tools, "tools"));
  row.append(make("div", p.note, "label"), body);
  $("#list").append(row);
});
$("#more").append("More work: ");
MORE.forEach((m, i) => {
  $("#more").append(m.url ? link(m.name, m.url) : m.name, " (" + m.text + ")" + (i < MORE.length - 1 ? ", " : "."));
});

// Contact links
const live = Object.entries(LINKS).filter(([, v]) => v);
live.forEach(([k, v]) => $("#links").append(link(k, k === "Email" ? "mailto:" + v : v)));

// Shop log: asks GitHub for the newest commits, and falls back to a saved list
const SAVED = [
  ["2026-12-29", "Add first HTTP server"],
  ["2026-12-28", "Fix not-found check in getProductById"],
  ["2026-12-28", "Add getProductById with not-found"],
  ["2026-12-28", "Find a product by id"],
  ["2026-12-28", "Rename in-stock filter variable"]
];
function showLog(items, note) {
  $("#log").replaceChildren(...items.map(([date, text]) => {
    const li = make("li"), t = make("time", new Date(date).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"}));
    t.dateTime = date;
    li.append(t, text);
    return li;
  }));
  $("#log-note").textContent = note;
}
showLog(SAVED, "Saved on 31 Dec 2026.");
fetch("https://api.github.com/repos/RamzyCodes101/shop-backend/commits?per_page=5")
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => showLog(data.map(c => [c.commit.author.date.slice(0, 10), c.commit.message.split("\n")[0]]), "Live from GitHub."))
  .catch(() => {});

// Terminal
const COMMANDS = {
  help: () => "projects   what I've built\nshop       what I'm building now\nskills     what I work with\nai         how I use AI\ncontact    how to reach me\nclear      empty the screen",
  projects: () => PROJECTS.map(p => p.name + "\n  " + p.note).join("\n"),
  shop: () => "A Node.js back-end for shops.\nPlanned: Express, PostgreSQL, React\nLatest: " + $("#log li").lastChild.textContent,
  skills: () => "Web: HTML, CSS, JavaScript, React, Node.js, PHP, WordPress\nMobile: React Native, Expo\nDatabases: SQL, MySQL, MongoDB\nTools: Figma, Git, terminal\nLearning: TypeScript",
  ai: () => "I use AI to plan, write and review code.\nSome projects here, and this page, were built with it.",
  contact: () => live.map(([k, v]) => k + ": " + v).join("\n")
};
function run(raw) {
  const c = raw.trim().toLowerCase(), out = $("#out");
  if (!c) return;
  if (c === "clear") return out.replaceChildren();
  const line = make("div", "$ " + c, "cmd");
  out.append(line, make("div", Object.hasOwn(COMMANDS, c) ? COMMANDS[c]() : c + ": command not found. Type help."));
  out.scrollTop = line.offsetTop - out.offsetTop;
}
$("#form").addEventListener("submit", e => { e.preventDefault(); run($("#in").value); $("#in").value = ""; });
document.querySelectorAll(".keys button").forEach(b => b.addEventListener("click", () => run(b.textContent)));
// Types the first command by itself, unless the visitor starts typing or prefers less motion
if (matchMedia("(prefers-reduced-motion: reduce)").matches) run("help");
else {
  const word = "help", box = $("#in");
  let i = 0, stopped = false;
  const stop = () => { if (!stopped) { stopped = true; clearInterval(timer); if (word.startsWith(box.value)) box.value = ""; run("help"); } };
  const timer = setInterval(() => { box.value = word.slice(0, ++i); if (i > word.length + 2) stop(); }, 160);
  box.addEventListener("focus", stop, {once: true});
  document.querySelectorAll(".keys button").forEach(b => b.addEventListener("pointerdown", stop, {once: true}));
}

// Light and dark mode
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $(".theme").textContent = t === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("theme", t); } catch {}
}
let saved; try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$(".theme").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
