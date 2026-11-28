import "./style.css";
import "./fix.css";
import "./login.css";

const A = "/assets/";
const nav = [
  ["⌂", "Home", "/"],
  ["✧", "Asset", "/creation/assets"],
  ["☷", "Prompts", "/prompts"],
  ["♙", "Agent", "/agent"],
  ["▣", "CLI & Plugin", "/cli"],
  ["◫", "Canvas", "/canvas"],
  ["⬡", "Mini-Apps", "/mini-apps"],
  ["♫", "Music Video", "/music-video"],
  ["◇", "Subscription", "/subscribe"],
  ["▣", "API Platform", "https://platform.pixverse.ai/"],
  ["⌁", "Growth Studio", "https://growth.pixverse.ai/"],
  ["◉", "PixVerse World", "https://world.pixverse.video/"],
  ["♧", "PixVerse Game", "https://game.pixverse.ai/"],
];
const tools = [
  ["canvas.webp", "Canvas", "Build complex video workflows", "/canvas"],
  ["music.webp", "Music Video", "Bring music to life with AI", "/music-video"],
  [
    "growth.webp",
    "Growth Studio",
    "Create ads that drive results",
    "https://growth.pixverse.ai/",
  ],
  [
    "remix.webp",
    "Video Remix",
    "Swap, transform, and remix any video",
    "/mini-apps/polyjuice",
  ],
  [
    "upscale.webp",
    "AI Upscale",
    "Upscale media with sharper details",
    "/mini-apps/media-enhancement",
  ],
  [
    "lip-sync.webp",
    "Avatar Lip Sync",
    "Make your avatar speak in sync",
    "/mini-apps/avatar-lip-sync",
  ],
  [
    "editor.webp",
    "Image Region Editor",
    "Edit image regions with AI",
    "/mini-apps/image-region-editor",
  ],
  [
    "sound.webp",
    "Sound Effect Generator",
    "Add AI sound effects to videos",
    "/mini-apps/sound-effect-generator",
  ],
  [
    "extend.webp",
    "Magic Extend",
    "Expand your image with AI",
    "/mini-apps/magic-extend",
  ],
  [
    "resize.webp",
    "Video Resize",
    "Expand videos to fit new formats",
    "/mini-apps/video-expand",
  ],
  [
    "storyboard.webp",
    "Storyboard",
    "Turn text or a shot into storyboards",
    "/mini-apps/director-shots",
  ],
];
tools.splice(1, 2, tools[2], tools[1]);
const shorts = [
  "Rendered Summer Lights",
  "The Crossing",
  "The Sleeping Giant",
  "Detective Dog",
  "THE PLANET DEVOURERS",
  "Let's go back to summer with ai",
  "SMOKING KILLER",
  "Age of Kingdoms: Blood Revenge",
  "RISE OF THE EAGLE",
  "SHADOW BEHIND THE MASK",
  "NOCTA: The Ghost DJ",
  "THE DEAD REEF (2026)",
];
const state = {
  expanded: innerWidth > 1360 || innerWidth <= 650,
  mode: "Generate",
  kind: "Video",
  tab: "Image & Text",
  prompt: "",
  slide: 0,
  modal: false,
  banner: true,
};
const icon = (s) => {
  const file =
    {
      "⌂": "home",
      "✧": "asset",
      "☷": "prompts",
      "♙": "agent",
      "▣": "cli-plugin",
      "◫": "canvas",
      "⬡": "mini-apps",
      "♫": "music-video",
      "◇": "subscription",
      "⌁": "growth-studio",
      "◉": "pixverse-world",
      "♧": "pixverse-game",
    }[s] || "home";
  return `<span class="nav-icon" aria-hidden="true"><img src="${A}icons/${file}.svg" alt=""/></span>`;
};
function render() {
  document.querySelector("#app").innerHTML =
    `${state.banner ? `<div class="top-banner"><span>🖤 <b>Black Friday, Big Savings!</b> Get up to 59% off annual plans + bonus credits & model perks. Grab your deal and hit render 👉</span><span class="countdown">3d : 03 : 33 : 15</span><button data-action="banner" aria-label="Close">×</button></div>` : ""}<div class="shell ${state.expanded ? "expanded" : ""}"><aside class="sidebar"><div class="brand"><img src="${A}logo.svg" alt=""/><strong>PixVerse</strong></div><button class="collapse" data-action="expand" aria-label="${state.expanded ? "Collapse" : "Expand"} Navigation">${state.expanded ? "‹" : "☰"}</button><nav aria-label="Main">${nav.map(([i, n, h], idx) => `<a class="nav-item ${idx === 0 ? "selected" : ""} ${idx === 8 || idx === 9 ? "separator" : ""}" href="${h}" title="${n}">${icon(i)}<span>${n}</span></a>`).join("")}</nav><div class="sidebar-bottom"><div class="account"><button class="login" data-action="login">${state.expanded ? "Log In" : icon("♙")}</button><p>New here? <a href="/register">Sign up free</a></p><button class="credits" data-action="login">🎁 <span>Earn Credits</span></button></div><div class="social"><span>♪</span><span>𝕏</span><span>▣</span><span>♟</span></div><small>Terms | © PixVerse 2026</small></div></aside><main><section class="hero"><h2>What do you want to create today?</h2><div class="mode" aria-label="Generate / Canvas">${["Generate", "Canvas"].map((m) => `<button data-mode="${m}" class="${state.mode === m ? "active" : ""}">${m}</button>`).join("")}</div><div class="creator-wrap"><div class="kind-rail">${[
      ["Video", "▣"],
      ["Image", "▧"],
      ["Audio", "≋"],
      ["Agent", "♙"],
    ]
      .map(
        ([n, i]) =>
          `<button class="${state.kind === n ? "active" : ""}" data-kind="${n}" title="${n}" aria-label="${n}">${i}</button>`,
      )
      .join(
        "",
      )}</div><div class="creator"><div class="tabs">${(state.kind === "Video" ? ["Image & Text", "Reference", "Transition", "Template", "Modify", "Extend", "Motion Control"] : state.kind === "Image" ? ["Image & Text", "Reference", "Template", "Modify"] : state.kind === "Audio" ? ["Audio", "Sound Effect"] : ["Agent"]).map((t, i) => `<button data-tab="${t}" class="${state.tab === t ? "active" : ""}"><span>${["◩", "♧", "◇", "▣", "◈", "◌", "♧"][i]}</span> ${t}</button>`).join("")}</div><div class="prompt-row"><button class="add" data-action="upload" title="Add image">+</button><textarea id="prompt" placeholder="Describe the content you want to create with PixVerse AI">${state.prompt}</textarea></div><div class="creator-footer"><button class="model-pill" data-action="model">${state.prompt ? "V5.5" : ""}</button><button class="create" data-action="create" ${!state.prompt.trim() ? "disabled" : ""}>${state.prompt ? "Create" : "↑"}</button></div></div></div></section><section class="quick"><a class="feature-hero" href="/discover/3"><img src="${A}hero.webp" alt="PixLight Official Selection"/></a><div class="tool-grid" id="tool-grid">${tools.map(([img, title, sub, href]) => `<a class="tool" href="${href}"><img src="${A}${img}" alt=""/><span><b>${title}</b><small>${sub}</small></span></a>`).join("")}</div><button class="next" data-action="next" aria-label="Next">›</button></section><section class="sale"><span>✦ &nbsp; BLACK FRIDAY &nbsp; ✦</span><h2>UP TO <em>59%</em> OFF</h2><p>Big scenes. Little spend.</p><a href="/subscribe">View Plan Deals</a><a href="/subscribe/blackfriday2026">Event Details</a></section>${[
      ["Shorts", "View All", "/discover/285"],
      ["Template", "All Templates", "/discover/3"],
      ["Challenge", "View All", "/discover/176"],
    ]
      .map(
        ([title, link, href], j) =>
          `<section class="collection"><div class="section-head"><h2>${title}</h2><a href="${href}">${link} →</a></div><div class="cards">${shorts
            .slice(j * 4, j * 4 + 4)
            .map(
              (name, i) =>
                `<a href="/discover/${j === 0 ? "285" : j === 1 ? "3" : "176"}" class="card"><img src="${A}short-${j * 4 + i + 1}.webp" alt="${name}"/><div><small>PixVerse Creator</small><h3>${name}</h3></div></a>`,
            )
            .join("")}</div></section>`,
      )
      .join(
        "",
      )}<section class="explore"><h2>Explore More AI Features</h2><div>${tools.map(([, name, , href]) => `<a href="${href}">${name}</a>`).join("")}</div></section></main></div>${state.modal ? `<div class="overlay" data-action="dismiss"><div class="dialog" role="dialog" aria-modal="true" aria-label="Log in"><button class="close" data-action="dismiss">×</button><img src="${A}logo.svg" alt=""/><h2>Welcome to PixVerse</h2><p>Log in to start creating with AI</p><button data-action="dismiss">Continue with Google</button><button data-action="dismiss">Continue with Email</button><small>By continuing, you agree to the Terms of Service and Privacy Policy.</small></div></div>` : ""}`;
  if (innerWidth <= 650)
    document.querySelector(".hero h2").innerHTML =
      "What do<br>you<br>want to<br>create<br>today?";
  document.querySelectorAll("[data-tab]").forEach((button) => {
    const file = button.dataset.tab
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replaceAll(/^-|-$/g, "");
    const icon = button.querySelector("span");
    if (icon) icon.innerHTML = `<img src="${A}icons/tab-${file}.svg" alt=""/>`;
  });
  document.querySelectorAll("[data-kind]").forEach((button) => {
    button.innerHTML = `<img src="${A}icons/kind-${button.dataset.kind.toLowerCase()}.png" alt=""/>`;
  });
  const grid = document.querySelector("#tool-grid");
  grid.scrollLeft = state.slide * 304;
  document.querySelector("#prompt").addEventListener("input", (e) => {
    state.prompt = e.target.value;
    const btn = document.querySelector(".create");
    btn.disabled = !state.prompt.trim();
    btn.textContent = state.prompt.trim() ? "Create" : "↑";
    document.querySelector(".model-pill").textContent = state.prompt.trim()
      ? "V5.5"
      : "";
  });
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(
    "[data-action],[data-mode],[data-kind],[data-tab]",
  );
  if (!b) return;
  const { action, mode, kind, tab } = b.dataset;
  if (action === "expand") state.expanded = !state.expanded;
  if (action === "banner") state.banner = false;
  if (action === "login" || action === "create") state.modal = true;
  if (action === "dismiss") state.modal = false;
  if (action === "next") state.slide = (state.slide + 1) % 3;
  if (action === "upload") document.querySelector("#file").click();
  if (action === "model") state.modal = true;
  if (mode) {
    state.mode = mode;
    if (mode === "Canvas") {
      location.href = "/canvas";
      return;
    }
  }
  if (kind) {
    state.kind = kind;
    state.tab = kind === "Video" || kind === "Image" ? "Image & Text" : kind;
  }
  if (tab) state.tab = tab;
  if (action !== "upload") render();
});
document.body.insertAdjacentHTML(
  "beforeend",
  '<input id="file" type="file" accept="image/*,video/*" hidden>',
);
document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest("[data-action=login],[data-action=create]")) {
      e.stopImmediatePropagation();
      location.href = "/login";
    }
  },
  true,
);
if (location.pathname === "/login") {
  document.querySelector("#app").innerHTML =
    `<div class="login-page"><img class="login-scene" src="${A}login-scene.webp" alt=""/><div class="login-panel"><div class="language">◎ &nbsp; English</div><img class="login-brand" src="${A}logo.svg" alt="PixVerse"/><h1>Welcome to PixVerse</h1><p>New here? &nbsp;<a href="/register">Sign up free</a></p><div class="login-options"><button>🌐 &nbsp; Continue with Google</button><button> &nbsp; Continue with Apple</button><button>◉ &nbsp; Continue with Discord</button></div><div class="or">or</div><form><input aria-label="Email or Username" placeholder="✉  Email or Username"/><div class="password"><input type="password" aria-label="Password" placeholder="♙  Password"/><button type="button" id="toggle-password" aria-label="Show password">◉</button></div><a class="forgot" href="/forgot-password">Forgot your password?</a><button class="submit" type="submit">Log In</button><label><input type="checkbox" required/> I confirm I'm 18 or older and accept the <u>Terms of Service</u>. See our <u>Privacy Policy</u> for how we process your data.</label></form></div></div>`;
  document.querySelector("#toggle-password").onclick = () => {
    const input = document.querySelector(".password input");
    input.type = input.type === "password" ? "text" : "password";
  };
  document.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    alert("This local prototype does not connect to a PixVerse account.");
  };
} else render();
