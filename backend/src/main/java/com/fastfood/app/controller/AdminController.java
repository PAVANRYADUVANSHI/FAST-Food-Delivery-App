package com.fastfood.app.controller;

import com.fastfood.app.model.Food;
import com.fastfood.app.model.Order;
import com.fastfood.app.service.FoodService;
import com.fastfood.app.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final FoodService foodService;
    private final OrderService orderService;

    // ---- Food Management ----
    @PostMapping("/foods")
    public ResponseEntity<Food> addFood(@RequestPart("food") Food food,
                                         @RequestPart(value = "image", required = false) MultipartFile image) throws Exception {
        return ResponseEntity.ok(foodService.addFood(food, image));
    }

    @PutMapping("/foods/{id}")
    public ResponseEntity<Food> updateFood(@PathVariable Long id,
                                            @RequestPart("food") Food food,
                                            @RequestPart(value = "image", required = false) MultipartFile image) throws Exception {
        return ResponseEntity.ok(foodService.updateFood(id, food, image));
    }

    @DeleteMapping("/foods/{id}")
    public ResponseEntity<String> deleteFood(@PathVariable Long id) {
        foodService.deleteFood(id);
        return ResponseEntity.ok("Food deleted");
    }

    // ---- Order Management ----
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(orderService.updateStatus(id, body.get("status")));
    }

    // ---- Dashboard ----
    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> dashboard() {
        return ResponseEntity.ok(orderService.getDashboardStats());
    }
}
