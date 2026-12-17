import {test, expect} from '@playwright/test'
import exp from 'constants'


//post Request
test.only('Should Quote SAVED  successfully', async({request})=>{
//     const response = await request.post('http://localhost:5000/api/quote', {
//         data:{
//   "name": "John Doe",
//   "email": "john@example.com",
//   "phone": "9876543210",
//   "model": {
//     "id": "CNC-2025",
//     "url": "http://example.com/cnc-model-2025"
//   },
//   "parts": ["spindle", "motor", "controller"]
// }
//     })
//     expect(response.status()).toBe(201)

//     const text = await response.json()
//     expect(text).toStrictEqual({ message: "Quote request saved successfully." })

//     const negativeResponse = await request.post('http://localhost:5000/api/quote', {
//     data: {
      
//       "phone": "9876543210",
//       "model": {
//         "id": "CNC-2025",
//         "url": "http://example.com/cnc-model-2025"
//       },
//       "parts": ["spindle", "motor", "controller"]
//     }
//   });

//   expect(negativeResponse.status()).toBe(400);
//   const negativeText = await negativeResponse.json();
//   expect(negativeText).toStrictEqual({ message: "All fields are required." });

  const response = await request.post('http://localhost:5000/api/quote', {
    data: {}
  });

  expect(response.status()).toBe(400);  // Bad request expected

  const body = await response.json();

  expect(body).toMatchObject({
    message: "All fields are required."
  });
})


