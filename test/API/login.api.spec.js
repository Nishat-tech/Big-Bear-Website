import { test, expect } from '@playwright/test';

// POST Request
test.only(' user login successfully', async ({ request }) => {
  const response = await request.post('http://localhost:5000/api/login', {
    data: {
      
      email: "helium@gmail.com", // unique email each time
      password: "9876543210",
    }
  });

  // Check response status
  expect(response.status()).toBe(201);

  // Parse response JSON
  const body = await response.json();
  console.log(body);

  // Validate response
  expect(body).toHaveProperty('message', "User Login successfully");
  
});
