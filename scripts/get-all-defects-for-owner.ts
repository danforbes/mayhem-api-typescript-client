import { assertExists } from "@std/assert";
import { join } from "@std/path";

import { MayhemClient } from "../client.ts";

const MAYHEM_URL = Deno.env.get("MAYHEM_URL");
const MAYHEM_TOKEN = Deno.env.get("MAYHEM_TOKEN");

assertExists(MAYHEM_URL, "MAYHEM_URL environment variable is not set");
assertExists(MAYHEM_TOKEN, "MAYHEM_TOKEN environment variable is not set");

const owner = Deno.args[0];
assertExists(owner, "Owner parameter was not provided");

const client = new MayhemClient(MAYHEM_URL, MAYHEM_TOKEN);
const defects = await client.getDefectsForOwner(owner);
if (!defects.defects || defects.defects.length === 0) {
  console.log(`No defects for ${owner}`);
  Deno.exit();
}

const outDir = "out";
Deno.mkdirSync(outDir, { recursive: true });
const defectFilename = join(
  outDir,
  `${owner}-defects-${new Date().toLocaleDateString("en-CA")}.csv`,
);
Deno.writeTextFileSync(
  defectFilename,
  "Project,Target,ID,Created,Updated,CWE Number,CWE Type,Defect Class,Defect Class Name,Severity,Severity Level,Title\n",
);

let defectString = "";
for (const defect of defects.defects) {
  const line =
    `${defect.project_slug},${defect.target_slug},${defect.defect_number},${defect.created_at},${defect.updated_at},${defect.cwe_number},${defect.cwe_type},${defect.defect_class},${defect.defect_class_name},${defect.severity},${defect.severity_level},"${defect.title}"\n`;
  defectString = `${defectString}${line}`;
}

Deno.writeTextFileSync(defectFilename, defectString, { append: true });
