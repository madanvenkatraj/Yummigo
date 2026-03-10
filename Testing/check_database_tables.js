const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function checkDatabaseTables() {
    console.log('🔍 Checking Database Tables Directly...\n');

    try {
        // Check if backend is running
        console.log('1. Checking if backend is running...');
        try {
            await axios.get(`${BASE_URL}/api/data/status`);
            console.log('✅ Backend is running');
        } catch (error) {
            console.log('❌ Backend is not running. Please start the backend server first.');
            return;
        }
        console.log('');

        // Check categories table
        console.log('2. Checking Categories Table:');
        try {
            const categoriesResponse = await axios.get(`${BASE_URL}/api/categories`);
            const categories = categoriesResponse.data.data || [];
            console.log(`   Categories found: ${categories.length}`);
            if (categories.length > 0) {
                console.log('   Sample categories:');
                categories.slice(0, 3).forEach((cat, index) => {
                    console.log(`   ${index + 1}. ${cat.name} - ${cat.description} - Image: ${cat.image}`);
                });
            } else {
                console.log('   ❌ Categories table is empty!');
            }
        } catch (error) {
            console.log(`   ❌ Error fetching categories: ${error.response?.data?.message || error.message}`);
        }
        console.log('');

        // Check food items table
        console.log('3. Checking Food Items Table:');
        try {
            const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
            const foods = foodResponse.data.data || [];
            console.log(`   Food items found: ${foods.length}`);
            if (foods.length > 0) {
                console.log('   Sample food items:');
                foods.slice(0, 3).forEach((food, index) => {
                    console.log(`   ${index + 1}. ${food.name} - $${food.price} - ${food.category} - Available: ${food.available}`);
                });
            } else {
                console.log('   ❌ Food items table is empty!');
            }
        } catch (error) {
            console.log(`   ❌ Error fetching food items: ${error.response?.data?.message || error.message}`);
        }
        console.log('');

        // Check admin list endpoint
        console.log('4. Checking Admin List Endpoint:');
        try {
            const adminResponse = await axios.get(`${BASE_URL}/api/food/admin/list`);
            const adminFoods = adminResponse.data.data || [];
            console.log(`   Admin list food items: ${adminFoods.length}`);
            if (adminFoods.length > 0) {
                console.log('   Sample admin items:');
                adminFoods.slice(0, 3).forEach((food, index) => {
                    console.log(`   ${index + 1}. ${food.name} - $${food.price} - ${food.category} - Available: ${food.available}`);
                });
            } else {
                console.log('   ❌ Admin list is empty!');
            }
        } catch (error) {
            console.log(`   ❌ Error fetching admin list: ${error.response?.data?.message || error.message}`);
        }
        console.log('');

        // Check database status
        console.log('5. Checking Database Status:');
        try {
            const statusResponse = await axios.get(`${BASE_URL}/api/data/status`);
            console.log('   Database Status:', statusResponse.data);
        } catch (error) {
            console.log(`   ❌ Error fetching database status: ${error.response?.data?.message || error.message}`);
        }
        console.log('');

        // Summary
        console.log('📋 Summary:');
        console.log('   If food_items table is empty, you need to initialize the database.');
        console.log('   Run: node test_frontend_db_init.js');
        console.log('   This will populate the database with all food items from frontend assets.');

    } catch (error) {
        console.error('❌ Error checking database tables:', error.message);
    }
}

// Run the check
checkDatabaseTables(); 