const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testAdminImages() {
    console.log('🖼️ TESTING ADMIN PANEL IMAGES\n');
    console.log('This test will check the image data and identify why images are not displaying.\n');

    try {
        // 1. Check admin food list with image details
        console.log('1. Checking admin food list with image details...');
        const adminResponse = await axios.get(`${BASE_URL}/api/food/admin/list`);
        
        if (adminResponse.data.success) {
            const foods = adminResponse.data.data;
            console.log(`✅ Found ${foods.length} food items in admin list`);
            
            if (foods.length > 0) {
                console.log('\nSample food items with image data:');
                foods.slice(0, 5).forEach(food => {
                    console.log(`- ${food.name} (ID: ${food.id})`);
                    console.log(`  Image field: "${food.image}"`);
                    console.log(`  Image type: ${typeof food.image}`);
                    console.log(`  Image length: ${food.image ? food.image.length : 0}`);
                    console.log(`  Full image path: ${food.image ? `${BASE_URL}/images/${food.image}` : 'No image'}`);
                    console.log('');
                });
            }
        }
        console.log('');

        // 2. Check if images are accessible
        console.log('2. Testing image accessibility...');
        if (adminResponse.data.success && adminResponse.data.data.length > 0) {
            const sampleFood = adminResponse.data.data[0];
            if (sampleFood.image) {
                const imageUrl = `${BASE_URL}/images/${sampleFood.image}`;
                console.log(`Testing image URL: ${imageUrl}`);
                
                try {
                    const imageResponse = await axios.get(imageUrl, { 
                        responseType: 'arraybuffer',
                        timeout: 5000
                    });
                    console.log(`✅ Image accessible: ${imageResponse.status} (${imageResponse.data.length} bytes)`);
                } catch (error) {
                    console.log(`❌ Image not accessible: ${error.message}`);
                }
            } else {
                console.log('⚠️ No image field found in food item');
            }
        }
        console.log('');

        // 3. Check backend static images directory
        console.log('3. Checking backend static images...');
        try {
            const staticImageResponse = await axios.get(`${BASE_URL}/images/food_1.png`, { 
                responseType: 'arraybuffer',
                timeout: 5000
            });
            console.log(`✅ Static image accessible: food_1.png (${staticImageResponse.data.length} bytes)`);
        } catch (error) {
            console.log(`❌ Static image not accessible: ${error.message}`);
        }
        console.log('');

        // 4. Show image path construction logic
        console.log('4. Image Path Construction Analysis:');
        console.log('Current admin panel logic:');
        console.log(`  src={item.image || \`\${url}/images/default-food.jpg\`}`);
        console.log('');
        console.log('Issues identified:');
        console.log('1. item.image might be null/undefined');
        console.log('2. item.image might not include the full path');
        console.log('3. Backend might not serve images correctly');
        console.log('4. Image file might not exist in the expected location');
        console.log('');

        // 5. Suggested fixes
        console.log('5. Suggested Fixes:');
        console.log('Option 1: Use full URL path');
        console.log(`  src={\`\${url}/images/\${item.image}\` || \`\${url}/images/default-food.jpg\`}`);
        console.log('');
        console.log('Option 2: Check if image exists and use fallback');
        console.log(`  src={item.image ? \`\${url}/images/\${item.image}\` : \`\${url}/images/default-food.jpg\`}`);
        console.log('');
        console.log('Option 3: Use frontend assets as fallback');
        console.log(`  src={item.image ? \`\${url}/images/\${item.image}\` : '/src/assets/food_1.png'}`);
        console.log('');

        console.log('✅ Admin image test completed!');

    } catch (error) {
        console.error('❌ Error during image test:', error.response?.data || error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n💡 Make sure the backend server is running on port 8081');
        }
    }
}

// Run the test
testAdminImages(); 