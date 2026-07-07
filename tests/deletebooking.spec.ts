import { test, expect } from "@playwright/test";

test("Delete Booking", async ({ request }) => {
  const bookingData = {
    firstname: "John",
    lastname: "Doe",
    totalprice: 500,
    depositpaid: true,
    bookingdates: {
      checkin: "2025-07-01",
      checkout: "2025-07-05",
    },
    additionalneeds: "Breakfast",
  };

  const createResponse = await request.post("/booking", {
    data: bookingData,
  });

  expect(createResponse.status()).toBe(200);

  const createBody = await createResponse.json();

  expect(createBody.bookingid).toBeDefined();

  const bookingId = createBody.bookingid;

  console.log("Booking ID:", bookingId);

  const authResponse = await request.post("/auth", {
    data: {
      username: process.env.BOOKER_USERNAME,
      password: process.env.BOOKER_PASSWORD,
    },
  });

  expect(authResponse.status()).toBe(200);

  const authBody = await authResponse.json();

  expect(authBody.token).toBeDefined();

  const token = authBody.token;

  console.log("Token:", token);

  const deleteResponse = await request.delete(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`,
    },
  });

  expect(deleteResponse.status()).toBe(201);

  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(404);

  const responseText = await getResponse.text();

  console.log("GET after DELETE:", responseText);
});
