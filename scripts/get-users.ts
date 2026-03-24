import { assertExists } from "@std/assert";
import { join } from "@std/path";

import { MayhemClient } from "../client.ts";

const MAYHEM_URL = Deno.env.get("MAYHEM_URL");
const MAYHEM_TOKEN = Deno.env.get("MAYHEM_TOKEN");

assertExists(MAYHEM_URL, "MAYHEM_URL environment variable is not set");
assertExists(MAYHEM_TOKEN, "MAYHEM_TOKEN environment variable is not set");

const client = new MayhemClient(MAYHEM_URL, MAYHEM_TOKEN);

const users = await client.getUsers();
if (!users.users || users.users.length === 0) {
  console.log(`No users for ${MAYHEM_URL}`);
  Deno.exit();
}

const outDir = "out";
Deno.mkdirSync(outDir, { recursive: true });
const endpointFilename = join(outDir, "users.json");
Deno.writeTextFileSync(endpointFilename, JSON.stringify(users, null, 2));
