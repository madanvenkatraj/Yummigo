package com.food.backend.service;

import com.food.backend.model.Category;
import com.food.backend.model.Food;
import com.food.backend.model.FoodCategory;
import com.food.backend.model.FoodItem;
import com.food.backend.repository.CategoryRepository;
import com.food.backend.repository.FoodRepository;
import com.food.backend.repository.FoodCategoryRepository;
import com.food.backend.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
public class DataInitializationService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private FoodRepository foodRepository;

    @Autowired
    private FoodCategoryRepository foodCategoryRepository;

    @Autowired
    private FoodItemRepository foodItemRepository;

    public Map<String, Object> initializeData() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Ensure frontend/admin asset images are available to be served by backend
            copyFrontendAndAdminImagesIntoBackendStatic();
            // Clear existing data first
            foodItemRepository.deleteAll();
            foodCategoryRepository.deleteAll();
            foodRepository.deleteAll();
            categoryRepository.deleteAll();
            
            // Initialize categories
            List<Category> categories = initializeCategories();
            
            // Initialize food categories
            List<FoodCategory> foodCategories = initializeFoodCategories();
            
            // Initialize food items
            List<FoodItem> foodItems = initializeFoodItems(categories);
            
            // Initialize foods (main table)
            List<Food> foods = initializeFoods();
            
            response.put("success", true);
            response.put("message", "All tables initialized successfully");
            response.put("categoriesAdded", categories.size());
            response.put("foodCategoriesAdded", foodCategories.size());
            response.put("foodItemsAdded", foodItems.size());
            response.put("foodsAdded", foods.size());
            
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error initializing data: " + e.getMessage());
        }
        
        return response;
    }

    private List<Category> initializeCategories() {
        List<Category> categories = Arrays.asList(
            new Category("Salad", "Fresh and healthy salad options", "menu_1.png"),
            new Category("Rolls", "Delicious rolls and wraps", "menu_2.png"),
            new Category("Deserts", "Sweet desserts and treats", "menu_3.png"),
            new Category("Sandwich", "Fresh sandwiches and subs", "menu_4.png"),
            new Category("Cake", "Delicious cakes and pastries", "menu_5.png"),
            new Category("Pure Veg", "Pure vegetarian dishes", "menu_6.png"),
            new Category("Pasta", "Italian pasta dishes", "menu_7.png"),
            new Category("Noodles", "Asian noodle dishes", "menu_8.png")
        );

        List<Category> savedCategories = categoryRepository.saveAll(categories);
        return savedCategories;
    }

    private List<FoodCategory> initializeFoodCategories() {
        List<FoodCategory> foodCategories = Arrays.asList(
            new FoodCategory("Salad", "menu_1.png"),
            new FoodCategory("Rolls", "menu_2.png"),
            new FoodCategory("Deserts", "menu_3.png"),
            new FoodCategory("Sandwich", "menu_4.png"),
            new FoodCategory("Cake", "menu_5.png"),
            new FoodCategory("Pure Veg", "menu_6.png"),
            new FoodCategory("Pasta", "menu_7.png"),
            new FoodCategory("Noodles", "menu_8.png")
        );

        List<FoodCategory> savedFoodCategories = foodCategoryRepository.saveAll(foodCategories);
        return savedFoodCategories;
    }

    private List<FoodItem> initializeFoodItems(List<Category> categories) {
        // Create a map to find categories by name
        Map<String, Category> categoryMap = new HashMap<>();
        for (Category category : categories) {
            categoryMap.put(category.getName(), category);
        }

        List<FoodItem> foodItems = Arrays.asList(
            // Salad Category
            new FoodItem("Greek salad", "Food provides essential nutrients for overall health and well-being", 12.0, "food_1.png", categoryMap.get("Salad")),
            new FoodItem("Veg salad", "Food provides essential nutrients for overall health and well-being", 18.0, "food_2.png", categoryMap.get("Salad")),
            new FoodItem("Clover Salad", "Food provides essential nutrients for overall health and well-being", 16.0, "food_3.png", categoryMap.get("Salad")),
            new FoodItem("Chicken Salad", "Food provides essential nutrients for overall health and well-being", 24.0, "food_4.png", categoryMap.get("Salad")),
            
            // Rolls Category
            new FoodItem("Lasagna Rolls", "Food provides essential nutrients for overall health and well-being", 14.0, "food_5.png", categoryMap.get("Rolls")),
            new FoodItem("Peri Peri Rolls", "Food provides essential nutrients for overall health and well-being", 12.0, "food_6.png", categoryMap.get("Rolls")),
            new FoodItem("Chicken Rolls", "Food provides essential nutrients for overall health and well-being", 20.0, "food_7.png", categoryMap.get("Rolls")),
            new FoodItem("Veg Rolls", "Food provides essential nutrients for overall health and well-being", 15.0, "food_8.png", categoryMap.get("Rolls")),
            
            // Deserts Category
            new FoodItem("Ripple Ice Cream", "Food provides essential nutrients for overall health and well-being", 14.0, "food_9.png", categoryMap.get("Deserts")),
            new FoodItem("Fruit Ice Cream", "Food provides essential nutrients for overall health and well-being", 22.0, "food_10.png", categoryMap.get("Deserts")),
            new FoodItem("Jar Ice Cream", "Food provides essential nutrients for overall health and well-being", 10.0, "food_11.png", categoryMap.get("Deserts")),
            new FoodItem("Vanilla Ice Cream", "Food provides essential nutrients for overall health and well-being", 12.0, "food_12.png", categoryMap.get("Deserts")),
            
            // Sandwich Category
            new FoodItem("Chicken Sandwich", "Food provides essential nutrients for overall health and well-being", 12.0, "food_13.png", categoryMap.get("Sandwich")),
            new FoodItem("Vegan Sandwich", "Food provides essential nutrients for overall health and well-being", 18.0, "food_14.png", categoryMap.get("Sandwich")),
            new FoodItem("Grilled Sandwich", "Food provides essential nutrients for overall health and well-being", 16.0, "food_15.png", categoryMap.get("Sandwich")),
            new FoodItem("Bread Sandwich", "Food provides essential nutrients for overall health and well-being", 24.0, "food_16.png", categoryMap.get("Sandwich")),
            
            // Cake Category
            new FoodItem("Cup Cake", "Food provides essential nutrients for overall health and well-being", 14.0, "food_17.png", categoryMap.get("Cake")),
            new FoodItem("Vegan Cake", "Food provides essential nutrients for overall health and well-being", 12.0, "food_18.png", categoryMap.get("Cake")),
            new FoodItem("Butterscotch Cake", "Food provides essential nutrients for overall health and well-being", 20.0, "food_19.png", categoryMap.get("Cake")),
            new FoodItem("Sliced Cake", "Food provides essential nutrients for overall health and well-being", 15.0, "food_20.png", categoryMap.get("Cake")),
            
            // Pure Veg Category
            new FoodItem("Garlic Mushroom", "Food provides essential nutrients for overall health and well-being", 14.0, "food_21.png", categoryMap.get("Pure Veg")),
            new FoodItem("Fried Cauliflower", "Food provides essential nutrients for overall health and well-being", 22.0, "food_22.png", categoryMap.get("Pure Veg")),
            new FoodItem("Mix Veg Pulao", "Food provides essential nutrients for overall health and well-being", 10.0, "food_23.png", categoryMap.get("Pure Veg")),
            new FoodItem("Rice Zucchini", "Food provides essential nutrients for overall health and well-being", 12.0, "food_24.png", categoryMap.get("Pure Veg")),
            
            // Pasta Category
            new FoodItem("Cheese Pasta", "Food provides essential nutrients for overall health and well-being", 12.0, "food_25.png", categoryMap.get("Pasta")),
            new FoodItem("Tomato Pasta", "Food provides essential nutrients for overall health and well-being", 18.0, "food_26.png", categoryMap.get("Pasta")),
            new FoodItem("Creamy Pasta", "Food provides essential nutrients for overall health and well-being", 16.0, "food_27.png", categoryMap.get("Pasta")),
            new FoodItem("Chicken Pasta", "Food provides essential nutrients for overall health and well-being", 24.0, "food_28.png", categoryMap.get("Pasta")),
            
            // Noodles Category
            new FoodItem("Buttter Noodles", "Food provides essential nutrients for overall health and well-being", 14.0, "food_29.png", categoryMap.get("Noodles")),
            new FoodItem("Veg Noodles", "Food provides essential nutrients for overall health and well-being", 12.0, "food_30.png", categoryMap.get("Noodles")),
            new FoodItem("Somen Noodles", "Food provides essential nutrients for overall health and well-being", 20.0, "food_31.png", categoryMap.get("Noodles")),
            new FoodItem("Cooked Noodles", "Food provides essential nutrients for overall health and well-being", 15.0, "food_32.png", categoryMap.get("Noodles"))
        );

        List<FoodItem> savedFoodItems = foodItemRepository.saveAll(foodItems);
        return savedFoodItems;
    }

    private List<Food> initializeFoods() {
        List<Food> foods = Arrays.asList(
            // Salad Category
            new Food("Greek salad", "Food provides essential nutrients for overall health and well-being", 12.0, "food_1.png", "Salad"),
            new Food("Veg salad", "Food provides essential nutrients for overall health and well-being", 18.0, "food_2.png", "Salad"),
            new Food("Clover Salad", "Food provides essential nutrients for overall health and well-being", 16.0, "food_3.png", "Salad"),
            new Food("Chicken Salad", "Food provides essential nutrients for overall health and well-being", 24.0, "food_4.png", "Salad"),
            
            // Rolls Category
            new Food("Lasagna Rolls", "Food provides essential nutrients for overall health and well-being", 14.0, "food_5.png", "Rolls"),
            new Food("Peri Peri Rolls", "Food provides essential nutrients for overall health and well-being", 12.0, "food_6.png", "Rolls"),
            new Food("Chicken Rolls", "Food provides essential nutrients for overall health and well-being", 20.0, "food_7.png", "Rolls"),
            new Food("Veg Rolls", "Food provides essential nutrients for overall health and well-being", 15.0, "food_8.png", "Rolls"),
            
            // Deserts Category
            new Food("Ripple Ice Cream", "Food provides essential nutrients for overall health and well-being", 14.0, "food_9.png", "Deserts"),
            new Food("Fruit Ice Cream", "Food provides essential nutrients for overall health and well-being", 22.0, "food_10.png", "Deserts"),
            new Food("Jar Ice Cream", "Food provides essential nutrients for overall health and well-being", 10.0, "food_11.png", "Deserts"),
            new Food("Vanilla Ice Cream", "Food provides essential nutrients for overall health and well-being", 12.0, "food_12.png", "Deserts"),
            
            // Sandwich Category
            new Food("Chicken Sandwich", "Food provides essential nutrients for overall health and well-being", 12.0, "food_13.png", "Sandwich"),
            new Food("Vegan Sandwich", "Food provides essential nutrients for overall health and well-being", 18.0, "food_14.png", "Sandwich"),
            new Food("Grilled Sandwich", "Food provides essential nutrients for overall health and well-being", 16.0, "food_15.png", "Sandwich"),
            new Food("Bread Sandwich", "Food provides essential nutrients for overall health and well-being", 24.0, "food_16.png", "Sandwich"),
            
            // Cake Category
            new Food("Cup Cake", "Food provides essential nutrients for overall health and well-being", 14.0, "food_17.png", "Cake"),
            new Food("Vegan Cake", "Food provides essential nutrients for overall health and well-being", 12.0, "food_18.png", "Cake"),
            new Food("Butterscotch Cake", "Food provides essential nutrients for overall health and well-being", 20.0, "food_19.png", "Cake"),
            new Food("Sliced Cake", "Food provides essential nutrients for overall health and well-being", 15.0, "food_20.png", "Cake"),
            
            // Pure Veg Category
            new Food("Garlic Mushroom", "Food provides essential nutrients for overall health and well-being", 14.0, "food_21.png", "Pure Veg"),
            new Food("Fried Cauliflower", "Food provides essential nutrients for overall health and well-being", 22.0, "food_22.png", "Pure Veg"),
            new Food("Mix Veg Pulao", "Food provides essential nutrients for overall health and well-being", 10.0, "food_23.png", "Pure Veg"),
            new Food("Rice Zucchini", "Food provides essential nutrients for overall health and well-being", 12.0, "food_24.png", "Pure Veg"),
            
            // Pasta Category
            new Food("Cheese Pasta", "Food provides essential nutrients for overall health and well-being", 12.0, "food_25.png", "Pasta"),
            new Food("Tomato Pasta", "Food provides essential nutrients for overall health and well-being", 18.0, "food_26.png", "Pasta"),
            new Food("Creamy Pasta", "Food provides essential nutrients for overall health and well-being", 16.0, "food_27.png", "Pasta"),
            new Food("Chicken Pasta", "Food provides essential nutrients for overall health and well-being", 24.0, "food_28.png", "Pasta"),
            
            // Noodles Category
            new Food("Buttter Noodles", "Food provides essential nutrients for overall health and well-being", 14.0, "food_29.png", "Noodles"),
            new Food("Veg Noodles", "Food provides essential nutrients for overall health and well-being", 12.0, "food_30.png", "Noodles"),
            new Food("Somen Noodles", "Food provides essential nutrients for overall health and well-being", 20.0, "food_31.png", "Noodles"),
            new Food("Cooked Noodles", "Food provides essential nutrients for overall health and well-being", 15.0, "food_32.png", "Noodles")
        );

        List<Food> savedFoods = foodRepository.saveAll(foods);
        return savedFoods;
    }

    public Map<String, Object> clearData() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            foodItemRepository.deleteAll();
            foodCategoryRepository.deleteAll();
            foodRepository.deleteAll();
            categoryRepository.deleteAll();
            
            response.put("success", true);
            response.put("message", "All data cleared successfully");
            
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error clearing data: " + e.getMessage());
        }
        
        return response;
    }

    public Map<String, Object> getDataStatus() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            long categoryCount = categoryRepository.count();
            long foodCount = foodRepository.count();
            
            // Check if the data is from frontend assets (look for categories with images)
            List<Category> categoriesWithImages = categoryRepository.findAll().stream()
                .filter(cat -> cat.getImage() != null && !cat.getImage().isEmpty())
                .toList();
            boolean hasFrontendData = categoriesWithImages.size() >= 8;
            
            response.put("success", true);
            response.put("categoryCount", categoryCount);
            response.put("foodCount", foodCount);
            response.put("hasFrontendData", hasFrontendData);
            response.put("message", "Data status retrieved successfully");
            
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error getting data status: " + e.getMessage());
        }
        
        return response;
    }

    public Map<String, Object> initializeFrontendData() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Ensure frontend/admin asset images are available to be served by backend
            copyFrontendAndAdminImagesIntoBackendStatic();
            // Clear existing data first
            foodItemRepository.deleteAll();
            foodCategoryRepository.deleteAll();
            foodRepository.deleteAll();
            categoryRepository.deleteAll();
            
            // Initialize categories
            List<Category> categories = initializeCategories();
            
            // Initialize food categories
            List<FoodCategory> foodCategories = initializeFoodCategories();
            
            // Initialize food items
            List<FoodItem> foodItems = initializeFoodItems(categories);
            
            // Initialize foods (main table)
            List<Food> foods = initializeFoods();
            
            response.put("success", true);
            response.put("message", "Frontend data initialized successfully");
            response.put("categoriesAdded", categories.size());
            response.put("foodCategoriesAdded", foodCategories.size());
            response.put("foodItemsAdded", foodItems.size());
            response.put("foodsAdded", foods.size());
            
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error initializing frontend data: " + e.getMessage());
        }
        
        return response;
    }

    private void copyFrontendAndAdminImagesIntoBackendStatic() {
        try {
            String backendProjectDir = System.getProperty("user.dir");
            // Running from module directory: backend/backend
            java.io.File backendDir = new java.io.File(backendProjectDir);
            java.io.File repoRoot = backendDir.getParentFile(); // .../Yummigo

            java.io.File frontendAssets = new java.io.File(repoRoot, "frontend/src/assets");
            java.io.File adminAssets = new java.io.File(repoRoot, "admin/src/assets");

            java.io.File backendStaticImages = new java.io.File(backendDir, "src/main/resources/static/images");
            if (!backendStaticImages.exists()) {
                // noinspection ResultOfMethodCallIgnored
                backendStaticImages.mkdirs();
            }

            // Whitelist of image file names referenced by DB seeds and settings
            java.util.List<String> expectedFiles = java.util.Arrays.asList(
                // Menu/category images
                "menu_1.png","menu_2.png","menu_3.png","menu_4.png","menu_5.png","menu_6.png","menu_7.png","menu_8.png",
                // Food images
                "food_1.png","food_2.png","food_3.png","food_4.png","food_5.png","food_6.png","food_7.png","food_8.png",
                "food_9.png","food_10.png","food_11.png","food_12.png","food_13.png","food_14.png","food_15.png","food_16.png",
                "food_17.png","food_18.png","food_19.png","food_20.png","food_21.png","food_22.png","food_23.png","food_24.png",
                "food_25.png","food_26.png","food_27.png","food_28.png","food_29.png","food_30.png","food_31.png","food_32.png",
                // Settings / header / logo
                "logo.png","header_img.jpg","header_img.png"
            );

            java.util.List<java.io.File> sources = new java.util.ArrayList<>();
            for (String name : expectedFiles) {
                java.io.File fromFrontend = new java.io.File(frontendAssets, name);
                if (fromFrontend.exists()) sources.add(fromFrontend);
                java.io.File fromAdmin = new java.io.File(adminAssets, name);
                if (fromAdmin.exists()) sources.add(fromAdmin);
            }

            for (java.io.File src : sources) {
                java.io.File dest = new java.io.File(backendStaticImages, src.getName());
                try {
                    java.nio.file.Files.copy(
                        src.toPath(),
                        dest.toPath(),
                        java.nio.file.StandardCopyOption.REPLACE_EXISTING
                    );
                } catch (Exception ignored) {
                    // Best-effort copy; continue
                }
            }

            // Also mirror to target/classes for immediate dev runtime access if present
            java.io.File targetImages = new java.io.File(backendDir, "target/classes/static/images");
            if (targetImages.exists() || targetImages.mkdirs()) {
                for (String name : expectedFiles) {
                    java.io.File src = new java.io.File(backendStaticImages, name);
                    if (src.exists()) {
                        java.io.File dest = new java.io.File(targetImages, name);
                        try {
                            java.nio.file.Files.copy(
                                src.toPath(),
                                dest.toPath(),
                                java.nio.file.StandardCopyOption.REPLACE_EXISTING
                            );
                        } catch (Exception ignored) {
                        }
                    }
                }
            }
        } catch (Exception ignored) {
            // Non-fatal; if copy fails, backend may still have images bundled already
        }
    }
} 