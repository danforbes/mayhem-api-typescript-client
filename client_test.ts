import { assertExists } from "@std/assert";

import { MayhemClient } from "./client.ts";

const MAYHEM_URL = Deno.env.get("MAYHEM_URL");
const MAYHEM_TOKEN = Deno.env.get("MAYHEM_TOKEN");

assertExists(MAYHEM_URL, "MAYHEM_URL is not set");
assertExists(MAYHEM_TOKEN, "MAYHEM_TOKEN is not set");

const client = new MayhemClient(MAYHEM_URL, MAYHEM_TOKEN);

Deno.test(async function apiTest() {
  const api = await client.getApi();
  assertExists(api);
});
