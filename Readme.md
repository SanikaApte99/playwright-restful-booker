# Playwright API Automation – Restful Booker

This project demonstrates API automation using **Playwright** with **TypeScript** against the Restful Booker API. It covers authentication and complete CRUD operations while following basic framework practices such as reusable helper methods.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- dotenv


## APIs Covered

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth` | Generate authentication token |
| POST | `/booking` | Create a new booking |
| GET | `/booking/{id}` | Retrieve booking details |
| PUT | `/booking/{id}` | Update an existing booking |
| PATCH | `/booking/{id}` | Partially update a booking |
| DELETE | `/booking/{id}` | Delete a booking |

## Features

- API automation using Playwright
- Environment variable support with `.env`
- Reusable helper methods for common API operations
- Authentication using token-based authorization
- Request and response validation
- CRUD API coverage
- Independent test execution

## Environment Variables

Create a `.env` file in the project root.

```env
BASE_URL=https://restful-booker.herokuapp.com
BOOKER_USERNAME=admin
BOOKER_PASSWORD=password123
```


## Installation

Clone the repository.


Install dependencies.

```bash
npm install
```

Install Playwright browsers.

```bash
npx playwright install
```

## Running Tests

Run all tests.

```bash
npx playwright test
```

Run a specific test file.

```bash
npx playwright test tests/auth.spec.ts
```

```bash
npx playwright test tests/booking.spec.ts
```

```bash
npx playwright test tests/getBooking.spec.ts
```

```bash
npx playwright test tests/updateBooking.spec.ts
```

```bash
npx playwright test tests/patchBooking.spec.ts
```

```bash
npx playwright test tests/deleteBooking.spec.ts
```

## View Test Report

```bash
npx playwright show-report
```

## Helper Methods

The project includes reusable helper methods to reduce code duplication.

Current helper methods include:

- `createBooking()`
- `getToken()`

These methods are used across multiple test cases instead of repeating the same setup logic.


## API Documentation

https://restful-booker.herokuapp.com/apidoc/index.html