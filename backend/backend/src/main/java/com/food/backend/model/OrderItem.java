package com.food.backend.model;

import jakarta.persistence.*;

@Embeddable
public class OrderItem {
    private Long foodId;
    private String name;
    private Integer quantity;
    private Double price;

    // Constructors
    public OrderItem() {}

    public OrderItem(Long foodId, String name, Integer quantity, Double price) {
        this.foodId = foodId;
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    }

    // Getters and Setters
    public Long getFoodId() {
        return foodId;
    }

    public void setFoodId(Long foodId) {
        this.foodId = foodId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }
} 