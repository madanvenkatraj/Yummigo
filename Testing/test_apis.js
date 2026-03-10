const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

// Test data
const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
};

const testCategory = {
    name: 'Test Category',
    image: 'test-category.jpg'
};

const testFoodItem = {
    name: 'Test Food',
    description: 'Test food description',
    price: 10.99,
    image: 'test-food.jpg',
    category: {
        id: 1,
        name: 'Test Category'
    }
};

async function testAPIs() {
    console.log('🧪 Testing Food Delivery API Endpoints...\n');

    try {
        // Test 1: User Registration
        console.log('1. Testing User Registration...');
        const registerResponse = await axios.post(`${BASE_URL}/api/user/register`, testUser);
        console.log('✅ User Registration:', registerResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        // Test 2: User Login
        console.log('2. Testing User Login...');
        const loginResponse = await axios.post(`${BASE_URL}/api/user/login`, {
            email: testUser.email,
            password: testUser.password
        });
        console.log('✅ User Login:', loginResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        // Test 3: Add Category
        console.log('3. Testing Add Category...');
        const categoryResponse = await axios.post(`${BASE_URL}/api/categories`, testCategory);
        console.log('✅ Add Category:', categoryResponse.status === 200 ? 'SUCCESS' : 'FAILED');
        
        // Test 4: Get All Categories
        console.log('4. Testing Get All Categories...');
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log('✅ Get Categories:', categoriesResponse.status === 200 ? 'SUCCESS' : 'FAILED');
        
        // Test 5: Add Food Item
        console.log('5. Testing Add Food Item...');
        const foodResponse = await axios.post(`${BASE_URL}/api/items`, testFoodItem);
        console.log('✅ Add Food Item:', foodResponse.status === 200 ? 'SUCCESS' : 'FAILED');
        
        // Test 6: Get All Food Items
        console.log('6. Testing Get All Food Items...');
        const itemsResponse = await axios.get(`${BASE_URL}/api/items`);
        console.log('✅ Get Food Items:', itemsResponse.status === 200 ? 'SUCCESS' : 'FAILED');
        
        // Test 7: Get Food Items by Category
        console.log('7. Testing Get Food Items by Category...');
        const categoryItemsResponse = await axios.get(`${BASE_URL}/api/items/category/1`);
        console.log('✅ Get Food Items by Category:', categoryItemsResponse.status === 200 ? 'SUCCESS' : 'FAILED');
        
        // Test 8: Get All Food (Admin endpoint)
        console.log('8. Testing Get All Food (Admin)...');
        const adminFoodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log('✅ Get All Food (Admin):', adminFoodResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        // Test 9: Order Verification
        console.log('9. Testing Order Verification...');
        const verifyResponse = await axios.post(`${BASE_URL}/api/order/verify`, {
            success: 'true',
            orderId: '123'
        });
        console.log('✅ Order Verification:', verifyResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        // Test 10: Get All Orders (Admin)
        console.log('10. Testing Get All Orders (Admin)...');
        const ordersResponse = await axios.get(`${BASE_URL}/api/order/list`, {
            headers: { token: 'test-token' }
        });
        console.log('✅ Get All Orders (Admin):', ordersResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        console.log('\n🎉 All API tests completed!');
        
    } catch (error) {
        console.error('❌ API Test Failed:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

// Run the tests
testAPIs(); 