const fs = require("fs");
const jsx = fs.readFileSync("src/pages/FormBuilder/FormBuilder.jsx", "utf8");
const css = fs.readFileSync("src/pages/FormBuilder/FormBuilder.css", "utf8");

const set = new Set();
const re = /className="([^"${}]+)"/g;
let m;
while ((m = re.exec(jsx))) {
  m[1].split(/\s+/).forEach((c) => c && set.add(c));
}

const missing = [...set].filter(
  (c) => !css.includes("." + c) && !css.includes("." + c + " ") && !css.includes("." + c + ".")
);
console.log("MISSING classes used in JSX but not in FormBuilder.css:");
missing.forEach((c) => console.log("- " + c));