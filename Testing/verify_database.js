const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function verifyDatabase() {
    console.log('🔍 Verifying Database Contents...\n');

    try {
        // 1. Check database status
        console.log('1. Database Status:');
        const statusResponse = await axios.get(`${BASE_URL}/api/data/status`);
        console.log(statusResponse.data);
        console.log('');

        // 2. Get all categories
        console.log('2. Categories in Database:');
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        const categories = categoriesResponse.data.data;
        console.log(`Total Categories: ${categories.length}`);
        categories.forEach((cat, index) => {
            console.log(`${index + 1}. ${cat.name} - ${cat.description} - Image: ${cat.image}`);
        });
        console.log('');

        // 3. Get all food items
        console.log('3. Food Items in Database:');
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        const foods = foodResponse.data.data;
        console.log(`Total Food Items: ${foods.length}`);
        
        // Group by category
        const foodByCategory = {};
        foods.forEach(food => {
            if (!foodByCategory[food.category]) {
                foodByCategory[food.category] = [];
            }
            foodByCategory[food.category].push(food);
        });

        Object.keys(foodByCategory).forEach(category => {
            console.log(`\n${category} (${foodByCategory[category].length} items):`);
            foodByCategory[category].forEach(food => {
                console.log(`  - ${food.name} - $${food.price} - Image: ${food.image}`);
            });
        });
        console.log('');

        // 4. Test specific category
        console.log('4. Testing Category-Specific Retrieval:');
        const saladResponse = await axios.get(`${BASE_URL}/api/food/category/Salad`);
        console.log(`Salad items: ${saladResponse.data.data.length}`);
        saladResponse.data.data.forEach(food => {
            console.log(`  - ${food.name} (ID: ${food.id})`);
        });
        console.log('');

        // 5. Check if images are accessible
        console.log('5. Testing Image Accessibility:');
        try {
            const imageResponse = await axios.get(`${BASE_URL}/images/food_1.png`, { 
                responseType: 'arraybuffer',
                timeout: 5000
            });
            console.log('✅ Food image accessible (food_1.png)');
        } catch (error) {
            console.log('❌ Food image not accessible:', error.message);
        }

        try {
            const menuResponse = await axios.get(`${BASE_URL}/images/menu_1.png`, { 
                responseType: 'arraybuffer',
                timeout: 5000
            });
            console.log('✅ Menu image accessible (menu_1.png)');
        } catch (error) {
            console.log('❌ Menu image not accessible:', error.message);
        }
        console.log('');

        console.log('✅ Database verification completed!');
        console.log(`📊 Summary: ${categories.length} categories and ${foods.length} food items in database`);

    } catch (error) {
        console.error('❌ Error verifying database:', error.response?.data || error.message);
    }
}

// Run the verification
verifyDatabase(); 