package com.food.backend.controller;

import com.food.backend.model.User;
import com.food.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (user.getEmail() == null || user.getPassword() == null) {
                response.put("success", false);
                response.put("message", "Email and password are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            User existingUser = userRepo.findByEmail(user.getEmail());
            
            if (existingUser != null && existingUser.getPassword().equals(user.getPassword())) {
                response.put("success", true);
                response.put("token", "token_" + existingUser.getId());
                response.put("role", existingUser.getRole());
                response.put("message", "Login successful");
            } else {
                response.put("success", false);
                response.put("message", "Invalid credentials");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred during login");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            if (user.getName() == null || user.getEmail() == null || user.getPassword() == null) {
                response.put("success", false);
                response.put("message", "Name, email and password are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            User existingUser = userRepo.findByEmail(user.getEmail());
            
            if (existingUser != null) {
                response.put("success", false);
                response.put("message", "User already exists");
            } else {
                user.setRole("user");
                User savedUser = userRepo.save(user);
                response.put("success", true);
                response.put("token", "token_" + savedUser.getId());
                response.put("message", "Registration successful");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred during registration");
        }
        
        return ResponseEntity.ok(response);
    }
} 