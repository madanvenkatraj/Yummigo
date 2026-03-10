package com.food.backend.controller;

import com.food.backend.service.DataInitializationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/data")
@CrossOrigin(origins = "*")
public class DataInitializationController {

    @Autowired
    private DataInitializationService dataInitializationService;

    @PostMapping("/initialize")
    public ResponseEntity<Map<String, Object>> initializeData() {
        Map<String, Object> response = dataInitializationService.initializeData();
        
        if ((Boolean) response.get("success")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/initialize-frontend")
    public ResponseEntity<Map<String, Object>> initializeFrontendData() {
        Map<String, Object> response = dataInitializationService.initializeFrontendData();
        
        if ((Boolean) response.get("success")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Map<String, Object>> clearData() {
        Map<String, Object> response = dataInitializationService.clearData();
        
        if ((Boolean) response.get("success")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/status")
    public ResponseEntity<Map<String, Object>> getDataStatus() {
        Map<String, Object> response = dataInitializationService.getDataStatus();
        return ResponseEntity.ok(response);
    }
} 