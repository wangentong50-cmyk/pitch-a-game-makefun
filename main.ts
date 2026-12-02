import * as fs from "node:fs";
const line = "GRAVEYARD SHIFT: you run the afterlife's lost-and-found. Every ghost wants its stuff back - and the stuff wants revenge.";
fs.mkdirSync("/output", {recursive:true});
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
