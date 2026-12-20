const $ = (id) => document.getElementById(id);
function add(parent, tag, text = "", cls = "") {
  let e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  parent.append(e);
  return e;
}
function tags(box, p) {
  box.replaceChildren();
  p.stack.forEach((t) => add(box, "span", t));
}
function show(p) {
  $("category").textContent = p.category;
  $("name").textContent = p.name;
  $("problem").textContent = p.problem;
  $("method").textContent = p.method;
  $("evidence").textContent = p.evidence;
  tags($("tech"), p);
  $("source").href = p.url;
  const links = $("extras");
  links.replaceChildren();
  if (projects.indexOf(p) < 6)
    add(links, "a", "Case study →").href = "cases.html#" + p.name.toLowerCase();
  if (["Pulse", "Gauge"].includes(p.name))
    add(links, "a", "Open demo ↗").href = p.name.toLowerCase() + ".html";
  $("detail").showModal();
  $("detail").scrollTop = 0;
}
$("close").onclick = () => $("detail").close();
$("detail").onclick = (e) => {
  if (e.target === $("detail") && !$("detail").matches(":hover"))
    $("detail").close();
};
function art(i) {
  const c = ["#47dfff", "#b699ff", "#50f1c0", "#ffb16d", "#ff94c8", "#7dbbff"][
    i
  ];
  let pic = "";
  if (i === 0)
    for (let y of [42, 22, 2]) {
      pic +=
        '<g transform="translate(0 ' +
        y +
        ')"><path d="M75 48 150 13 225 48 150 83Z" fill="#0c3957"/><path d="M75 48 150 13 225 48 150 83Z" fill="url(#a0)"/><path d="M75 48v6l75 35 75-35v-6M150 83v6" opacity=".6"/></g>';
    }
  if (i === 1) {
    for (let x of [-78, 0, 78]) {
      pic +=
        '<path d="M150 38 V60 Q150 68 ' +
        (150 + x / 2) +
        " 68 T" +
        (150 + x) +
        ' 78V101"/>';
    }
    for (let [x, y] of [
      [150, 32],
      [72, 110],
      [150, 110],
      [228, 110],
    ])
      pic +=
        '<g transform="translate(' +
        x +
        " " +
        y +
        ')"><rect x="-18" y="-18" width="36" height="36" rx="8" fill="#261f49"/><rect x="-18" y="-18" width="36" height="36" rx="8" fill="url(#a1)"/><circle r="5" fill="#e1dcff"/></g>';
  }
  if (i === 2)
    for (let j = 0; j <= 60; j++) {
      let t = (j - 30) / 30,
        h =
          3 +
          Math.pow(1 - Math.abs(t), 0.7) *
            (13 + 38 * Math.cos(8 * t) ** 2) *
            (0.5 + 0.5 * Math.sin(j * 12.23) ** 2);
      pic +=
        '<path stroke-width="2.8" stroke-linecap="round" d="M' +
        (30 + j * 4) +
        " " +
        (75 - h) +
        "v" +
        2 * h +
        '"/>';
    }
  if (i === 4)
    pic =
      '<path stroke-width="4" d="M75 110a75 75 0 0 1 150 0 M150 110l41-52"/><circle cx="150" cy="110" r="7"/><path d="M150 35v15M97 57l11 11M203 57l-11 11"/>';
  if (i === 5)
    for (let y of [42, 75, 108])
      pic +=
        '<path d="M45 ' +
        y +
        'h205l-9 -9m9 9l-9 9"/><circle fill="#163a65" cx="' +
        (y * 1.7 + 12) +
        '" cy="' +
        y +
        '" r="9"/>';
  if (i === 3)
    pic =
      '<rect x="101" y="23" width="130" height="88" rx="9" fill="url(#a3)"/><rect x="70" y="40" width="135" height="86" rx="8" fill="#211e27"/><rect x="70" y="40" width="135" height="86" rx="8" fill="url(#a3)"/><path d="M70 59H205M87 76h72M87 87h51M87 98h58"/><path stroke-width="4" stroke-linecap="round" d="M82 50h.5m7 0h.5m7 0h.5"/><path d="M175 85l36 19-16 4-6 15z" fill="#fff1d2"/>';
  return (
    '<svg class="art" aria-hidden="true" viewBox="0 0 300 150"><defs><linearGradient id="a' +
    i +
    '" x2="1" y2="1"><stop stop-color="' +
    c +
    '" stop-opacity=".65"/><stop offset="1" stop-color="' +
    c +
    '" stop-opacity=".03"/></linearGradient><radialGradient id="r' +
    i +
    '"><stop stop-color="' +
    c +
    '" stop-opacity=".23"/><stop offset="1" stop-color="' +
    c +
    '" stop-opacity=".03"/></radialGradient><pattern id="g' +
    i +
    '" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".7" fill="' +
    c +
    '" opacity=".35"/></pattern></defs><rect width="300" height="150" fill="url(#r' +
    i +
    ')"/><rect width="300" height="150" fill="url(#g' +
    i +
    ')"/><g fill="none" stroke="' +
    c +
    '" stroke-width="1.5" stroke-linejoin="round">' +
    pic +
    "</g></svg>"
  );
}
projects.slice(0, 6).forEach((p, i) => {
  let b = add($("featured"), "button", "", "card");
  b.innerHTML = art(i);
  let body = add(b, "span", "", "body");
  add(body, "b", p.name);
  add(body, "span", p.label);
  tags(add(body, "span", "", "tags"), p);
  b.onclick = () => show(p);
});
function filter(category) {
  $("results").replaceChildren();
  for (let b of $("filters").children)
    b.setAttribute("aria-pressed", String(category === b.dataset.cat));
  for (let p of projects.filter(
    (p) => category === "All" || p.category === category,
  )) {
    let b = add($("results"), "button", "", "project");
    add(b, "b", p.name);
    add(b, "span", p.label);
    add(b, "small", p.category);
    b.onclick = () => show(p);
  }
}
for (let cat of ["All", ...new Set(projects.map((p) => p.category))]) {
  let b = add(
    $("filters"),
    "button",
    cat +
      "  " +
      projects.filter((p) => cat === "All" || p.category === cat).length,
  );
  b.dataset.cat = cat;
  b.onclick = () => filter(cat);
}
filter("All");
function menu(open) {
  $("links").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", String(open));
}
$("menu").onclick = () => menu(!$("links").classList.contains("open"));
$("links").onclick = () => menu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
function theme(light) {
  document.documentElement.dataset.theme = light ? "light" : "dark";
  $("theme").setAttribute(
    "aria-label",
    light ? "Switch to dark theme" : "Switch to light theme",
  );
  try {
    localStorage.setItem("pk-theme", light ? "light" : "dark");
  } catch {}
  paint();
}
$("theme").onclick = () =>
  theme(document.documentElement.dataset.theme === "dark");

