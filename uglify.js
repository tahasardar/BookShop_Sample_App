const fs = require("fs");
const path = require("path");
const UglifyJS = require("uglify-js");

// Resolve the build output file path dynamically
const buildDirectory = "./build/static/js/";
const buildFiles = fs.readdirSync(buildDirectory);
const jsFile = buildFiles.find(
  (file) => file.startsWith("main.") && file.endsWith(".js")
);
const filePath = path.join(buildDirectory, jsFile);

// Read the built JavaScript file
const code = fs.readFileSync(filePath, "utf8");

// Obfuscate the code
const obfuscatedCode = UglifyJS.minify(code, { mangle: true }).code;

// Write the obfuscated code back to the file
fs.writeFileSync(filePath, obfuscatedCode);

console.log("Code obfuscation completed.");
