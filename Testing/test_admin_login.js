const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testAdminLogin() {
    console.log('🔐 Testing Admin Login from Frontend Perspective...\n');

    try {
        // Test 1: Admin Login
        console.log('1. Testing Admin Login...');
        const loginResponse = await axios.post(`${BASE_URL}/api/user/login`, {
            email: 'admin@fooddelivery.com',
            password: 'admin123'
        });
        
        console.log('✅ Login Response:', loginResponse.data.success ? 'SUCCESS' : 'FAILED');
        console.log('   Role:', loginResponse.data.role);
        console.log('   Token:', loginResponse.data.token);
        console.log('   Message:', loginResponse.data.message);
        
        if (loginResponse.data.success && loginResponse.data.role === 'admin') {
            console.log('\n✅ Admin login is working correctly!');
            console.log('   You can now use these credentials in the admin panel:');
            console.log('   Email: admin@fooddelivery.com');
            console.log('   Password: admin123');
        } else {
            console.log('\n❌ Admin login failed!');
        }

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        }
    }
}

// Run the test
testAdminLogin();


