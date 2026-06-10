const fs = require("fs");
const path = require("path");

const rootDir = path.join(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const entries = [
  "index.html",
  "ads.txt",
  "robots.txt",
  "sitemap.xml",
  "assets",
  "css",
  "guides",
  "js",
  "pages"
];

function copyEntry(entry) {
  const source = path.join(rootDir, entry);
  const destination = path.join(distDir, entry);

  if (!fs.existsSync(source)) {
    return;
  }

  fs.cpSync(source, destination, {
    recursive: true,
    force: true,
    dereference: true
  });
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
entries.forEach(copyEntry);

console.log(`Built static site into ${distDir}`);
