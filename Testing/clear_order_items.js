const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function clearOrderItems() {
    console.log('🗑️ Clearing all order_items from database...\n');

    try {
        // First, let's check current orders
        console.log('1. Checking current orders...');
        const ordersResponse = await axios.get(`${BASE_URL}/api/order/list`);
        
        if (ordersResponse.data.success) {
            const orders = ordersResponse.data.data;
            console.log(`Found ${orders.length} orders with order_items`);
            
            if (orders.length === 0) {
                console.log('✅ No orders found. order_items table is already empty.');
                return;
            }

            // Display current orders
            orders.forEach((order, index) => {
                console.log(`Order ${index + 1}: ID=${order.id}, Items=${order.items?.length || 0}, Status=${order.status}`);
            });

            // Confirm deletion
            console.log('\n⚠️  WARNING: This will delete ALL orders and their order_items!');
            console.log('This action cannot be undone.');
            
            // For safety, we'll just show what would be deleted
            console.log('\n📋 Summary of what would be deleted:');
            let totalItems = 0;
            orders.forEach(order => {
                const itemCount = order.items?.length || 0;
                totalItems += itemCount;
                console.log(`- Order ${order.id}: ${itemCount} items`);
            });
            console.log(`Total order_items to be deleted: ${totalItems}`);

            // Since this is a destructive operation, we'll provide instructions
            console.log('\n🔧 To actually delete all order_items, you have two options:');
            console.log('1. Use the admin panel to delete orders manually');
            console.log('2. Add a custom endpoint in the backend to clear order_items');
            console.log('3. Use direct database query: DELETE FROM order_items;');
            
            console.log('\n💡 For immediate deletion via database, you can run:');
            console.log('   DELETE FROM order_items;');
            console.log('   DELETE FROM orders;');
            
        } else {
            console.log('❌ Failed to fetch orders:', ordersResponse.data.message);
        }

    } catch (error) {
        console.error('❌ Error clearing order_items:', error.response?.data || error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n💡 Make sure the backend server is running on port 8081');
        }
    }
}

// Function to clear order_items using the new API endpoint
async function clearOrderItemsViaAPI() {
    console.log('🗑️ Clearing order_items via API endpoint...\n');
    
    try {
        const response = await axios.delete(`${BASE_URL}/api/order/clear-items`);
        
        if (response.data.success) {
            console.log('✅ Successfully cleared all order_items!');
            console.log(`📊 Orders deleted: ${response.data.ordersDeleted}`);
            console.log(`📊 Order items deleted: ${response.data.orderItemsDeleted}`);
            console.log(`💬 Message: ${response.data.message}`);
        } else {
            console.log('❌ Failed to clear order_items:', response.data.message);
        }
        
    } catch (error) {
        console.error('❌ Error clearing order_items via API:', error.response?.data || error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n💡 Make sure the backend server is running on port 8081');
        }
    }
}

// Run the verification
console.log('🚀 Starting order_items clearing process...\n');

// Choose which method to use:
// 1. Check current state (safe, read-only)
clearOrderItems();

// 2. Actually clear the data (uncomment to use)
// clearOrderItemsViaAPI(); 