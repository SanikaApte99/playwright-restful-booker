import { test, expect } from "@playwright/test";

test("Create authentication token", async ({ request }) => {
  const response = await request.post("/auth", {
    data: {
      username: process.env.BOOKER_USERNAME,
      password: process.env.BOOKER_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log(responseBody);

  expect(responseBody.token).toBeDefined();
});
