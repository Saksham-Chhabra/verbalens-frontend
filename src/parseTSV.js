import fs from "fs";

export function readLiarTSV(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");

  // split lines & remove empty ones
  const lines = raw.split("\n").filter((line) => line.trim().length);

  // remove header row
  const dataLines = lines.slice(1);

  const rows = [];

  for (const line of dataLines) {
    const cols = line.split("\t");

    // Column indexes (0-based):
    // col[1] -> label
    // col[2] -> statement
    const rawLabel = cols[1];
    const statement = cols[2];

    if (!rawLabel || !statement) continue;

    rows.push({
      label: mapLabel(rawLabel),
      statement: statement.trim(),
    });
  }

  return rows;
}

// label mapping function
function mapLabel(label) {
  if (label === "true" || label === "mostly-true") {
    return "truth";
  }
  return "deceptive";
}
