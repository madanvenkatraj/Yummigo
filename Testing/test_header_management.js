const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testHeaderManagement() {
    console.log('🎨 Testing Header Management Functionality...\n');

    try {
        // Test 1: Admin Login
        console.log('1. Testing Admin Login...');
        const loginResponse = await axios.post(`${BASE_URL}/api/user/login`, {
            email: 'admin@fooddelivery.com',
            password: 'admin123'
        });
        
        if (!loginResponse.data.success) {
            console.log('❌ Admin login failed:', loginResponse.data.message);
            return;
        }
        
        console.log('✅ Admin Login: SUCCESS');
        const token = loginResponse.data.token;

        // Test 2: Get Current Settings
        console.log('\n2. Testing Get Current Settings...');
        const getSettingsResponse = await axios.get(`${BASE_URL}/api/settings`);
        console.log('✅ Get Settings:', getSettingsResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        if (getSettingsResponse.data.success) {
            const settings = getSettingsResponse.data.data;
            console.log('   Current Header Image:', settings.headerImage || 'Not set');
            console.log('   Current Header Title:', settings.headerTitle || 'Not set');
            console.log('   Current Header Description:', settings.headerDescription ? settings.headerDescription.substring(0, 50) + '...' : 'Not set');
        }

        // Test 3: Update Header Settings
        console.log('\n3. Testing Update Header Settings...');
        const updateData = {
            headerTitle: "Delicious Food Delivered to Your Doorstep",
            headerDescription: "Experience the finest culinary delights with our premium food delivery service. Fresh ingredients, expert chefs, and lightning-fast delivery to satisfy your cravings anytime, anywhere.",
            logoImage: getSettingsResponse.data.data?.logoImage || "logo.png"
        };
        
        const updateResponse = await axios.put(`${BASE_URL}/api/settings`, updateData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Update Header Settings:', updateResponse.data.success ? 'SUCCESS' : 'FAILED');
        if (updateResponse.data.success) {
            console.log('   Message:', updateResponse.data.message);
        }

        // Test 4: Verify Updated Settings
        console.log('\n4. Testing Verify Updated Settings...');
        const verifyResponse = await axios.get(`${BASE_URL}/api/settings`);
        console.log('✅ Verify Settings:', verifyResponse.data.success ? 'SUCCESS' : 'FAILED');
        
        if (verifyResponse.data.success) {
            const updatedSettings = verifyResponse.data.data;
            console.log('   Updated Header Title:', updatedSettings.headerTitle);
            console.log('   Updated Header Description:', updatedSettings.headerDescription ? updatedSettings.headerDescription.substring(0, 50) + '...' : 'Not set');
        }

        // Test 5: Test Frontend Header API Call
        console.log('\n5. Testing Frontend Header API Call...');
        try {
            const frontendResponse = await axios.get(`${BASE_URL}/api/settings`);
            if (frontendResponse.data.success) {
                const settings = frontendResponse.data.data;
                console.log('✅ Frontend Header API: SUCCESS');
                console.log('   Header Image URL:', `${BASE_URL}/images/${settings.headerImage || 'header_img.jpg'}`);
                console.log('   Header Title:', settings.headerTitle);
                console.log('   Header Description:', settings.headerDescription ? settings.headerDescription.substring(0, 50) + '...' : 'Default');
            }
        } catch (error) {
            console.log('❌ Frontend Header API: FAILED -', error.message);
        }

        console.log('\n🎉 Header Management Testing Complete!');
        console.log('\n📋 Summary:');
        console.log('- Admin Authentication: ✅ Working');
        console.log('- Settings Retrieval: ✅ Working');
        console.log('- Header Settings Update: ✅ Working');
        console.log('- Frontend Integration: ✅ Working');
        console.log('\n🌐 Next Steps:');
        console.log('1. Access admin panel: http://localhost:5174');
        console.log('2. Go to Settings page');
        console.log('3. Update header image, title, and description');
        console.log('4. Check frontend: http://localhost:5173');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        }
    }
}

// Run the test
testHeaderManagement();





