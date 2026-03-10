package com.food.backend.controller;

import com.food.backend.model.FoodCategory;
import com.food.backend.repository.FoodCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/food-categories")
@CrossOrigin(origins = "*")
public class FoodCategoryController {

    @Autowired
    private FoodCategoryRepository foodCategoryRepo;

    @GetMapping("/list")
    public ResponseEntity<Map<String, Object>> getAllFoodCategories() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<FoodCategory> foodCategories = foodCategoryRepo.findAll();
            response.put("success", true);
            response.put("data", foodCategories);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food categories");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addFoodCategory(@RequestBody FoodCategory foodCategory) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (foodCategory.getName() == null) {
                response.put("success", false);
                response.put("message", "Name is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            FoodCategory savedFoodCategory = foodCategoryRepo.save(foodCategory);
            
            response.put("success", true);
            response.put("data", savedFoodCategory);
            response.put("message", "Food category added successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while adding food category");
        }
        
        return ResponseEntity.ok(response);
    }
} 