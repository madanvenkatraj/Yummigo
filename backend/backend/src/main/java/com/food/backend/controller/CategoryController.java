package com.food.backend.controller;

import com.food.backend.model.Category;
import com.food.backend.model.Food;
import com.food.backend.repository.CategoryRepository;
import com.food.backend.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "*")
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepo;

    @Autowired
    private FoodRepository foodRepo;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllCategories() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<Category> categories = categoryRepo.findAll();
            response.put("success", true);
            response.put("data", categories);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching categories");
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getCategoryById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Category category = categoryRepo.findById(id).orElse(null);
            if (category != null) {
                response.put("success", true);
                response.put("data", category);
            } else {
                response.put("success", false);
                response.put("message", "Category not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching category");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> addCategory(@RequestBody Category category) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (category.getName() == null || category.getName().trim().isEmpty()) {
                response.put("success", false);
                response.put("message", "Category name is required");
                return ResponseEntity.badRequest().body(response);
            }
            
            Category existingCategory = categoryRepo.findByName(category.getName().trim());
            if (existingCategory != null) {
                response.put("success", false);
                response.put("message", "Category already exists");
                return ResponseEntity.badRequest().body(response);
            }
            
            Category savedCategory = categoryRepo.save(category);
            response.put("success", true);
            response.put("data", savedCategory);
            response.put("message", "Category added successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while adding category");
        }
        
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateCategory(@PathVariable Long id, @RequestBody Category category) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Category existingCategory = categoryRepo.findById(id).orElse(null);
            if (existingCategory == null) {
                response.put("success", false);
                response.put("message", "Category not found");
                return ResponseEntity.notFound().build();
            }
            
            if (category.getName() != null && !category.getName().trim().isEmpty()) {
                // Check if the new name conflicts with another category
                Category categoryWithSameName = categoryRepo.findByName(category.getName().trim());
                if (categoryWithSameName != null && !categoryWithSameName.getId().equals(id)) {
                    response.put("success", false);
                    response.put("message", "Category name already exists");
                    return ResponseEntity.badRequest().body(response);
                }
                existingCategory.setName(category.getName().trim());
            }
            
            if (category.getDescription() != null) {
                existingCategory.setDescription(category.getDescription().trim());
            }
            
            if (category.getImage() != null) {
                existingCategory.setImage(category.getImage());
            }
            
            Category updatedCategory = categoryRepo.save(existingCategory);
            response.put("success", true);
            response.put("data", updatedCategory);
            response.put("message", "Category updated successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while updating category");
        }
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteCategory(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Category category = categoryRepo.findById(id).orElse(null);
            if (category == null) {
                response.put("success", false);
                response.put("message", "Category not found");
                return ResponseEntity.notFound().build();
            }
            
            // Check if any food items are using this category
            List<Food> foodsUsingCategory = foodRepo.findByCategory(category.getName());
            if (!foodsUsingCategory.isEmpty()) {
                response.put("success", false);
                response.put("message", "Cannot delete category. " + foodsUsingCategory.size() + " food item(s) are using this category. Please remove or reassign these items first.");
                response.put("foodItemsCount", foodsUsingCategory.size());
                return ResponseEntity.badRequest().body(response);
            }
            
            categoryRepo.deleteById(id);
            response.put("success", true);
            response.put("message", "Category deleted successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while deleting category");
        }
        
        return ResponseEntity.ok(response);
    }
} 