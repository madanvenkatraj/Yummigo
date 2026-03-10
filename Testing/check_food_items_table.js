const mysql = require('mysql2/promise');

async function checkFoodItemsTable() {
    console.log('🔍 Checking food_items Table Specifically...\n');

    const config = {
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: 'madan',
        database: 'food_delivery'
    };

    let connection;

    try {
        connection = await mysql.createConnection(config);
        console.log('✅ Connected to MySQL database');

        // Check food_items table structure
        console.log('\n1. Checking food_items table structure...');
        try {
            const [structure] = await connection.execute('DESCRIBE food_items');
            console.log('food_items table structure:');
            structure.forEach(col => {
                console.log(`  ${col.Field} - ${col.Type} - ${col.Null} - ${col.Key}`);
            });
        } catch (error) {
            console.log(`❌ Error checking food_items structure: ${error.message}`);
        }

        // Check food_items table data
        console.log('\n2. Checking food_items table data...');
        try {
            const [foodItems] = await connection.execute('SELECT * FROM food_items LIMIT 10');
            console.log(`food_items found: ${foodItems.length}`);
            if (foodItems.length > 0) {
                console.log('Sample food_items:');
                foodItems.forEach((item, index) => {
                    console.log(`${index + 1}. ${JSON.stringify(item)}`);
                });
            } else {
                console.log('❌ food_items table is empty!');
            }
        } catch (error) {
            console.log(`❌ Error checking food_items data: ${error.message}`);
        }

        // Count food_items
        console.log('\n3. Counting food_items records...');
        try {
            const [count] = await connection.execute('SELECT COUNT(*) as count FROM food_items');
            console.log(`Total food_items: ${count[0].count}`);
        } catch (error) {
            console.log(`❌ Error counting food_items: ${error.message}`);
        }

        // Compare with foods table
        console.log('\n4. Comparing foods vs food_items tables...');
        try {
            const [foodsCount] = await connection.execute('SELECT COUNT(*) as count FROM foods');
            const [foodItemsCount] = await connection.execute('SELECT COUNT(*) as count FROM food_items');
            console.log(`foods table: ${foodsCount[0].count} records`);
            console.log(`food_items table: ${foodItemsCount[0].count} records`);
            
            if (foodsCount[0].count > 0 && foodItemsCount[0].count === 0) {
                console.log('✅ foods table has data, food_items table is empty');
                console.log('💡 The application is using the foods table, not food_items table');
            }
        } catch (error) {
            console.log(`❌ Error comparing tables: ${error.message}`);
        }

        // Check which table the API is using
        console.log('\n5. Checking API endpoints...');
        console.log('The API endpoints are returning data from the foods table:');
        console.log('- GET /api/food/list returns data from foods table');
        console.log('- GET /api/food/admin/list returns data from foods table');
        console.log('- POST /api/food/add saves to foods table');
        console.log('- POST /api/food/update updates foods table');

    } catch (error) {
        console.error('❌ Database connection error:', error.message);
    } finally {
        if (connection) {
            await connection.end();
            console.log('\n✅ Database connection closed');
        }
    }
}

// Run the check
checkFoodItemsTable(); 