package com.fastfood.app.service;

import com.fastfood.app.model.Food;
import com.fastfood.app.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FoodService {

    private final FoodRepository foodRepo;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public List<Food> getAllFoods() { return foodRepo.findByAvailableTrue(); }

    public List<Food> getFoodsByCategory(String category) {
        return foodRepo.findByCategoryAndAvailableTrue(category);
    }

    public List<Food> searchFoods(String query) { return foodRepo.searchFoods(query); }

    public List<Food> getBestsellers() { return foodRepo.findByBestsellerTrue(); }

    public List<String> getCategories() { return foodRepo.findAllCategories(); }

    public Food getFoodById(Long id) {
        return foodRepo.findById(id).orElseThrow(() -> new RuntimeException("Food not found"));
    }

    public Food addFood(Food food, MultipartFile image) throws IOException {
        if (image != null && !image.isEmpty()) {
            food.setImageUrl(saveImage(image));
        }
        return foodRepo.save(food);
    }

    public Food updateFood(Long id, Food updated, MultipartFile image) throws IOException {
        Food food = getFoodById(id);
        food.setName(updated.getName());
        food.setDescription(updated.getDescription());
        food.setPrice(updated.getPrice());
        food.setCategory(updated.getCategory());
        food.setAvailable(updated.isAvailable());
        food.setBestseller(updated.isBestseller());
        food.setVeg(updated.isVeg());
        food.setPrepTime(updated.getPrepTime());
        food.setRestaurant(updated.getRestaurant());
        food.setTags(updated.getTags());
        if (image != null && !image.isEmpty()) {
            food.setImageUrl(saveImage(image));
        }
        return foodRepo.save(food);
    }

    public void deleteFood(Long id) { foodRepo.deleteById(id); }

    private String saveImage(MultipartFile file) throws IOException {
        Path dir = Paths.get(uploadDir);
        if (!Files.exists(dir)) Files.createDirectories(dir);
        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Files.copy(file.getInputStream(), dir.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        return "/uploads/" + filename;
    }
}
