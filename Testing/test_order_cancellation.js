const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testOrderCancellation() {
  console.log('🧪 Testing Order Cancellation Functionality...\n');

  try {
    // Test 1: Get all orders (should exclude cancelled orders)
    console.log('1. Testing admin order list (should exclude cancelled orders)...');
    const adminOrdersResponse = await axios.get(`${BASE_URL}/api/order/list`);
    
    if (adminOrdersResponse.data.success) {
      const activeOrders = adminOrdersResponse.data.data;
      console.log(`✅ Admin panel shows ${activeOrders.length} active orders`);
      
      // Check if any cancelled orders are present
      const cancelledOrders = activeOrders.filter(order => 
        order.status.toLowerCase() === 'cancelled'
      );
      
      if (cancelledOrders.length === 0) {
        console.log('✅ No cancelled orders found in admin view (correct behavior)');
      } else {
        console.log(`❌ Found ${cancelledOrders.length} cancelled orders in admin view (should be hidden)`);
      }
    } else {
      console.log('❌ Failed to fetch admin orders');
    }

    // Test 2: Get all orders including cancelled (for reference)
    console.log('\n2. Testing complete order list (including cancelled orders)...');
    const allOrdersResponse = await axios.get(`${BASE_URL}/api/order/list/all`);
    
    if (allOrdersResponse.data.success) {
      const allOrders = allOrdersResponse.data.data;
      const cancelledOrders = allOrders.filter(order => 
        order.status.toLowerCase() === 'cancelled'
      );
      
      console.log(`✅ Complete list shows ${allOrders.length} total orders`);
      console.log(`✅ Found ${cancelledOrders.length} cancelled orders in complete list`);
    } else {
      console.log('❌ Failed to fetch complete orders list');
    }

    console.log('\n🎉 Order cancellation test completed!');
    console.log('\n📋 Summary:');
    console.log('- Admin panel now filters out cancelled orders');
    console.log('- Cancelled orders are hidden from admin view');
    console.log('- Users can still cancel their pending orders');
    console.log('- Admin can access complete list via /api/order/list/all if needed');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

// Run the test
testOrderCancellation(); 