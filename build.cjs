const fs = require("fs"),
  esbuild = require("esbuild");
const read = (f) => fs.readFileSync(f, "utf8");
const font = (name, w, i = "normal") =>
  "node_modules/@fontsource/" +
  name +
  "/files/" +
  name +
  "-latin-" +
  w +
  "-" +
  i +
  ".woff2";
let code = esbuild.buildSync({
  entryPoints: ["game.js"],
  bundle: true,
  write: false,
  minify: true,
  target: "es2020",
  legalComments: "inline",
  loader: { ".bin": "binary", ".webp": "dataurl" },
}).outputFiles[0].text;
const template = read("menu.html");
let page = template
  .replace("STYLE", () => read("style.css"))
  .replace("SCRIPT", () => code.replace(/<\/script/gi, "<\\/script"));
for (const [key, f] of Object.entries({
  COVER: "cover.webp",
  DISPLAY: font("anton", 400),
  SPORT: font("barlow-condensed", 700, "italic"),
  LOGO: font("orbitron", 900),
}))
  page = page.replace("@" + key, fs.readFileSync(f).toString("base64"));
let licenses = [
  "three",
  "@fontsource/anton",
  "@fontsource/barlow-condensed",
  "@fontsource/orbitron",
]
  .map((k) => read("node_modules/" + k + "/LICENSE"))
  .join("\n") +
  "\nPlayer meshes, skin and hair: MakeHuman assets, CC0 1.0, makehumancommunity.org" +
  "\nMotion: the data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. BVH conversion by B. Hahne (cgspeed).";
fs.writeFileSync(
  "Nations26.html",
  page + "\n<!--" + licenses.replaceAll("--", "- -") + "-->",
);

// The same game as a website: separate files, cached by the browser, that can
// be installed and works offline. GitHub Pages serves the docs folder.
(async () => {
  const path = require("path"), crypto = require("crypto"), out = "docs";
  fs.mkdirSync(out, { recursive: true });
  // Only what this script made in a previous run is replaced.
  const list = path.join(out, "files.json");
  if (fs.existsSync(list)) for (const f of JSON.parse(read(list))) if (/^[\w.-]+$/.test(f)) fs.rmSync(path.join(out, f), { force: true });
  const made = [], put = (name, data) => (fs.writeFileSync(path.join(out, name), data), made.push(name), name);
  const hashed = (f) => {
    const data = fs.readFileSync(f), ext = path.extname(f);
    return put(path.basename(f, ext) + "." + crypto.createHash("sha256").update(data).digest("hex").slice(0, 10) + ext, data);
  };
  const bytes = {
    name: "bytes",
    setup(b) {
      b.onLoad({ filter: /\.bin$/ }, (a) => ({ contents: `const r = await fetch(${JSON.stringify("./" + hashed(a.path))}); if (!r.ok) throw Error("players " + r.status); export default new Uint8Array(await r.arrayBuffer());` }));
      b.onLoad({ filter: /\.webp$/ }, (a) => ({ contents: `export default ${JSON.stringify("./" + hashed(a.path))};` }));
    },
  };
  const js = (await esbuild.build({ entryPoints: ["game.js"], bundle: true, write: false, minify: true, format: "esm", target: "es2022", legalComments: "none", plugins: [bytes] })).outputFiles[0].contents;
  const name = put("game." + crypto.createHash("sha256").update(js).digest("hex").slice(0, 10) + ".js", js);
  let css = read("style.css");
  for (const [key, f] of Object.entries({ COVER: "cover.webp", DISPLAY: font("anton", 400), SPORT: font("barlow-condensed", 700, "italic"), LOGO: font("orbitron", 900) }))
    css = css.replace(new RegExp("data:[\\w/]+;base64,@" + key), "./" + hashed(f));
  const head = '<meta name="theme-color" content="#071126"><meta name="description" content="Partite di calcio 3D nel browser, con tastiera, mouse o controller."><link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icon-192.png"><link rel="apple-touch-icon" href="./icon-192.png">';
  put("index.html", template.replace("</head>", () => head + "</head>").replace("STYLE", () => css)
    .replace("<script>SCRIPT</script>", () => `<script type="module" src="./${name}"></script><script>if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("./sw.js")</script>`));
  for (const f of ["icon-192.png", "icon-512.png"]) put(f, fs.readFileSync("web/" + f));
  put("manifest.webmanifest", JSON.stringify({ name: "Nations 26", short_name: "Nations 26", lang: "it", start_url: "./", scope: "./", display: "fullscreen", orientation: "landscape", background_color: "#071126", theme_color: "#071126", icons: [192, 512].map((s) => ({ src: `./icon-${s}.png`, sizes: `${s}x${s}`, type: "image/png" })) }));
  put("LICENZE.txt", licenses);
  put(".nojekyll", "");
  made.sort();
  const keep = ["./", ...made.filter((f) => !/^\.|^LICENZE|^icon-512/.test(f)).map((f) => "./" + f)], version = crypto.createHash("sha256").update(made.map((f) => crypto.createHash("sha256").update(fs.readFileSync(path.join(out, f))).digest("hex")).join()).digest("hex").slice(0, 10);
  // Pages: the network first, so an update arrives at once. The rest never changes name.
  put("sw.js", `const C="nations26-${version}",F=${JSON.stringify(keep)};
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("nations26-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(r.mode==="navigate"?fetch(r).catch(()=>caches.match("./")):caches.match(r).then(m=>m||fetch(r)));});
`);
  fs.writeFileSync(list, JSON.stringify([...made, "files.json"]));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
