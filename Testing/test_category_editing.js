const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testCategoryEditing() {
  console.log('🧪 Testing Category Editing Functionality...\n');

  try {
    // Test 1: Get all categories
    console.log('1️⃣ Getting current categories...');
    const getResponse = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Current categories count:', getResponse.data.data?.length || 0);
    console.log('📋 Categories:', getResponse.data.data?.map(cat => cat.name) || []);
    console.log('');

    // Test 2: Create a test category for editing
    console.log('2️⃣ Creating a test category for editing...');
    const testCategory = {
      name: 'Test Category For Editing',
      description: 'This category will be edited for testing',
      image: null
    };
    
    const createResponse = await axios.post(`${BASE_URL}/api/categories`, testCategory);
    if (createResponse.data.success) {
      const categoryId = createResponse.data.data.id;
      console.log('✅ Test category created with ID:', categoryId);
      console.log('📝 Original data:', createResponse.data.data);
      console.log('');

      // Test 3: Get the category by ID
      console.log('3️⃣ Getting category by ID...');
      const getByIdResponse = await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Get by ID response:', getByIdResponse.data);
      console.log('');

      // Test 4: Update the category
      console.log('4️⃣ Testing category update...');
      const updateData = {
        name: 'Updated Test Category',
        description: 'This is an updated description for the test category',
        image: null
      };
      
      const updateResponse = await axios.put(`${BASE_URL}/api/categories/${categoryId}`, updateData);
      console.log('✅ Update response:', updateResponse.data);
      console.log('');

      // Test 5: Verify the update
      console.log('5️⃣ Verifying the update...');
      const verifyResponse = await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Verification response:', verifyResponse.data);
      console.log('📝 Updated data:', verifyResponse.data.data);
      console.log('');

      // Test 6: Test update with duplicate name (should fail)
      console.log('6️⃣ Testing update with duplicate name...');
      const existingCategories = getResponse.data.data;
      if (existingCategories.length > 0) {
        const duplicateName = existingCategories[0].name;
        const duplicateUpdateData = {
          name: duplicateName,
          description: 'Trying to use existing name'
        };
        
        try {
          await axios.put(`${BASE_URL}/api/categories/${categoryId}`, duplicateUpdateData);
          console.log('❌ Update with duplicate name should have failed but succeeded');
        } catch (error) {
          if (error.response?.status === 400) {
            console.log('✅ Update with duplicate name properly blocked:', error.response.data.message);
          } else {
            console.log('❌ Unexpected error:', error.response?.data || error.message);
          }
        }
        console.log('');
      }

      // Test 7: Test partial update (only name)
      console.log('7️⃣ Testing partial update (name only)...');
      const partialUpdateData = {
        name: 'Partially Updated Category'
      };
      
      const partialUpdateResponse = await axios.put(`${BASE_URL}/api/categories/${categoryId}`, partialUpdateData);
      console.log('✅ Partial update response:', partialUpdateResponse.data);
      console.log('');

      // Test 8: Test partial update (only description)
      console.log('8️⃣ Testing partial update (description only)...');
      const descUpdateData = {
        description: 'Only description was updated'
      };
      
      const descUpdateResponse = await axios.put(`${BASE_URL}/api/categories/${categoryId}`, descUpdateData);
      console.log('✅ Description update response:', descUpdateResponse.data);
      console.log('');

      // Test 9: Final verification
      console.log('9️⃣ Final verification...');
      const finalResponse = await axios.get(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Final category data:', finalResponse.data.data);
      console.log('');

      // Test 10: Clean up - delete the test category
      console.log('🔟 Cleaning up - deleting test category...');
      const deleteResponse = await axios.delete(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Delete response:', deleteResponse.data);
      console.log('');

    } else {
      console.log('❌ Failed to create test category:', createResponse.data.message);
    }

    // Test 11: Final categories list
    console.log('1️⃣1️⃣ Final categories list...');
    const finalListResponse = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Final categories count:', finalListResponse.data.data?.length || 0);
    console.log('📋 Categories:', finalListResponse.data.data?.map(cat => cat.name) || []);

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testCategoryEditing();
