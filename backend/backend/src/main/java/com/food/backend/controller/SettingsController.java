package com.food.backend.controller;

import com.food.backend.model.Settings;
import com.food.backend.repository.SettingsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin(origins = "*")
public class SettingsController {

    @Autowired
    private SettingsRepository settingsRepo;

    // Get current settings
    @GetMapping
    public ResponseEntity<Map<String, Object>> getSettings() {
        Map<String, Object> response = new HashMap<>();
        try {
            Settings settings = settingsRepo.findFirstByOrderByIdAsc();
            if (settings != null) {
                response.put("success", true);
                response.put("data", settings);
            } else {
                // Return default settings if none exist
                Settings defaultSettings = new Settings(
                    "logo.png", // Default logo
                    "Yummigo", // Default company name
                    "+91-96295 96721", // Default phone
                    "contact@yummigo.com", // Default email
                    "123 Food Street, Cuisine City", // Default address
                    "https://facebook.com/yummigo", // Default Facebook
                    "https://twitter.com/yummigo", // Default Twitter
                    "https://linkedin.com/company/yummigo", // Default LinkedIn
                    "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise.", // Default description
                    "Copyright 2025 @ Yummigo.com - All Right Reserved.", // Default copyright
                    "header_img.jpg", // Default header image
                    "Order your favourite food here", // Default header title
                    "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time." // Default header description
                );
                response.put("success", true);
                response.put("data", defaultSettings);
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching settings");
        }
        return ResponseEntity.ok(response);
    }

    // Update settings
    @PutMapping
    public ResponseEntity<Map<String, Object>> updateSettings(@RequestBody Settings settings) {
        Map<String, Object> response = new HashMap<>();
        try {
            Settings existingSettings = settingsRepo.findFirstByOrderByIdAsc();
            
            if (existingSettings != null) {
                // Update existing settings
                existingSettings.setCompanyName(settings.getCompanyName());
                existingSettings.setPhoneNumber(settings.getPhoneNumber());
                existingSettings.setEmail(settings.getEmail());
                existingSettings.setAddress(settings.getAddress());
                existingSettings.setFacebookUrl(settings.getFacebookUrl());
                existingSettings.setTwitterUrl(settings.getTwitterUrl());
                existingSettings.setLinkedinUrl(settings.getLinkedinUrl());
                existingSettings.setAboutDescription(settings.getAboutDescription());
                existingSettings.setCopyrightText(settings.getCopyrightText());
                
                // Update header settings
                if (settings.getHeaderTitle() != null) {
                    existingSettings.setHeaderTitle(settings.getHeaderTitle());
                }
                if (settings.getHeaderDescription() != null) {
                    existingSettings.setHeaderDescription(settings.getHeaderDescription());
                }
                
                // Only update logo if provided
                if (settings.getLogoImage() != null && !settings.getLogoImage().isEmpty()) {
                    existingSettings.setLogoImage(settings.getLogoImage());
                }
                
                // Only update header image if provided
                if (settings.getHeaderImage() != null && !settings.getHeaderImage().isEmpty()) {
                    existingSettings.setHeaderImage(settings.getHeaderImage());
                }
                
                Settings savedSettings = settingsRepo.save(existingSettings);
                response.put("success", true);
                response.put("data", savedSettings);
                response.put("message", "Settings updated successfully");
            } else {
                // Create new settings
                Settings newSettings = settingsRepo.save(settings);
                response.put("success", true);
                response.put("data", newSettings);
                response.put("message", "Settings created successfully");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while updating settings");
        }
        return ResponseEntity.ok(response);
    }

    // Upload logo image
    @PostMapping("/upload-logo")
    public ResponseEntity<Map<String, Object>> uploadLogo(@RequestParam("image") MultipartFile file) {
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
                response.put("message", "Please select a valid image file");
                return ResponseEntity.badRequest().body(response);
            }

            // Validate file size (max 5MB)
            if (file.getSize() > 5 * 1024 * 1024) {
                response.put("success", false);
                response.put("message", "Image size should be less than 5MB");
                return ResponseEntity.badRequest().body(response);
            }

            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = "logo_" + UUID.randomUUID().toString() + extension;

            // Save file to images directory
            String uploadDir = "src/main/resources/static/images/";
            File uploadPath = new File(uploadDir);
            if (!uploadPath.exists()) {
                uploadPath.mkdirs();
            }

            Path filePath = Paths.get(uploadDir + filename);
            Files.write(filePath, file.getBytes());

            // Update settings with new logo filename
            Settings settings = settingsRepo.findFirstByOrderByIdAsc();
            if (settings == null) {
                settings = new Settings();
            }
            settings.setLogoImage(filename);
            settingsRepo.save(settings);

            response.put("success", true);
            response.put("filename", filename);
            response.put("message", "Logo uploaded successfully");
        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Failed to upload logo: " + e.getMessage());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while uploading logo");
        }
        return ResponseEntity.ok(response);
    }

    // Upload title logo image (for <link rel="icon"> or page title usage)
    @PostMapping("/upload-title-logo")
    public ResponseEntity<Map<String, Object>> uploadTitleLogo(@RequestParam("image") MultipartFile file) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (file.isEmpty()) {
                response.put("success", false);
                response.put("message", "Please select an image file");
                return ResponseEntity.badRequest().body(response);
            }

            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                response.put("success", false);
                response.put("message", "Please select a valid image file");
                return ResponseEntity.badRequest().body(response);
            }

            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = "title_logo_" + UUID.randomUUID() + extension;

            String uploadDir = "src/main/resources/static/images/";
            File uploadPath = new File(uploadDir);
            if (!uploadPath.exists()) {
                uploadPath.mkdirs();
            }

            Path filePath = Paths.get(uploadDir + filename);
            Files.write(filePath, file.getBytes());

            Settings settings = settingsRepo.findFirstByOrderByIdAsc();
            if (settings == null) {
                settings = new Settings();
            }
            settings.setTitleLogoImage(filename);
            settingsRepo.save(settings);

            response.put("success", true);
            response.put("filename", filename);
            response.put("message", "Title logo uploaded successfully");
        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Failed to upload title logo: " + e.getMessage());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while uploading title logo");
        }
        return ResponseEntity.ok(response);
    }

    // Upload header image
    @PostMapping("/upload-header-image")
    public ResponseEntity<Map<String, Object>> uploadHeaderImage(@RequestParam("image") MultipartFile file) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (file.isEmpty()) {
                response.put("success", false);
                response.put("message", "Please select an image file");
                return ResponseEntity.badRequest().body(response);
            }

            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                response.put("success", false);
                response.put("message", "Please select a valid image file");
                return ResponseEntity.badRequest().body(response);
            }

            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = "header_" + UUID.randomUUID() + extension;

            String uploadDir = "src/main/resources/static/images/";
            File uploadPath = new File(uploadDir);
            if (!uploadPath.exists()) {
                uploadPath.mkdirs();
            }

            Path filePath = Paths.get(uploadDir + filename);
            Files.write(filePath, file.getBytes());

            Settings settings = settingsRepo.findFirstByOrderByIdAsc();
            if (settings == null) {
                settings = new Settings();
            }
            settings.setHeaderImage(filename);
            settingsRepo.save(settings);

            response.put("success", true);
            response.put("filename", filename);
            response.put("message", "Header image uploaded successfully");
        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "Failed to upload header image: " + e.getMessage());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while uploading header image");
        }
        return ResponseEntity.ok(response);
    }

    // Reset to default settings
    @PostMapping("/reset")
    public ResponseEntity<Map<String, Object>> resetToDefault() {
        Map<String, Object> response = new HashMap<>();
        try {
            Settings defaultSettings = new Settings(
                "logo.png",
                "Yummigo",
                "+91-96295 96721",
                "contact@yummigo.com",
                "123 Food Street, Cuisine City",
                "https://facebook.com/yummigo",
                "https://twitter.com/yummigo",
                "https://linkedin.com/company/yummigo",
                "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise.",
                "Copyright 2025 @ Yummigo.com - All Right Reserved.",
                "header_img.jpg",
                "Order your favourite food here",
                "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time."
            );

            Settings existingSettings = settingsRepo.findFirstByOrderByIdAsc();
            if (existingSettings != null) {
                defaultSettings.setId(existingSettings.getId());
            }

            Settings savedSettings = settingsRepo.save(defaultSettings);
            response.put("success", true);
            response.put("data", savedSettings);
            response.put("message", "Settings reset to default successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while resetting settings");
        }
        return ResponseEntity.ok(response);
    }
}
