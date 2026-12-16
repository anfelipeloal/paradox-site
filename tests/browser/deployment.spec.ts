import { expect, test } from "@playwright/test";
import { scheduledTasksTestSecret } from "../settings";

test("search engines are told not to index the site", async ({ request }) => {
  const response = await request.get("/");

  expect(response.headers()["x-robots-tag"]).toBe("noindex");
});

test("scheduled tasks run only with the secret", async ({ request }) => {
  const call = (authorization?: string) =>
    request.post("/api/scheduled-tasks", { headers: authorization ? { authorization } : {} });

  expect((await call()).status()).toBe(401);
  expect((await call("Bearer wrong")).status()).toBe(401);
  expect((await call(`Bearer ${scheduledTasksTestSecret}`)).status()).toBe(200);
});
