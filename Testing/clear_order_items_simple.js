const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function checkAndClearOrderItems() {
    console.log('🗑️ ORDER_ITEMS CLEARING TOOL\n');
    console.log('This tool will help you delete all values from the order_items table.\n');

    try {
        // Try to connect to the backend
        console.log('1. Checking backend connection...');
        const statusResponse = await axios.get(`${BASE_URL}/api/data/status`, { timeout: 5000 });
        console.log('✅ Backend is running');
        
        // Check current orders
        console.log('\n2. Checking current orders...');
        const ordersResponse = await axios.get(`${BASE_URL}/api/order/list/all`);
        
        if (ordersResponse.data.success) {
            const orders = ordersResponse.data.data;
            console.log(`Found ${orders.length} orders with order_items`);
            
            if (orders.length === 0) {
                console.log('✅ No orders found. order_items table is already empty.');
                return;
            }

            // Show what will be deleted
            let totalItems = 0;
            orders.forEach(order => {
                const itemCount = order.items?.length || 0;
                totalItems += itemCount;
                console.log(`- Order ${order.id}: ${itemCount} items (Status: ${order.status})`);
            });
            console.log(`\n📊 Total order_items to be deleted: ${totalItems}`);

            // Ask for confirmation
            console.log('\n⚠️  WARNING: This will delete ALL orders and their order_items!');
            console.log('This action cannot be undone.');
            
            // For safety, provide instructions instead of auto-deleting
            console.log('\n🔧 To delete all order_items, you have these options:');
            console.log('\nOption 1: Use the API endpoint (if backend is running)');
            console.log('   Run: node delete_order_items.js');
            
            console.log('\nOption 2: Direct database commands');
            console.log('   Connect to your MySQL database and run:');
            console.log('   DELETE FROM order_items;');
            console.log('   DELETE FROM orders;');
            
            console.log('\nOption 3: Use the admin panel');
            console.log('   1. Start the admin panel: cd admin && npm run dev');
            console.log('   2. Login to admin panel');
            console.log('   3. Go to Orders section');
            console.log('   4. Delete orders manually');
            
        } else {
            console.log('❌ Failed to fetch orders:', ordersResponse.data.message);
        }

    } catch (error) {
        console.log('❌ Backend is not running or not accessible');
        console.log('\n🔧 Since the backend is not running, here are your options:');
        
        console.log('\nOption 1: Start the backend first');
        console.log('   cd backend/backend && mvn spring-boot:run');
        console.log('   Then run: node delete_order_items.js');
        
        console.log('\nOption 2: Direct database commands (recommended)');
        console.log('   Connect to your MySQL database and run:');
        console.log('   DELETE FROM order_items;');
        console.log('   DELETE FROM orders;');
        
        console.log('\nOption 3: Use the full startup script');
        console.log('   Run: .\\start_all.ps1');
        console.log('   This will start backend, frontend, and admin panel');
        
        console.log('\n💡 Database connection details (from application.properties):');
        console.log('   Host: localhost');
        console.log('   Port: 3306');
        console.log('   Database: food_delivery');
        console.log('   Username: root');
        console.log('   Password: madan');
    }
}

// Run the tool
checkAndClearOrderItems(); 