package com.fastfood.app.controller;

import com.fastfood.app.model.Food;
import com.fastfood.app.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/foods")
@RequiredArgsConstructor
public class FoodController {

    private final FoodService foodService;

    @GetMapping
    public ResponseEntity<List<Food>> getAll() {
        return ResponseEntity.ok(foodService.getAllFoods());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Food>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(foodService.getFoodsByCategory(category));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Food>> search(@RequestParam String q) {
        return ResponseEntity.ok(foodService.searchFoods(q));
    }

    @GetMapping("/bestsellers")
    public ResponseEntity<List<Food>> bestsellers() {
        return ResponseEntity.ok(foodService.getBestsellers());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> categories() {
        return ResponseEntity.ok(foodService.getCategories());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Food> getById(@PathVariable Long id) {
        return ResponseEntity.ok(foodService.getFoodById(id));
    }
}
