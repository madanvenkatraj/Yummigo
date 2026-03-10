package com.food.backend.controller;

import com.food.backend.model.FoodItem;
import com.food.backend.model.Category;
import com.food.backend.repository.FoodItemRepository;
import com.food.backend.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/food-items")
@CrossOrigin(origins = "*")
public class FoodItemController {

    @Autowired
    private FoodItemRepository foodItemRepo;

    @Autowired
    private CategoryRepository categoryRepo;

    @GetMapping("/list")
    public ResponseEntity<Map<String, Object>> getAllFoodItems() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<FoodItem> foodItems = foodItemRepo.findAll();
            response.put("success", true);
            response.put("data", foodItems);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food items");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addFoodItem(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            String name = (String) request.get("name");
            String description = (String) request.get("description");
            Double price = Double.parseDouble(request.get("price").toString());
            String image = (String) request.get("image");
            String categoryName = (String) request.get("category");
            
            if (name == null || price == null) {
                response.put("success", false);
                response.put("message", "Name and price are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Find the category
            Category category = categoryRepo.findByName(categoryName);
            if (category == null) {
                response.put("success", false);
                response.put("message", "Category not found: " + categoryName);
                return ResponseEntity.badRequest().body(response);
            }
            
            FoodItem foodItem = new FoodItem(name, description, price, image, category);
            FoodItem savedFoodItem = foodItemRepo.save(foodItem);
            
            response.put("success", true);
            response.put("data", savedFoodItem);
            response.put("message", "Food item added successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while adding food item: " + e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/category/{categoryName}")
    public ResponseEntity<Map<String, Object>> getFoodItemsByCategory(@PathVariable String categoryName) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<FoodItem> foodItems = foodItemRepo.findByCategoryName(categoryName);
            response.put("success", true);
            response.put("data", foodItems);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food items by category");
        }
        
        return ResponseEntity.ok(response);
    }
} 