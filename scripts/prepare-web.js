
const fs = require("fs");
const path = require("path");

const root = process.cwd();
const output = path.join(root, "www");

const excluded = new Set([
  ".git",
  ".github",
  "node_modules",
  "android",
  "www",
  "scripts",
  "package.json",
  "package-lock.json",
  "capacitor.config.json"
]);

if (fs.existsSync(output)) {
  fs.rmSync(output, { recursive: true, force: true });
}

fs.mkdirSync(output, { recursive: true });

function copyDirectory(source, destination) {
  const items = fs.readdirSync(source, {
    withFileTypes: true
  });

  for (const item of items) {
    if (excluded.has(item.name)) continue;

    const sourcePath = path.join(source, item.name);
    const destinationPath = path.join(destination, item.name);

    if (item.isDirectory()) {
      fs.mkdirSync(destinationPath, { recursive: true });
      copyDirectory(sourcePath, destinationPath);
    } else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

copyDirectory(root, output);

if (!fs.existsSync(path.join(output, "index.html"))) {
  throw new Error("index.html not found!");
}

console.log("Gameplay2 web files prepared successfully!");
