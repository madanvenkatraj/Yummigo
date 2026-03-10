package com.food.backend.controller;

import com.food.backend.model.Food;
import com.food.backend.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/food")
@CrossOrigin(origins = "*")
public class FoodController {

    @Autowired
    private FoodRepository foodRepo;

    @GetMapping("/list")
    public ResponseEntity<Map<String, Object>> getAllFood() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<Food> foods = foodRepo.findByAvailableTrue();
            response.put("success", true);
            response.put("data", foods);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food items");
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/admin/list")
    public ResponseEntity<Map<String, Object>> getAllFoodForAdmin() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<Food> foods = foodRepo.findAll();
            response.put("success", true);
            response.put("data", foods);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food items");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addFood(@RequestBody Food food) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (food.getName() == null || food.getPrice() == null) {
                response.put("success", false);
                response.put("message", "Name and price are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Set default image if none provided
            if (food.getImage() == null || food.getImage().trim().isEmpty()) {
                food.setImage("food_1.png"); // Default image
            }
            
            food.setAvailable(true);
            food.setStockStatus("Available");
            Food savedFood = foodRepo.save(food);
            
            response.put("success", true);
            response.put("data", savedFood);
            response.put("message", "Food item added successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while adding food item: " + e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/upload-image")
    public ResponseEntity<Map<String, Object>> uploadImage(@RequestParam("image") MultipartFile file) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (file.isEmpty()) {
                response.put("success", false);
                response.put("message", "Please select an image file");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Validate file type
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                response.put("success", false);
                response.put("message", "Please upload an image file");
                return ResponseEntity.badRequest().body(response);
            }
            
            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String fileExtension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            
            String filename = "food_" + System.currentTimeMillis() + fileExtension;
            
            // Create upload directory in the project root
            String projectRoot = System.getProperty("user.dir");
            String uploadDir = projectRoot + "/src/main/resources/static/images/";
            System.out.println("Project root: " + projectRoot);
            System.out.println("Upload directory: " + uploadDir);
            
            File dir = new File(uploadDir);
            if (!dir.exists()) {
                System.out.println("Creating upload directory: " + uploadDir);
                boolean created = dir.mkdirs();
                if (!created) {
                    System.err.println("Failed to create upload directory: " + uploadDir);
                    response.put("success", false);
                    response.put("message", "Could not create upload directory: " + uploadDir);
                    return ResponseEntity.badRequest().body(response);
                }
                System.out.println("Upload directory created successfully");
            } else {
                System.out.println("Upload directory already exists: " + uploadDir);
            }
            
            // Save file to the upload directory
            File dest = new File(uploadDir + filename);
            try {
                file.transferTo(dest);
                System.out.println("Image saved successfully to: " + dest.getAbsolutePath());
            } catch (Exception e) {
                System.err.println("Error saving image: " + e.getMessage());
                response.put("success", false);
                response.put("message", "Failed to save image file: " + e.getMessage());
                return ResponseEntity.badRequest().body(response);
            }
            
            // Also copy to target directory for runtime access
            String targetDir = projectRoot + "/target/classes/static/images/";
            File targetDirFile = new File(targetDir);
            if (!targetDirFile.exists()) {
                targetDirFile.mkdirs();
            }
            
            try {
                File targetDest = new File(targetDir + filename);
                java.nio.file.Files.copy(dest.toPath(), targetDest.toPath(), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
            } catch (Exception e) {
                // If target directory copy fails, it's not critical - the main file is saved
                System.out.println("Warning: Could not copy to target directory: " + e.getMessage());
            }
            
            response.put("success", true);
            response.put("filename", filename);
            response.put("message", "Image uploaded successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while uploading image: " + e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateFood(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Long foodId = Long.parseLong(request.get("id").toString());
            
            Food food = foodRepo.findById(foodId).orElse(null);
            if (food != null) {
                // Update availability if provided
                if (request.containsKey("available")) {
                    Boolean available = (Boolean) request.get("available");
                    food.setAvailable(available);
                }
                
                // Update price if provided
                if (request.containsKey("price")) {
                    Double price = Double.parseDouble(request.get("price").toString());
                    food.setPrice(price);
                }
                
                // Update stock status if provided
                if (request.containsKey("stockStatus")) {
                    String stockStatus = (String) request.get("stockStatus");
                    food.setStockStatus(stockStatus);
                }
                
                Food updatedFood = foodRepo.save(food);
                
                response.put("success", true);
                response.put("data", updatedFood);
                response.put("message", "Food item updated successfully");
            } else {
                response.put("success", false);
                response.put("message", "Food item not found");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while updating food item");
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getFoodByCategory(@PathVariable String category) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            List<Food> foods = foodRepo.findByCategory(category);
            response.put("success", true);
            response.put("data", foods);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching food items");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/sync-with-frontend")
    public ResponseEntity<Map<String, Object>> syncWithFrontendAssets() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // This endpoint can be used to sync frontend assets with database
            // For now, it just returns the current food list
            List<Food> foods = foodRepo.findAll();
            response.put("success", true);
            response.put("data", foods);
            response.put("message", "Food data synced with frontend assets");
            response.put("totalItems", foods.size());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while syncing food data");
        }
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Map<String, Object>> deleteFood(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Food food = foodRepo.findById(id).orElse(null);
            if (food == null) {
                response.put("success", false);
                response.put("message", "Food item not found");
                return ResponseEntity.notFound().build();
            }
            
            // Check if food item is in any active orders
            // This is a basic check - you might want to add more sophisticated logic
            // to prevent deletion of items that are currently in orders
            
            foodRepo.deleteById(id);
            
            response.put("success", true);
            response.put("message", "Food item deleted successfully");
            response.put("deletedItem", food.getName());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while deleting food item: " + e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }
} 