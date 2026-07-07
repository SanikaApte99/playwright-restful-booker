import { test, expect } from "@playwright/test";
import { createBooking, getToken } from "../utils/helpers";

test("Update Booking", async ({ request }) => {
  const booking = await createBooking(request);
  const token = await getToken(request);

  const bookingId = booking.bookingid;

  const updatedBooking = {
    firstname: "David",
    lastname: "Smith",
    totalprice: 600,
    depositpaid: true,
    bookingdates: {
      checkin: "2025-07-10",
      checkout: "2025-07-15",
    },
    additionalneeds: "Lunch",
  };

  const response = await request.put(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`,
    },
    data: updatedBooking,
  });

  expect(response.status()).toBe(200);
});
