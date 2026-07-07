import { test, expect } from "@playwright/test";

test("Get Booking", async ({ request }) => {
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

  const createBody = await createResponse.json();

  const bookingId = createBody.bookingid;

  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  expect(getBody.firstname).toBe(bookingData.firstname);
  expect(getBody.lastname).toBe(bookingData.lastname);
});
