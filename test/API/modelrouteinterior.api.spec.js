import {test, expect} from '@playwright/test'
import exp from 'constants'


//post Request
test.only('Get Interior models  successfully', async({request})=>{
    const response = await request.get('http://localhost:5000/api/models/interior')

        expect(response.status()).toBe(200)
        const text = await response.text()
        console.log(await response.json())
        


    })