import {test, expect} from '@playwright/test'
import exp from 'constants'


//post Request
test.only('Post Model Data Route', async({request})=>{
    const response = await request.post('http://localhost:5000/api', {
        data:{
    "label": "Luxury Seat",
    "price": 1200,
    "image": "https://example.com/seat.png",
    "componentKey": "seat123",
    "component": {
      "id": "comp001",
      "modelUrl": "https://example.com/seat-model.glb"
    },
    "type": "furniture",
    "group": "interior",
    "description": "High quality leather seat",
    "hasSink": true,
    "extensionKey":[]
  }
    })  
    expect(response.status()).toBe(201)
    const text = await response.json()
    expect(text).toStrictEqual({ message: "Model data route created successfully." })
})
