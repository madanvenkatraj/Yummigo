const mysql = require('mysql2/promise');

async function testDatabaseConnection() {
    console.log('🔍 Testing Database Connection and Tables...\n');

    const config = {
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: 'madan',
        database: 'food_delivery'
    };

    let connection;

    try {
        // Connect to database
        console.log('1. Connecting to MySQL database...');
        connection = await mysql.createConnection(config);
        console.log('✅ Connected to MySQL database successfully');
        console.log('');

        // Check if database exists
        console.log('2. Checking database tables...');
        const [tables] = await connection.execute('SHOW TABLES');
        console.log('Tables found:', tables.map(t => Object.values(t)[0]));
        console.log('');

        // Check categories table
        console.log('3. Checking categories table...');
        try {
            const [categories] = await connection.execute('SELECT * FROM categories LIMIT 5');
            console.log(`Categories found: ${categories.length}`);
            if (categories.length > 0) {
                console.log('Sample categories:');
                categories.forEach((cat, index) => {
                    console.log(`${index + 1}. ID: ${cat.id}, Name: ${cat.name}, Description: ${cat.description}, Image: ${cat.image}`);
                });
            } else {
                console.log('❌ Categories table is empty!');
            }
        } catch (error) {
            console.log(`❌ Error checking categories table: ${error.message}`);
        }
        console.log('');

        // Check foods table
        console.log('4. Checking foods table...');
        try {
            const [foods] = await connection.execute('SELECT * FROM foods LIMIT 5');
            console.log(`Food items found: ${foods.length}`);
            if (foods.length > 0) {
                console.log('Sample food items:');
                foods.forEach((food, index) => {
                    console.log(`${index + 1}. ID: ${food.id}, Name: ${food.name}, Price: $${food.price}, Category: ${food.category}, Available: ${food.available}`);
                });
            } else {
                console.log('❌ Foods table is empty!');
            }
        } catch (error) {
            console.log(`❌ Error checking foods table: ${error.message}`);
        }
        console.log('');

        // Count total records
        console.log('5. Counting total records...');
        try {
            const [categoryCount] = await connection.execute('SELECT COUNT(*) as count FROM categories');
            const [foodCount] = await connection.execute('SELECT COUNT(*) as count FROM foods');
            console.log(`Total categories: ${categoryCount[0].count}`);
            console.log(`Total food items: ${foodCount[0].count}`);
        } catch (error) {
            console.log(`❌ Error counting records: ${error.message}`);
        }
        console.log('');

        // Check table structure
        console.log('6. Checking table structure...');
        try {
            const [categoryStructure] = await connection.execute('DESCRIBE categories');
            const [foodStructure] = await connection.execute('DESCRIBE foods');
            
            console.log('Categories table structure:');
            categoryStructure.forEach(col => {
                console.log(`  ${col.Field} - ${col.Type} - ${col.Null} - ${col.Key}`);
            });
            console.log('');
            
            console.log('Foods table structure:');
            foodStructure.forEach(col => {
                console.log(`  ${col.Field} - ${col.Type} - ${col.Null} - ${col.Key}`);
            });
        } catch (error) {
            console.log(`❌ Error checking table structure: ${error.message}`);
        }

    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 Make sure MySQL server is running on localhost:3306');
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('💡 Check your MySQL username and password');
        } else if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('💡 Database "food_delivery" does not exist. Create it first.');
        }
    } finally {
        if (connection) {
            await connection.end();
            console.log('\n✅ Database connection closed');
        }
    }
}

// Run the test
testDatabaseConnection(); 