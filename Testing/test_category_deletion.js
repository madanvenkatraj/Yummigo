const axios = require('axios');

const BASE_URL = 'http://localhost:8081';

async function testCategoryDeletion() {
  console.log('🧪 Testing Category Deletion Functionality...\n');

  try {
    // Test 1: Get all categories
    console.log('1️⃣ Getting current categories...');
    const getResponse = await axios.get(`${BASE_URL}/api/categories`);
    console.log('✅ Current categories count:', getResponse.data.data?.length || 0);
    console.log('📋 Categories:', getResponse.data.data?.map(cat => cat.name) || []);
    console.log('');

    // Test 2: Get all food items to see which categories are in use
    console.log('2️⃣ Getting food items to check category usage...');
    const foodResponse = await axios.get(`${BASE_URL}/api/food/list`);
    const foodItems = foodResponse.data.data || [];
    console.log('✅ Food items count:', foodItems.length);
    
    // Group food items by category
    const categoryUsage = {};
    foodItems.forEach(food => {
      if (food.category) {
        categoryUsage[food.category] = (categoryUsage[food.category] || 0) + 1;
      }
    });
    console.log('📊 Category usage:', categoryUsage);
    console.log('');

    // Test 3: Try to delete a category that has food items (should fail)
    const categoriesInUse = Object.keys(categoryUsage);
    if (categoriesInUse.length > 0) {
      const categoryToTest = categoriesInUse[0];
      console.log(`3️⃣ Testing deletion of category "${categoryToTest}" (has ${categoryUsage[categoryToTest]} food items)...`);
      
      // Find the category ID
      const categoryToDelete = getResponse.data.data.find(cat => cat.name === categoryToTest);
      if (categoryToDelete) {
        try {
          await axios.delete(`${BASE_URL}/api/categories/${categoryToDelete.id}`);
          console.log('❌ Category deletion should have failed but succeeded');
        } catch (error) {
          if (error.response?.status === 400) {
            console.log('✅ Category deletion properly blocked:', error.response.data.message);
          } else {
            console.log('❌ Unexpected error:', error.response?.data || error.message);
          }
        }
      } else {
        console.log('⚠️ Category not found in database');
      }
      console.log('');
    }

    // Test 4: Create a test category with no food items
    console.log('4️⃣ Creating a test category for deletion...');
    const testCategory = {
      name: 'Test Category For Deletion',
      description: 'This category will be deleted for testing',
      image: null
    };
    
    const createResponse = await axios.post(`${BASE_URL}/api/categories`, testCategory);
    if (createResponse.data.success) {
      const categoryId = createResponse.data.data.id;
      console.log('✅ Test category created with ID:', categoryId);
      console.log('');

      // Test 5: Delete the test category (should succeed)
      console.log('5️⃣ Testing deletion of test category...');
      const deleteResponse = await axios.delete(`${BASE_URL}/api/categories/${categoryId}`);
      console.log('✅ Delete response:', deleteResponse.data);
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
    } else {
      console.log('❌ Failed to create test category:', createResponse.data.message);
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
testCategoryDeletion();
