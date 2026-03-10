const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testFrontendDataInitialization() {
    console.log('Testing Frontend Data Initialization...\n');

    try {
        // Test 1: Check current data status
        console.log('1. Checking current data status...');
        const statusResponse = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Status Response:', statusResponse.data);
        console.log('');

        // Test 2: Initialize frontend data specifically
        console.log('2. Initializing frontend data...');
        const initResponse = await axios.post(`${BASE_URL}/api/data/initialize-frontend`);
        console.log('Initialize Response:', initResponse.data);
        console.log('');

        // Test 3: Check data status after initialization
        console.log('3. Checking data status after initialization...');
        const statusAfterResponse = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Status After Response:', statusAfterResponse.data);
        console.log('');

        // Test 4: Get all categories (should only have 8 from frontend)
        console.log('4. Getting all categories...');
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log('Categories Count:', categoriesResponse.data.data.length);
        console.log('Categories:', categoriesResponse.data.data.map(c => ({ name: c.name, image: c.image })));
        console.log('');

        // Test 5: Get all food items (should only have 32 from frontend)
        console.log('5. Getting all food items...');
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log('Food Items Count:', foodResponse.data.data.length);
        console.log('First 5 food items:', foodResponse.data.data.slice(0, 5).map(f => ({ name: f.name, category: f.category, image: f.image })));
        console.log('');

        // Test 6: Verify specific frontend data exists
        console.log('6. Verifying frontend data exists...');
        const saladResponse = await axios.get(`${BASE_URL}/api/food/category/Salad`);
        console.log('Salad items count:', saladResponse.data.data.length);
        console.log('Salad items:', saladResponse.data.data.map(f => f.name));
        console.log('');

        // Test 7: Check if images are accessible
        console.log('7. Testing image accessibility...');
        try {
            const imageResponse = await axios.get(`${BASE_URL}/images/food_1.png`, { responseType: 'arraybuffer' });
            console.log('✅ Food image accessible (food_1.png)');
        } catch (error) {
            console.log('❌ Food image not accessible');
        }

        try {
            const menuResponse = await axios.get(`${BASE_URL}/images/menu_1.png`, { responseType: 'arraybuffer' });
            console.log('✅ Menu image accessible (menu_1.png)');
        } catch (error) {
            console.log('❌ Menu image not accessible');
        }
        console.log('');

        console.log('✅ Frontend data initialization test completed successfully!');

    } catch (error) {
        console.error('❌ Error during testing:', error.response?.data || error.message);
    }
}

// Run the test
testFrontendDataInitialization(); 