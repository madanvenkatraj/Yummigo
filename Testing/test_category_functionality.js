const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testCategoryFunctionality() {
  console.log('🧪 Testing Category Functionality...\n');

  try {
    // Test 1: Get all categories
    console.log('1️⃣ Testing GET /api/categories...');
    const getResponse = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Get categories response:', getResponse.data);
    console.log('📊 Current categories count:', getResponse.data.data?.length || 0);
    console.log('');

    // Test 2: Add a new category
    console.log('2️⃣ Testing POST /api/categories...');
    const newCategory = {
      name: 'Test Category',
      description: 'This is a test category for verification',
      image: null
    };
    
    const addResponse = await axios.post(`${BASE_URL}/api/categories`, newCategory);
    console.log('✅ Add category response:', addResponse.data);
    
    if (addResponse.data.success) {
      const categoryId = addResponse.data.data.id;
      console.log('🆔 New category ID:', categoryId);
      console.log('');

      // Test 3: Get category by ID
      console.log('3️⃣ Testing GET /api/categories/{id}...');
      const getByIdResponse = await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Get category by ID response:', getByIdResponse.data);
      console.log('');

      // Test 4: Update category
      console.log('4️⃣ Testing PUT /api/categories/{id}...');
      const updateData = {
        name: 'Updated Test Category',
        description: 'This is an updated test category description'
      };
      
      const updateResponse = await axios.put(`${BASE_URL}/api/categories/${categoryId}`, updateData);
      console.log('✅ Update category response:', updateResponse.data);
      console.log('');

      // Test 5: Delete category
      console.log('5️⃣ Testing DELETE /api/categories/{id}...');
      const deleteResponse = await axios.delete(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Delete category response:', deleteResponse.data);
      console.log('');

      // Test 6: Verify deletion
      console.log('6️⃣ Verifying category deletion...');
      try {
        await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
        console.log('❌ Category still exists after deletion');
      } catch (error) {
        if (error.response?.status === 404) {
          console.log('✅ Category successfully deleted (404 Not Found)');
        } else {
          console.log('❌ Unexpected error during verification:', error.message);
        }
      }
    }

    // Test 7: Final categories list
    console.log('7️⃣ Final categories list...');
    const finalResponse = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Final categories count:', finalResponse.data.data?.length || 0);
    console.log('📋 Categories:', finalResponse.data.data?.map(cat => cat.name) || []);

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testCategoryFunctionality();
