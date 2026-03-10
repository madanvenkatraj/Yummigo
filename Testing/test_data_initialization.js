const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testDataInitialization() {
    console.log('Testing Data Initialization API...\n');

    try {
        // Test 1: Check current data status
        console.log('1. Checking current data status...');
        const statusResponse = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Status Response:', statusResponse.data);
        console.log('');

        // Test 2: Initialize data
        console.log('2. Initializing data...');
        const initResponse = await axios.post(`${BASE_URL}/api/data/initialize`);
        console.log('Initialize Response:', initResponse.data);
        console.log('');

        // Test 3: Check data status after initialization
        console.log('3. Checking data status after initialization...');
        const statusAfterResponse = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Status After Response:', statusAfterResponse.data);
        console.log('');

        // Test 4: Get all categories
        console.log('4. Getting all categories...');
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log('Categories Response:', categoriesResponse.data);
        console.log('');

        // Test 5: Get all food items
        console.log('5. Getting all food items...');
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log('Food Response:', foodResponse.data);
        console.log('');

        // Test 6: Get food by category
        console.log('6. Getting food items by category (Salad)...');
        const saladFoodResponse = await axios.get(`${BASE_URL}/api/food/category/Salad`);
        console.log('Salad Food Response:', saladFoodResponse.data);
        console.log('');

        console.log('✅ All tests completed successfully!');

    } catch (error) {
        console.error('❌ Error during testing:', error.response?.data || error.message);
    }
}

// Run the test
testDataInitialization(); 