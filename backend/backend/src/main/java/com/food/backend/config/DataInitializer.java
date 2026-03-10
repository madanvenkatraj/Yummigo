package com.food.backend.config;

import com.food.backend.model.Category;
import com.food.backend.model.Food;
import com.food.backend.repository.CategoryRepository;
import com.food.backend.repository.FoodRepository;
import com.food.backend.repository.UserRepository;
import com.food.backend.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepo;

    @Autowired
    private FoodRepository foodRepo;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Ensure default admin user exists
        try {
            String adminEmail = "admin@fooddelivery.com";
            User existingAdmin = userRepository.findByEmail(adminEmail);
            if (existingAdmin == null) {
                User adminUser = new User();
                adminUser.setName("Admin User");
                adminUser.setEmail(adminEmail);
                adminUser.setPassword("admin123"); // Plain for demo; replace with hash in production
                adminUser.setRole("admin");
                userRepository.save(adminUser);
            }
        } catch (Exception ignored) {
            // Ignore initializer errors for admin creation so app can still start
        }
        // Initialize categories
        if (categoryRepo.count() == 0) {
            Category pizza = new Category("Pizza", "Delicious Italian pizzas");
            Category burger = new Category("Burger", "Juicy burgers");
            Category pasta = new Category("Pasta", "Italian pasta dishes");
            Category salad = new Category("Salad", "Fresh and healthy salads");
            Category dessert = new Category("Dessert", "Sweet treats");
            Category beverage = new Category("Beverage", "Refreshing drinks");

            categoryRepo.save(pizza);
            categoryRepo.save(burger);
            categoryRepo.save(pasta);
            categoryRepo.save(salad);
            categoryRepo.save(dessert);
            categoryRepo.save(beverage);
        }

        // Initialize food items
        if (foodRepo.count() == 0) {
            // Pizzas
            foodRepo.save(new Food("Margherita Pizza", "Classic tomato and mozzarella", 12.99, "/pizza1.jpg", "Pizza"));
            foodRepo.save(new Food("Pepperoni Pizza", "Spicy pepperoni with cheese", 14.99, "/pizza2.jpg", "Pizza"));
            foodRepo.save(new Food("BBQ Chicken Pizza", "BBQ sauce with grilled chicken", 16.99, "/pizza3.jpg", "Pizza"));

            // Burgers
            foodRepo.save(new Food("Classic Burger", "Beef patty with lettuce and tomato", 9.99, "/burger1.jpg", "Burger"));
            foodRepo.save(new Food("Cheese Burger", "Beef patty with melted cheese", 11.99, "/burger2.jpg", "Burger"));
            foodRepo.save(new Food("Chicken Burger", "Grilled chicken with fresh vegetables", 10.99, "/burger3.jpg", "Burger"));

            // Pasta
            foodRepo.save(new Food("Spaghetti Carbonara", "Creamy pasta with bacon", 13.99, "/pasta1.jpg", "Pasta"));
            foodRepo.save(new Food("Fettuccine Alfredo", "Creamy Alfredo sauce", 12.99, "/pasta2.jpg", "Pasta"));
            foodRepo.save(new Food("Penne Arrabbiata", "Spicy tomato sauce", 11.99, "/pasta3.jpg", "Pasta"));

            // Salads
            foodRepo.save(new Food("Caesar Salad", "Fresh romaine with Caesar dressing", 8.99, "/salad1.jpg", "Salad"));
            foodRepo.save(new Food("Greek Salad", "Mediterranean vegetables with feta", 9.99, "/salad2.jpg", "Salad"));
            foodRepo.save(new Food("Garden Salad", "Mixed greens with vinaigrette", 7.99, "/salad3.jpg", "Salad"));

            // Desserts
            foodRepo.save(new Food("Chocolate Cake", "Rich chocolate layer cake", 6.99, "/dessert1.jpg", "Dessert"));
            foodRepo.save(new Food("Tiramisu", "Italian coffee-flavored dessert", 7.99, "/dessert2.jpg", "Dessert"));
            foodRepo.save(new Food("Cheesecake", "Creamy New York style", 6.99, "/dessert3.jpg", "Dessert"));

            // Beverages
            foodRepo.save(new Food("Coca Cola", "Refreshing cola drink", 2.99, "/beverage1.jpg", "Beverage"));
            foodRepo.save(new Food("Orange Juice", "Fresh squeezed orange juice", 3.99, "/beverage2.jpg", "Beverage"));
            foodRepo.save(new Food("Coffee", "Hot brewed coffee", 2.99, "/beverage3.jpg", "Beverage"));
        }
    }
} 