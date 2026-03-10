const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testComprehensiveDatabaseInit() {
    console.log('🚀 Testing Comprehensive Database Initialization...\n');

    try {
        // Step 1: Check initial status
        console.log('1. 📊 Checking initial database status...');
        const initialStatus = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Initial Status:', initialStatus.data);
        console.log('');

        // Step 2: Clear all data
        console.log('2. 🧹 Clearing all existing data...');
        const clearResponse = await axios.delete(`${BASE_URL}/api/data/clear`);
        console.log('Clear Response:', clearResponse.data);
        console.log('');

        // Step 3: Initialize all tables using the comprehensive initializer
        console.log('3. 🔄 Initializing all tables...');
        
        // Initialize categories
        console.log('   📂 Adding categories...');
        const categories = [
            { name: 'Salad', description: 'Fresh and healthy salad options', image: 'menu_1.png', active: true },
            { name: 'Rolls', description: 'Delicious rolls and wraps', image: 'menu_2.png', active: true },
            { name: 'Deserts', description: 'Sweet desserts and treats', image: 'menu_3.png', active: true },
            { name: 'Sandwich', description: 'Fresh sandwiches and subs', image: 'menu_4.png', active: true },
            { name: 'Cake', description: 'Delicious cakes and pastries', image: 'menu_5.png', active: true },
            { name: 'Pure Veg', description: 'Pure vegetarian dishes', image: 'menu_6.png', active: true },
            { name: 'Pasta', description: 'Italian pasta dishes', image: 'menu_7.png', active: true },
            { name: 'Noodles', description: 'Asian noodle dishes', image: 'menu_8.png', active: true }
        ];

        let categoriesAdded = 0;
        for (const category of categories) {
            try {
                const response = await axios.post(`${BASE_URL}/api/categories`, category);
                if (response.data.success) {
                    categoriesAdded++;
                    console.log(`   ✅ Category "${category.name}" added`);
                }
            } catch (error) {
                console.log(`   ❌ Failed to add category "${category.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`   📊 Categories added: ${categoriesAdded}/8`);
        console.log('');

        // Initialize food_categories
        console.log('   🍽️ Adding food categories...');
        const foodCategories = [
            { name: 'Salad', image: 'menu_1.png' },
            { name: 'Rolls', image: 'menu_2.png' },
            { name: 'Deserts', image: 'menu_3.png' },
            { name: 'Sandwich', image: 'menu_4.png' },
            { name: 'Cake', image: 'menu_5.png' },
            { name: 'Pure Veg', image: 'menu_6.png' },
            { name: 'Pasta', image: 'menu_7.png' },
            { name: 'Noodles', image: 'menu_8.png' }
        ];

        let foodCategoriesAdded = 0;
        for (const foodCategory of foodCategories) {
            try {
                const response = await axios.post(`${BASE_URL}/api/food-categories/add`, foodCategory);
                if (response.data.success) {
                    foodCategoriesAdded++;
                    console.log(`   ✅ Food Category "${foodCategory.name}" added`);
                }
            } catch (error) {
                console.log(`   ❌ Failed to add food category "${foodCategory.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`   📊 Food Categories added: ${foodCategoriesAdded}/8`);
        console.log('');

        // Initialize food_items
        console.log('   🍽️ Adding food items...');
        const foodItems = [
            // Salad items
            { name: 'Greek salad', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_1.png', category: 'Salad' },
            { name: 'Veg salad', description: 'Food provides essential nutrients for overall health and well-being', price: 18, image: 'food_2.png', category: 'Salad' },
            { name: 'Clover Salad', description: 'Food provides essential nutrients for overall health and well-being', price: 16, image: 'food_3.png', category: 'Salad' },
            { name: 'Chicken Salad', description: 'Food provides essential nutrients for overall health and well-being', price: 24, image: 'food_4.png', category: 'Salad' },
            
            // Rolls items
            { name: 'Lasagna Rolls', description: 'Food provides essential nutrients for overall health and well-being', price: 14, image: 'food_5.png', category: 'Rolls' },
            { name: 'Peri Peri Rolls', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_6.png', category: 'Rolls' },
            { name: 'Chicken Rolls', description: 'Food provides essential nutrients for overall health and well-being', price: 20, image: 'food_7.png', category: 'Rolls' },
            { name: 'Veg Rolls', description: 'Food provides essential nutrients for overall health and well-being', price: 15, image: 'food_8.png', category: 'Rolls' },
            
            // Deserts items
            { name: 'Ripple Ice Cream', description: 'Food provides essential nutrients for overall health and well-being', price: 14, image: 'food_9.png', category: 'Deserts' },
            { name: 'Fruit Ice Cream', description: 'Food provides essential nutrients for overall health and well-being', price: 22, image: 'food_10.png', category: 'Deserts' },
            { name: 'Jar Ice Cream', description: 'Food provides essential nutrients for overall health and well-being', price: 10, image: 'food_11.png', category: 'Deserts' },
            { name: 'Vanilla Ice Cream', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_12.png', category: 'Deserts' },
            
            // Sandwich items
            { name: 'Chicken Sandwich', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_13.png', category: 'Sandwich' },
            { name: 'Vegan Sandwich', description: 'Food provides essential nutrients for overall health and well-being', price: 18, image: 'food_14.png', category: 'Sandwich' },
            { name: 'Grilled Sandwich', description: 'Food provides essential nutrients for overall health and well-being', price: 16, image: 'food_15.png', category: 'Sandwich' },
            { name: 'Bread Sandwich', description: 'Food provides essential nutrients for overall health and well-being', price: 24, image: 'food_16.png', category: 'Sandwich' },
            
            // Cake items
            { name: 'Cup Cake', description: 'Food provides essential nutrients for overall health and well-being', price: 14, image: 'food_17.png', category: 'Cake' },
            { name: 'Vegan Cake', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_18.png', category: 'Cake' },
            { name: 'Butterscotch Cake', description: 'Food provides essential nutrients for overall health and well-being', price: 20, image: 'food_19.png', category: 'Cake' },
            { name: 'Sliced Cake', description: 'Food provides essential nutrients for overall health and well-being', price: 15, image: 'food_20.png', category: 'Cake' },
            
            // Pure Veg items
            { name: 'Garlic Mushroom', description: 'Food provides essential nutrients for overall health and well-being', price: 14, image: 'food_21.png', category: 'Pure Veg' },
            { name: 'Fried Cauliflower', description: 'Food provides essential nutrients for overall health and well-being', price: 22, image: 'food_22.png', category: 'Pure Veg' },
            { name: 'Mix Veg Pulao', description: 'Food provides essential nutrients for overall health and well-being', price: 10, image: 'food_23.png', category: 'Pure Veg' },
            { name: 'Rice Zucchini', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_24.png', category: 'Pure Veg' },
            
            // Pasta items
            { name: 'Cheese Pasta', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_25.png', category: 'Pasta' },
            { name: 'Tomato Pasta', description: 'Food provides essential nutrients for overall health and well-being', price: 18, image: 'food_26.png', category: 'Pasta' },
            { name: 'Creamy Pasta', description: 'Food provides essential nutrients for overall health and well-being', price: 16, image: 'food_27.png', category: 'Pasta' },
            { name: 'Chicken Pasta', description: 'Food provides essential nutrients for overall health and well-being', price: 24, image: 'food_28.png', category: 'Pasta' },
            
            // Noodles items
            { name: 'Buttter Noodles', description: 'Food provides essential nutrients for overall health and well-being', price: 14, image: 'food_29.png', category: 'Noodles' },
            { name: 'Veg Noodles', description: 'Food provides essential nutrients for overall health and well-being', price: 12, image: 'food_30.png', category: 'Noodles' },
            { name: 'Somen Noodles', description: 'Food provides essential nutrients for overall health and well-being', price: 20, image: 'food_31.png', category: 'Noodles' },
            { name: 'Cooked Noodles', description: 'Food provides essential nutrients for overall health and well-being', price: 15, image: 'food_32.png', category: 'Noodles' }
        ];

        let foodItemsAdded = 0;
        for (const foodItem of foodItems) {
            try {
                const response = await axios.post(`${BASE_URL}/api/food-items/add`, foodItem);
                if (response.data.success) {
                    foodItemsAdded++;
                    console.log(`   ✅ Food Item "${foodItem.name}" added`);
                }
            } catch (error) {
                console.log(`   ❌ Failed to add food item "${foodItem.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`   📊 Food Items added: ${foodItemsAdded}/32`);
        console.log('');

        // Initialize foods (main table)
        console.log('   🍽️ Adding foods (main table)...');
        let foodsAdded = 0;
        for (const food of foodItems) {
            try {
                const foodData = {
                    name: food.name,
                    description: food.description,
                    price: food.price,
                    image: food.image,
                    category: food.category,
                    available: true,
                    stockStatus: 'Available'
                };
                const response = await axios.post(`${BASE_URL}/api/food/add`, foodData);
                if (response.data.success) {
                    foodsAdded++;
                    console.log(`   ✅ Food "${food.name}" added to main table`);
                }
            } catch (error) {
                console.log(`   ❌ Failed to add food "${food.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`   📊 Foods added: ${foodsAdded}/32`);
        console.log('');

        // Step 4: Check final status
        console.log('4. 📊 Checking final database status...');
        const finalStatus = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Final Status:', finalStatus.data);
        console.log('');

        // Step 5: Verify all tables have data
        console.log('5. 🔍 Verifying all tables have data...');
        
        // Check categories
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        console.log(`   Categories: ${categoriesResponse.data.data?.length || 0} records`);
        
        // Check food categories
        const foodCategoriesResponse = await axios.get(`${BASE_URL}/api/food-categories/list`);
        console.log(`   Food Categories: ${foodCategoriesResponse.data.data?.length || 0} records`);
        
        // Check food items
        const foodItemsResponse = await axios.get(`${BASE_URL}/api/food-items/list`);
        console.log(`   Food Items: ${foodItemsResponse.data.data?.length || 0} records`);
        
        // Check foods
        const foodsResponse = await axios.get(`${BASE_URL}/api/food/list`);
        console.log(`   Foods: ${foodsResponse.data.data?.length || 0} records`);
        console.log('');

        console.log('✅ Comprehensive database initialization test completed!');
        console.log(`📊 Summary:`);
        console.log(`   Categories: ${categoriesAdded}/8`);
        console.log(`   Food Categories: ${foodCategoriesAdded}/8`);
        console.log(`   Food Items: ${foodItemsAdded}/32`);
        console.log(`   Foods: ${foodsAdded}/32`);

    } catch (error) {
        console.error('❌ Error during comprehensive database initialization test:', error.response?.data || error.message);
    }
}

// Run the test
testComprehensiveDatabaseInit(); 