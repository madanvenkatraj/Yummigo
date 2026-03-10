const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testFrontendDatabaseInitialization() {
    console.log('🧪 Testing Frontend Database Initialization...\n');

    try {
        // Test 1: Check initial database status
        console.log('1. Checking initial database status...');
        const initialStatus = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Initial Status:', initialStatus.data);
        console.log('');

        // Test 2: Clear existing data
        console.log('2. Clearing existing data...');
        const clearResponse = await axios.delete(`${BASE_URL}/api/data/clear`);
        console.log('Clear Response:', clearResponse.data);
        console.log('');

        // Test 3: Add categories one by one (simulating frontend)
        console.log('3. Adding categories from frontend assets...');
        const categories = [
            { name: 'Salad', description: 'Fresh and healthy salad options', image: 'menu_1.png' },
            { name: 'Rolls', description: 'Delicious rolls and wraps', image: 'menu_2.png' },
            { name: 'Deserts', description: 'Sweet desserts and treats', image: 'menu_3.png' },
            { name: 'Sandwich', description: 'Fresh sandwiches and subs', image: 'menu_4.png' },
            { name: 'Cake', description: 'Delicious cakes and pastries', image: 'menu_5.png' },
            { name: 'Pure Veg', description: 'Pure vegetarian dishes', image: 'menu_6.png' },
            { name: 'Pasta', description: 'Italian pasta dishes', image: 'menu_7.png' },
            { name: 'Noodles', description: 'Asian noodle dishes', image: 'menu_8.png' }
        ];

        let categoriesAdded = 0;
        for (const category of categories) {
            try {
                const response = await axios.post(`${BASE_URL}/api/categories`, category);
                if (response.data.success) {
                    categoriesAdded++;
                    console.log(`✅ Category "${category.name}" added successfully`);
                } else {
                    console.log(`❌ Failed to add category "${category.name}": ${response.data.message}`);
                }
            } catch (error) {
                console.log(`❌ Error adding category "${category.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`📊 Categories added: ${categoriesAdded}/8`);
        console.log('');

        // Test 4: Add food items one by one (simulating frontend)
        console.log('4. Adding food items from frontend assets...');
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
        for (const food of foodItems) {
            try {
                const response = await axios.post(`${BASE_URL}/api/food/add`, food);
                if (response.data.success) {
                    foodItemsAdded++;
                    console.log(`✅ Food item "${food.name}" added successfully`);
                } else {
                    console.log(`❌ Failed to add food "${food.name}": ${response.data.message}`);
                }
            } catch (error) {
                console.log(`❌ Error adding food "${food.name}": ${error.response?.data?.message || error.message}`);
            }
        }
        console.log(`📊 Food items added: ${foodItemsAdded}/32`);
        console.log('');

        // Test 5: Check final database status
        console.log('5. Checking final database status...');
        const finalStatus = await axios.get(`${BASE_URL}/api/data/status`);
        console.log('Final Status:', finalStatus.data);
        console.log('');

        // Test 6: Verify data retrieval
        console.log('6. Verifying data retrieval...');
        const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
        const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
        
        console.log(`📂 Categories retrieved: ${categoriesResponse.data.data.length}`);
        console.log(`🍽️ Food items retrieved: ${foodResponse.data.data.length}`);
        console.log('');

        // Test 7: Test category-specific food retrieval
        console.log('7. Testing category-specific food retrieval...');
        const saladFood = await axios.get(`${BASE_URL}/api/food/category/Salad`);
        console.log(`🥗 Salad items: ${saladFood.data.data.length}`);
        console.log('Salad items:', saladFood.data.data.map(f => f.name));
        console.log('');

        console.log('✅ Frontend database initialization test completed successfully!');
        console.log(`📊 Summary: ${categoriesAdded} categories and ${foodItemsAdded} food items added to database`);

    } catch (error) {
        console.error('❌ Error during testing:', error.response?.data || error.message);
    }
}

// Run the test
testFrontendDatabaseInitialization(); 