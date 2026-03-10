package com.food.backend.controller;

import com.food.backend.model.Order;
import com.food.backend.model.OrderItem;
import com.food.backend.repository.OrderRepository;
import com.food.backend.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/order")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepo;
    
    @Autowired
    private FoodRepository foodRepo;

    @PostMapping("/verify")
    public ResponseEntity<Map<String, Object>> verifyPayment(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            String success = (String) request.get("success");
            String orderId = (String) request.get("orderId");
            
            if ("true".equals(success)) {
                response.put("success", true);
                response.put("message", "Payment verified successfully");
            } else {
                response.put("success", false);
                response.put("message", "Payment verification failed");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred during payment verification");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/userorders")
    public ResponseEntity<Map<String, Object>> getUserOrders(@RequestHeader("token") String token) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Extract user ID from token (token format: "token_123")
            String userIdStr = token.replace("token_", "");
            Long userId = Long.parseLong(userIdStr);
            
            List<Order> orders = orderRepo.findByUserIdOrderByOrderDateDesc(userId);
            
            response.put("success", true);
            response.put("data", orders);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching orders");
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/list")
    public ResponseEntity<Map<String, Object>> getAllOrders() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Get only active orders (excluding cancelled orders) for admin view
            List<Order> activeOrders = orderRepo.findByStatusNotOrderByOrderDateDesc("Cancelled");
            
            response.put("success", true);
            response.put("data", activeOrders);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching orders");
        }
        
        return ResponseEntity.ok(response);
    }

    @GetMapping("/list/all")
    public ResponseEntity<Map<String, Object>> getAllOrdersIncludingCancelled() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Get all orders including cancelled ones (for admin reference if needed)
            List<Order> allOrders = orderRepo.findAll();
            
            response.put("success", true);
            response.put("data", allOrders);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while fetching orders");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateOrderStatus(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Long orderId = Long.parseLong(request.get("orderId").toString());
            String status = (String) request.get("status");
            
            Order order = orderRepo.findById(orderId).orElse(null);
            if (order != null) {
                order.setStatus(status);
                orderRepo.save(order);
                response.put("success", true);
                response.put("message", "Order status updated successfully");
            } else {
                response.put("success", false);
                response.put("message", "Order not found");
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while updating order");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/create")
    public ResponseEntity<Map<String, Object>> createOrder(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            Long userId = Long.parseLong(request.get("userId").toString());
            Double amount = Double.parseDouble(request.get("amount").toString());
            String address = (String) request.get("address");
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> itemsData = (List<Map<String, Object>>) request.get("items");
            
            // Extract detailed delivery information
            String customerName = (String) request.get("customerName");
            String phoneNumber = (String) request.get("phoneNumber");
            String street = (String) request.get("street");
            String city = (String) request.get("city");
            String state = (String) request.get("state");
            String zipCode = (String) request.get("zipCode");
            String country = (String) request.get("country");
            
            List<OrderItem> items = itemsData.stream()
                .map(item -> new OrderItem(
                    Long.parseLong(item.get("foodId").toString()),
                    (String) item.get("name"),
                    Integer.parseInt(item.get("quantity").toString()),
                    Double.parseDouble(item.get("price").toString())
                ))
                .toList();
            
            Order order = new Order(userId, "Pending", amount, address, items, 
                                  customerName, phoneNumber, street, city, state, zipCode, country);
            Order savedOrder = orderRepo.save(order);
            
            response.put("success", true);
            response.put("orderId", savedOrder.getId());
            response.put("message", "Order created successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while creating order");
        }
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/cancel")
    public ResponseEntity<Map<String, Object>> cancelOrder(@RequestBody Map<String, Object> request, @RequestHeader("token") String token) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Extract user ID from token
            String userIdStr = token.replace("token_", "");
            Long userId = Long.parseLong(userIdStr);
            
            Long orderId = Long.parseLong(request.get("orderId").toString());
            
            Order order = orderRepo.findById(orderId).orElse(null);
            
            if (order == null) {
                response.put("success", false);
                response.put("message", "Order not found");
                return ResponseEntity.ok(response);
            }
            
            // Check if the order belongs to the user
            if (!order.getUserId().equals(userId)) {
                response.put("success", false);
                response.put("message", "You can only cancel your own orders");
                return ResponseEntity.ok(response);
            }
            
            // Check if the order can be cancelled (only pending orders)
            if (!"Pending".equalsIgnoreCase(order.getStatus())) {
                response.put("success", false);
                response.put("message", "Only pending orders can be cancelled");
                return ResponseEntity.ok(response);
            }
            
            // Cancel the order
            order.setStatus("Cancelled");
            orderRepo.save(order);
            
            response.put("success", true);
            response.put("message", "Order cancelled successfully");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while cancelling order");
        }
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Map<String, Object>> deleteOrder(@RequestBody Map<String, Object> request, @RequestHeader("token") String token) {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Extract user ID from token
            String userIdStr = token.replace("token_", "");
            Long userId = Long.parseLong(userIdStr);
            
            Long orderId = Long.parseLong(request.get("orderId").toString());
            
            Order order = orderRepo.findById(orderId).orElse(null);
            
            if (order == null) {
                response.put("success", false);
                response.put("message", "Order not found");
                return ResponseEntity.ok(response);
            }
            
            // Check if the order belongs to the user
            if (!order.getUserId().equals(userId)) {
                response.put("success", false);
                response.put("message", "You can only delete your own orders");
                return ResponseEntity.ok(response);
            }
            
            // Check if the order can be deleted (only pending or cancelled orders)
            String status = order.getStatus();
            if (!"Pending".equalsIgnoreCase(status) && !"Cancelled".equalsIgnoreCase(status)) {
                response.put("success", false);
                response.put("message", "Only pending or cancelled orders can be permanently deleted");
                return ResponseEntity.ok(response);
            }
            
            // Permanently delete the order
            orderRepo.delete(order);
            
            response.put("success", true);
            response.put("message", "Order permanently deleted");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred while deleting order");
        }
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/clear-items")
    public ResponseEntity<Map<String, Object>> clearAllOrderItems() {
        Map<String, Object> response = new HashMap<>();
        
        try {
            // Get count before deletion for reporting
            long orderCount = orderRepo.count();
            
            // Clear all orders (this will also clear order_items due to cascade)
            orderRepo.deleteAll();
            
            response.put("success", true);
            response.put("message", "All order_items cleared successfully");
            response.put("ordersDeleted", orderCount);
            response.put("orderItemsDeleted", "All associated order_items");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error clearing order_items: " + e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }
} 