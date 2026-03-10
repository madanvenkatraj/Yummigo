import { menu_list, food_list } from '../assets/assets.js';

const API_BASE_URL = 'http://localhost:8081/api';

class ComprehensiveDatabaseInitializer {
    constructor() {
        this.apiBaseUrl = API_BASE_URL;
    }

    async initializeAllTables() {
        console.log('🚀 Starting comprehensive database initialization...');
        
        try {
            // Step 1: Clear existing data
            await this.clearExistingData();
            
            // Step 2: Initialize categories table
            const categoriesResult = await this.initializeCategories();
            
            // Step 3: Initialize food_categories table
            const foodCategoriesResult = await this.initializeFoodCategories();
            
            // Step 4: Initialize food_items table
            const foodItemsResult = await this.initializeFoodItems();
            
            // Step 5: Initialize foods table (main table)
            const foodsResult = await this.initializeFoods();
            
            console.log('✅ Comprehensive database initialization completed!');
            console.log(`📊 Categories: ${categoriesResult.count}`);
            console.log(`📊 Food Categories: ${foodCategoriesResult.count}`);
            console.log(`📊 Food Items: ${foodItemsResult.count}`);
            console.log(`📊 Foods: ${foodsResult.count}`);
            
            return {
                success: true,
                categoriesAdded: categoriesResult.count,
                foodCategoriesAdded: foodCategoriesResult.count,
                foodItemsAdded: foodItemsResult.count,
                foodsAdded: foodsResult.count,
                message: 'All tables initialized successfully from frontend assets'
            };
            
        } catch (error) {
            console.error('❌ Error initializing all tables:', error);
            return {
                success: false,
                message: `Error: ${error.message}`
            };
        }
    }

    async clearExistingData() {
        console.log('🧹 Clearing existing data from all tables...');
        
        try {
            const response = await fetch(`${this.apiBaseUrl}/data/clear`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            const result = await response.json();
            
            if (!result.success) {
                throw new Error(result.message || 'Failed to clear existing data');
            }
            
            console.log('✅ Existing data cleared successfully');
            
        } catch (error) {
            console.warn('⚠️ Warning: Could not clear existing data:', error.message);
        }
    }

    async initializeCategories() {
        console.log('📂 Initializing categories table...');
        
        const categories = menu_list.map(menu => ({
            name: menu.menu_name,
            description: this.getCategoryDescription(menu.menu_name),
            image: menu.image_filename || this.getCategoryImage(menu.menu_name),
            active: true
        }));

        let successCount = 0;
        const errors = [];

        for (const category of categories) {
            try {
                const response = await fetch(`${this.apiBaseUrl}/categories`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(category)
                });

                const result = await response.json();
                
                if (result.success) {
                    successCount++;
                    console.log(`✅ Category "${category.name}" added successfully`);
                } else {
                    errors.push(`Failed to add category "${category.name}": ${result.message}`);
                }
                
            } catch (error) {
                errors.push(`Error adding category "${category.name}": ${error.message}`);
            }
        }

        if (errors.length > 0) {
            console.warn('⚠️ Some categories failed to add:', errors);
        }

        return { count: successCount, errors };
    }

    async initializeFoodCategories() {
        console.log('🍽️ Initializing food_categories table...');
        
        // For now, we'll create food_categories entries based on the menu_list
        // This table might be used for additional category metadata
        const foodCategories = menu_list.map(menu => ({
            name: menu.menu_name,
            image: menu.image_filename || this.getCategoryImage(menu.menu_name)
        }));

        let successCount = 0;
        const errors = [];

        for (const foodCategory of foodCategories) {
            try {
                const response = await fetch(`${this.apiBaseUrl}/food-categories`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(foodCategory)
                });

                const result = await response.json();
                
                if (result.success) {
                    successCount++;
                    console.log(`✅ Food Category "${foodCategory.name}" added successfully`);
                } else {
                    errors.push(`Failed to add food category "${foodCategory.name}": ${result.message}`);
                }
                
            } catch (error) {
                errors.push(`Error adding food category "${foodCategory.name}": ${error.message}`);
            }
        }

        if (errors.length > 0) {
            console.warn('⚠️ Some food categories failed to add:', errors);
        }

