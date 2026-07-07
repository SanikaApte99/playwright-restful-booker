import { APIRequestContext, expect } from "@playwright/test";

export async function createBooking(request: APIRequestContext) {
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

  const response = await request.post("/booking", {
    data: bookingData,
  });

  expect(response.status()).toBe(200);

  return await response.json();
}

export async function getToken(request: APIRequestContext) {
  const response = await request.post("/auth", {
    data: {
      username: process.env.BOOKER_USERNAME,
      password: process.env.BOOKER_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  return body.token;
}
