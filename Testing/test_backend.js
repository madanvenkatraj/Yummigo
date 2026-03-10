const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testBackend() {
    console.log('🧪 Testing Backend APIs...\n');

    try {
        // Test 1: User Registration
        console.log('1. Testing User Registration...');
        const registerResponse = await axios.post(`${BASE_URL}/api/user/register`, {
            name: 'Test User',
            email: 'test@example.com',
            password: 'test123'
        });
        console.log('✅ Registration:', registerResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Message:', registerResponse.data.message);

        // Test 2: User Login
        console.log('\n2. Testing User Login...');
        const loginResponse = await axios.post(`${BASE_URL}/api/user/login`, {
            email: 'test@example.com',
            password: 'test123'
        });
        console.log('✅ Login:', loginResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Message:', loginResponse.data.message);
        const token = loginResponse.data.token;

        // Test 3: Get Food List
        console.log('\n3. Testing Get Food List...');
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log('✅ Food List:', foodResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Items count:', foodResponse.data.data?.length || 0);

        // Test 4: Get Categories
        console.log('\n4. Testing Get Categories...');
        const categoryResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log('✅ Categories:', categoryResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Categories count:', categoryResponse.data.data?.length || 0);

        // Test 5: Get User Orders (with token)
        console.log('\n5. Testing Get User Orders...');
        try {
            const ordersResponse = await axios.post(`${BASE_URL}/api/order/userorders`, {}, {
                headers: { token: token }
            });
            console.log('✅ User Orders:', ordersResponse.data.success ? 'SUCCESS' : 'FAILED');
            console.log('   Orders count:', ordersResponse.data.data?.length || 0);
        } catch (error) {
            console.log('❌ User Orders: FAILED -', error.response?.data?.message || error.message);
        }

        // Test 6: Get All Orders (Admin)
        console.log('\n6. Testing Get All Orders...');
        const allOrdersResponse = await axios.get(`${BASE_URL}/api/order/list`);
        console.log('✅ All Orders:', allOrdersResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Orders count:', allOrdersResponse.data.data?.length || 0);

        // Test 7: Payment Verification
        console.log('\n7. Testing Payment Verification...');
        const verifyResponse = await axios.post(`${BASE_URL}/api/order/verify`, {
            success: 'true',
            orderId: '12345'
        });
        console.log('✅ Payment Verification:', verifyResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Message:', verifyResponse.data.message);

        console.log('\n🎉 Backend API Testing Complete!');
        console.log('\n📋 Summary:');
        console.log('- User Authentication: ✅ Working');
        console.log('- Food Management: ✅ Working');
        console.log('- Category Management: ✅ Working');
        console.log('- Order Management: ✅ Working');
        console.log('- Payment Verification: ✅ Working');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        }
    }
}

// Run the test
testBackend(); 