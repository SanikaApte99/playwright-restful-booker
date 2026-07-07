import { test, expect } from "@playwright/test";

test("Update Booking", async ({ request }) => {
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
  const authResponse = await request.post("/auth", {
    data: {
      username: process.env.BOOKER_USERNAME,
      password: process.env.BOOKER_PASSWORD,
    },
  });

  expect(authResponse.status()).toBe(200);

  const authBody = await authResponse.json();

  const token = authBody.token;

  console.log("Token:", token);

  const updatedBookingData = {
    firstname: "David",
    lastname: "Smith",
    additionalneeds: "Snacks",
  };

  const updateResponse = await request.patch(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`,
    },
    data: updatedBookingData,
  });
  expect(updateResponse.status()).toBe(200);
  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  const getBody = await getResponse.json();

  const updateBody = await updateResponse.json();

  expect(updateBody.firstname).toBe(updatedBookingData.firstname);
  console.log("update name:", updateBody.firstname);
  expect(updateBody.lastname).toBe(updatedBookingData.lastname);
  console.log("update lastname:", updateBody.lastname);
  expect(updateBody.additionalneeds).toBe(updatedBookingData.additionalneeds);
  console.log("update additionalneeds:", updateBody.additionalneeds);
  expect(updateBody.totalprice).toBe(bookingData.totalprice);

  expect(updateBody.depositpaid).toBe(bookingData.depositpaid);

  expect(updateBody.bookingdates.checkin).toBe(
    bookingData.bookingdates.checkin,
  );

  expect(updateBody.bookingdates.checkout).toBe(
    bookingData.bookingdates.checkout,
  );
  expect(getBody.firstname).toBe(updatedBookingData.firstname);
  expect(getBody.lastname).toBe(updatedBookingData.lastname);
});
