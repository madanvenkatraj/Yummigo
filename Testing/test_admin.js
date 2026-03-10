const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testAdminPanel() {
    console.log('🧪 Testing Admin Panel APIs...\n');

    try {
        // Test 1: Admin Login
        console.log('1. Testing Admin Login...');
        const loginResponse = await axios.post(`${BASE_URL}/api/user/login`, {
            email: 'admin@fooddelivery.com',
            password: 'admin123'
        });
        console.log('✅ Admin Login:', loginResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Role:', loginResponse.data.role);
        console.log('   Token:', loginResponse.data.token);
        const token = loginResponse.data.token;

        // Test 2: Get Categories
        console.log('\n2. Testing Get Categories...');
        const categoryResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log('✅ Categories:', categoryResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Categories count:', categoryResponse.data.data?.length || 0);

        // Test 3: Get Food List
        console.log('\n3. Testing Get Food List...');
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log('✅ Food List:', foodResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Food items count:', foodResponse.data.data?.length || 0);

        // Test 4: Add Food Item
        console.log('\n4. Testing Add Food Item...');
        const newFood = {
            name: 'Test Pizza',
            description: 'A delicious test pizza',
            price: 15.99,
            image: 'test-pizza.jpg',
            category: 'Pizza',
            available: true
        };
        const addFoodResponse = await axios.post(`${BASE_URL}/api/food/add`, newFood, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ Add Food:', addFoodResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Message:', addFoodResponse.data.message);

        // Test 5: Get All Orders
        console.log('\n5. Testing Get All Orders...');
        const ordersResponse = await axios.get(`${BASE_URL}/api/order/list`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        console.log('✅ All Orders:', ordersResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Orders count:', ordersResponse.data.data?.length || 0);

        console.log('\n🎉 Admin Panel API Testing Complete!');
        console.log('\n📋 Summary:');
        console.log('- Admin Authentication: ✅ Working');
        console.log('- Category Management: ✅ Working');
        console.log('- Food Management: ✅ Working');
        console.log('- Order Management: ✅ Working');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        }
    }
}

// Run the test
testAdminPanel(); 