// Orthographic projection. Cache the static globe and animate only route markers.
const canvas = $("earth"),
  ctx = canvas.getContext("2d"),
  base = document.createElement("canvas"),
  pen = base.getContext("2d");
let paths = [],
  R,
  X,
  Y,
  W,
  H,
  playing = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  raf;
const rad = Math.PI / 180;
function project(lon, lat) {
  let a = (lon - 9) * rad,
    b = lat * rad,
    c = 34 * rad;
  return [
    X + R * Math.cos(b) * Math.sin(a),
    Y -
      R * (Math.cos(c) * Math.sin(b) - Math.sin(c) * Math.cos(b) * Math.cos(a)),
    Math.sin(c) * Math.sin(b) + Math.cos(c) * Math.cos(b) * Math.cos(a),
  ];
}
function dot(c, x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}
function glow(c, x, y, r, color) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  dot(c, x, y, r, g);
}
function paint() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  if (!W || !H) return;
  let d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = base.width = W * d;
  canvas.height = base.height = H * d;
  pen.setTransform(d, 0, 0, d, 0, 0);
  ctx.setTransform(d, 0, 0, d, 0, 0);
  R = Math.min(W * 0.375, H * 0.379);
  X = W * 0.51;
  Y = H * 0.51;

  let seed = 39;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < 320; i++)
    dot(
      pen,
      rand() * W,
      rand() * H,
      rand() * 0.95,
      "rgba(76,166,232," + rand() * 0.54 + ")",
    );
  pen.save();
  pen.translate(X, Y);
  for (let i = 0; i < 3; i++) {
    pen.beginPath();
    pen.ellipse(
      0,
      0,
      R * (1.04 + i * 0.105),
      R * (1.04 + i * 0.105),
      0,
      0,
      Math.PI * 2,
    );
    pen.strokeStyle = "#4b9ee332";
    pen.lineWidth = 0.8;
    pen.setLineDash(i === 1 ? [2, 7] : []);
    pen.stroke();
  }
  pen.restore();
  let g = pen.createRadialGradient(X - R * 0.39, Y - R * 0.55, 0, X, Y, R);
  g.addColorStop(0, "#154b78");
  g.addColorStop(0.74, "#092344");
  g.addColorStop(0.97, "#081a33");
  g.addColorStop(1, "#195682");
  pen.shadowColor = "#2287e952";
  pen.shadowBlur = 24;
  dot(pen, X, Y, R, g);
  pen.shadowBlur = 0;
  pen.strokeStyle = "#419cd740";
  pen.lineWidth = 0.7;
  for (let i = 0; i < 36; i++) {
    pen.beginPath();
    let last = false;
    for (let j = -180; j <= 180; j += 2) {
      let [x, y, z] =
        i < 24 ? project(i * 15, j / 2) : project(j, (i - 30) * 15);
      if (z > 0) last ? pen.lineTo(x, y) : pen.moveTo(x, y);
      last = z > 0;
    }
    pen.stroke();
  }
  for (let lat = -89; lat < 90; lat += 0.88) {
    let gap = 0.88 / Math.cos(lat * rad);
    for (let lon = -180; lon < 180; lon += gap) {
      let n = (Math.round(lat * 2) + 180) * 720 + Math.round(lon * 2) + 360;
      if (!(land.charCodeAt(n >> 3) & (1 << (n % 8)))) continue;
      let [x, y, z] = project(lon, lat);
      if (z <= 0) continue;
      let f = rand();
      dot(
        pen,
        x,
        y,
        R * (0.0033 + f * 0.0019),
        f > 0.82 ? "#74ecee" : f > 0.45 ? "#3eaace" : "#2681c4",
      );
    }
  }
  const home = project(21, 52.23);
  paths = [];
  for (let [lon, lat, swing] of [
    [-74, 40.7, -0.49],
    [-46, -23, -0.27],
    [55, 25, 0.23],
    [77, 28, 0.32],
    [28, -26, 0.34],
    [-0.12, 51.5, -0.22],
    [72, 19, -0.38],
    [-9, 38, -0.3],
  ]) {
    let [x, y] = project(lon, lat),
      [a, b] = home,
      m = (x + a) / 2 + R * swing * 0.58,
      n = Math.min(y, b) - R * (0.15 + Math.abs(swing) * 0.79);
    paths.push([a, b, m, n, x, y]);
    pen.beginPath();
    pen.moveTo(a, b);
    pen.quadraticCurveTo(m, n, x, y);
    pen.strokeStyle = "#68edebac";
    pen.lineWidth = 1.1;
    pen.stroke();
    glow(pen, x, y, 13, "#5bf8f8");
    dot(pen, x, y, 2.4, "#e1ffff");
  }
  let [x, y] = home;
  glow(pen, x, y, 22, "#58fff6");
  dot(pen, x, y, 4, "white");
  pen.beginPath();
  pen.moveTo(x + 6, y - 5);
  pen.lineTo(x + R * 0.32, y - R * 0.23);
  pen.lineTo(x + R * 0.48, y - R * 0.23);
  pen.strokeStyle = "#79ffe9";
  pen.stroke();
  let size = Math.max(9, R * 0.046);
  pen.font = "bold " + size + "px monospace";
  pen.fillStyle = "#06172a";
  pen.fillRect(x + R * 0.48, y - R * 0.23 - size, 5 * size, 2 * size);
  pen.fillStyle = "#96fff4";
  pen.fillText(
    "NETWORK",
    x + R * 0.48 + size * 0.7,
    y - R * 0.23 + size * 0.35,
  );
  render(0);
}
function render(t) {
  ctx.drawImage(base, 0, 0, W, H);
  paths.forEach(([a, b, m, n, x, y], i) => {
    let u = (t / 4400 + i * 0.174) % 1,
      v = 1 - u;
    let l = a * v * v + 2 * m * u * v + x * u * u,
      h = b * v * v + 2 * n * u * v + y * u * u;
    glow(ctx, l, h, 8, "#61ffff");
    dot(ctx, l, h, 1.8, "white");
  });
}
function animate(t) {
  render(t);
  raf = requestAnimationFrame(animate);
}
function toggle() {
  cancelAnimationFrame(raf);
  $("motion").innerHTML =
    '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><path d="' +
    (playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1v10l9-5z") +
    '"/></svg>';
  $("motion").setAttribute(
    "aria-label",
    playing ? "Pause animation" : "Play animation",
  );
  if (playing && !document.hidden) raf = requestAnimationFrame(animate);
}
$("motion").onclick = () => {
  playing = !playing;
  toggle();
};
document.addEventListener("visibilitychange", toggle);
new ResizeObserver(paint).observe(canvas);
let saved = false;
try {
  saved = localStorage.getItem("pk-theme") === "light";
} catch {}
theme(saved);
toggle();
