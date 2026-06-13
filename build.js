const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const distDir = path.join(rootDir, "dist");
const siteDir = path.join(rootDir, "site");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

fs.copyFileSync(path.join(rootDir, "app.js"), path.join(distDir, "app.js"));

if (fs.existsSync(path.join(siteDir, "index.html"))) {
  fs.copyFileSync(path.join(siteDir, "index.html"), path.join(distDir, "index.html"));
}

const buildInfo = {
  project: "student-github-actions-lab",
  artifact: "build-output",
  generatedAt: new Date().toISOString(),
  files: fs.readdirSync(distDir)
};

fs.writeFileSync(
  path.join(distDir, "build-info.json"),
  JSON.stringify(buildInfo, null, 2),
  "utf8"
);

console.log("Build completed successfully.");
console.log(`Generated files: ${buildInfo.files.join(", ")}`);
