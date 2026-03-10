const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function deleteAllOrderItems() {
    console.log('🗑️ DELETING ALL ORDER_ITEMS FROM DATABASE...\n');
    console.log('⚠️  WARNING: This action cannot be undone!\n');

    try {
        // First check current state
        console.log('1. Checking current orders...');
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

            // Perform the deletion
            console.log('\n2. Deleting all order_items...');
            const deleteResponse = await axios.delete(`${BASE_URL}/api/order/clear-items`);
            
            if (deleteResponse.data.success) {
                console.log('✅ SUCCESS! All order_items have been deleted!');
                console.log(`📊 Orders deleted: ${deleteResponse.data.ordersDeleted}`);
                console.log(`📊 Order items deleted: ${deleteResponse.data.orderItemsDeleted}`);
                console.log(`💬 Message: ${deleteResponse.data.message}`);
                
                // Verify deletion
                console.log('\n3. Verifying deletion...');
                const verifyResponse = await axios.get(`${BASE_URL}/api/order/list/all`);
                if (verifyResponse.data.success) {
                    const remainingOrders = verifyResponse.data.data;
                    console.log(`✅ Verification complete: ${remainingOrders.length} orders remaining`);
                    if (remainingOrders.length === 0) {
                        console.log('🎉 All orders and order_items successfully cleared!');
                    }
                }
            } else {
                console.log('❌ Failed to delete order_items:', deleteResponse.data.message);
            }
            
        } else {
            console.log('❌ Failed to fetch orders:', ordersResponse.data.message);
        }

    } catch (error) {
        console.error('❌ Error deleting order_items:', error.response?.data || error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n💡 Make sure the backend server is running on port 8081');
            console.log('   Run: cd backend/backend && mvn spring-boot:run');
        }
    }
}

// Run the deletion
console.log('🚀 Starting order_items deletion process...\n');
deleteAllOrderItems(); 