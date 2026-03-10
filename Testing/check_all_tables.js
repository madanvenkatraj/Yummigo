const mysql = require('mysql2/promise');

async function checkAllTables() {
    console.log('🔍 Checking All Required Tables...\n');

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

        // Check all table structures
        const tables = ['categories', 'food_categories', 'food_items', 'foods'];
        
        for (const tableName of tables) {
            console.log(`\n📋 ${tableName.toUpperCase()} Table:`);
            
            // Check structure
            try {
                const [structure] = await connection.execute(`DESCRIBE ${tableName}`);
                console.log('Structure:');
                structure.forEach(col => {
                    console.log(`  ${col.Field} - ${col.Type} - ${col.Null} - ${col.Key}`);
                });
            } catch (error) {
                console.log(`❌ Error checking structure: ${error.message}`);
            }

            // Check data count
            try {
                const [count] = await connection.execute(`SELECT COUNT(*) as count FROM ${tableName}`);
                console.log(`Records: ${count[0].count}`);
                
                if (count[0].count > 0) {
                    const [sample] = await connection.execute(`SELECT * FROM ${tableName} LIMIT 2`);
                    console.log('Sample data:');
                    sample.forEach((item, index) => {
                        console.log(`  ${index + 1}. ${JSON.stringify(item)}`);
                    });
                } else {
                    console.log('  ❌ Table is empty');
                }
            } catch (error) {
                console.log(`❌ Error checking data: ${error.message}`);
            }
        }

        // Check relationships
        console.log('\n🔗 Table Relationships:');
        console.log('1. categories -> food_categories (one-to-many)');
        console.log('2. food_categories -> food_items (one-to-many)');
        console.log('3. foods table (standalone with category field)');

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
checkAllTables(); 