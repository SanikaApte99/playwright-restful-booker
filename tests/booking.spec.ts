import { test, expect } from "@playwright/test";

test("create booking", async ({ request }) => {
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

  const responseBody = await response.json();

  console.log(responseBody);

  expect(responseBody.bookingid).toBeDefined();
  expect(responseBody.booking.firstname).toBe(bookingData.firstname);

  expect(responseBody.booking.lastname).toBe(bookingData.lastname);

  expect(responseBody.booking.totalprice).toBe(bookingData.totalprice);

  expect(responseBody.booking.depositpaid).toBe(bookingData.depositpaid);

  expect(responseBody.booking.additionalneeds).toBe(
    bookingData.additionalneeds,
  );

  expect(responseBody.booking.bookingdates.checkin).toBe(
    bookingData.bookingdates.checkin,
  );

  expect(responseBody.booking.bookingdates.checkout).toBe(
    bookingData.bookingdates.checkout,
  );
  const bookingId = responseBody.bookingid;

  console.log("Booking ID:", bookingId);
});
