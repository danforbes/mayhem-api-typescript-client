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

const targets = await client.getTargetsForOwner(owner);
if (!targets.targets || targets.targets.length === 0) {
  console.log(`No targets for ${owner}`);
  Deno.exit();
}

interface EndpointsByTarget {
  [targetName: string]: string[];
}

interface EndpointsByProject {
  [projectSlug: string]: EndpointsByTarget;
}

const allTargets: EndpointsByProject = {};
for (const target of targets.targets) {
  if (!target.project_slug) {
    console.warn(`No project slug for ${target.target_name} target`);
  }

  const project = `${target.project_slug}`;

  const latestRun = target.latest_active_run;
  if (!latestRun) {
    console.log(`No runs for ${project}/${target.target_name}`);
    continue;
  }

  const apiRun = latestRun.api_run;
  if (!apiRun) {
    console.log(`Skipping non-API target ${project}/${target.target_name}`);
    continue;
  }

  const latencyEntries = apiRun.endpoint_latency?.V1.entries;
  if (!latencyEntries) {
    console.log(`No endpoints for API target ${project}/${target.target_name}`);
    continue;
  }

  const endpoints = [];
  for (const entry of latencyEntries) {
    endpoints.push(`${entry.method} ${entry.path}`);
  }

  if (!allTargets[project]) {
    allTargets[project] = {};
  }

  allTargets[project][target.target_name] = endpoints;
}

const outDir = "out";
Deno.mkdirSync(outDir, { recursive: true });
const endpointFilename = join(outDir, "endpoints.csv");
Deno.writeTextFileSync(endpointFilename, "Project,Target,Endpoint\n");
for (const project in allTargets) {
  for (const target in allTargets[project]) {
    for (const endpoint of allTargets[project][target]) {
      Deno.writeTextFileSync(
        endpointFilename,
        `${project},${target},${endpoint}\n`,
        { append: true },
      );
    }
  }
}