        return { count: successCount, errors };
    }

    async initializeFoodItems() {
        console.log('🍽️ Initializing food_items table...');
        
        let successCount = 0;
        const errors = [];

        for (const food of food_list) {
            try {
                const foodItemData = {
                    name: food.name,
                    description: food.description,
                    price: food.price,
                    image: this.getFoodImage(food.image, food._id),
                    category_id: this.getCategoryId(food.category) // This would need to be implemented
                };

                const response = await fetch(`${this.apiBaseUrl}/food-items`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(foodItemData)
                });

                const result = await response.json();
                
                if (result.success) {
                    successCount++;
                    console.log(`✅ Food Item "${food.name}" added successfully`);
                } else {
                    errors.push(`Failed to add food item "${food.name}": ${result.message}`);
                }
                
            } catch (error) {
                errors.push(`Error adding food item "${food.name}": ${error.message}`);
            }
        }

        if (errors.length > 0) {
            console.warn('⚠️ Some food items failed to add:', errors);
        }

        return { count: successCount, errors };
    }

    async initializeFoods() {
        console.log('🍽️ Initializing foods table...');
        
        let successCount = 0;
        const errors = [];

        for (const food of food_list) {
            try {
                const foodData = {
                    name: food.name,
                    description: food.description,
                    price: food.price,
                    image: this.getFoodImage(food.image, food._id),
                    category: food.category,
                    available: true,
                    stockStatus: 'Available'
                };

                const response = await fetch(`${this.apiBaseUrl}/food/add`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(foodData)
                });

                const result = await response.json();
                
                if (result.success) {
                    successCount++;
                    console.log(`✅ Food "${food.name}" added successfully`);
                } else {
                    errors.push(`Failed to add food "${food.name}": ${result.message}`);
                }
                
            } catch (error) {
                errors.push(`Error adding food "${food.name}": ${error.message}`);
            }
        }

        if (errors.length > 0) {
            console.warn('⚠️ Some foods failed to add:', errors);
        }

        return { count: successCount, errors };
    }

    getCategoryDescription(categoryName) {
        const descriptions = {
            'Salad': 'Fresh and healthy salad options',
            'Rolls': 'Delicious rolls and wraps',
            'Deserts': 'Sweet desserts and treats',
            'Sandwich': 'Fresh sandwiches and subs',
            'Cake': 'Delicious cakes and pastries',
            'Pure Veg': 'Pure vegetarian dishes',
            'Pasta': 'Italian pasta dishes',
            'Noodles': 'Asian noodle dishes'
        };
        
        return descriptions[categoryName] || `${categoryName} category`;
    }

    getCategoryImage(categoryName) {
        const imageMap = {
            'Salad': 'menu_1.png',
            'Rolls': 'menu_2.png',
            'Deserts': 'menu_3.png',
            'Sandwich': 'menu_4.png',
            'Cake': 'menu_5.png',
            'Pure Veg': 'menu_6.png',
            'Pasta': 'menu_7.png',
            'Noodles': 'menu_8.png'
        };
        
        return imageMap[categoryName] || null;
    }

    getFoodImage(imageImport, foodId) {
        const imageMap = {
            "1": "food_1.png", "2": "food_2.png", "3": "food_3.png", "4": "food_4.png",
            "5": "food_5.png", "6": "food_6.png", "7": "food_7.png", "8": "food_8.png",
            "9": "food_9.png", "10": "food_10.png", "11": "food_11.png", "12": "food_12.png",
            "13": "food_13.png", "14": "food_14.png", "15": "food_15.png", "16": "food_16.png",
            "17": "food_17.png", "18": "food_18.png", "19": "food_19.png", "20": "food_20.png",
            "21": "food_21.png", "22": "food_22.png", "23": "food_23.png", "24": "food_24.png",
            "25": "food_25.png", "26": "food_26.png", "27": "food_27.png", "28": "food_28.png",
            "29": "food_29.png", "30": "food_30.png", "31": "food_31.png", "32": "food_32.png"
        };
        
        return imageMap[foodId] || 'food_default.png';
    }

    getCategoryId(categoryName) {
        // This would need to be implemented to get the actual category ID
        // For now, return null and let the backend handle it
        return null;
    }

    async checkAllTablesStatus() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/data/status`);
            const result = await response.json();
            
            if (result.success) {
                console.log('📊 All Tables Status:');
                console.log(`   Categories: ${result.categoryCount || 0}`);
                console.log(`   Foods: ${result.foodCount || 0}`);
                return result;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('❌ Error checking tables status:', error);
            return null;
        }
    }
}

// Create and export a singleton instance
const comprehensiveDatabaseInitializer = new ComprehensiveDatabaseInitializer();

export default comprehensiveDatabaseInitializer; 