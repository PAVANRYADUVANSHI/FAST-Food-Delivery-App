package com.fastfood.app.repository;

import com.fastfood.app.model.Food;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface FoodRepository extends JpaRepository<Food, Long> {
    List<Food> findByCategory(String category);
    List<Food> findByAvailableTrue();
    List<Food> findByBestsellerTrue();
    List<Food> findByCategoryAndAvailableTrue(String category);

    @Query("SELECT f FROM Food f WHERE LOWER(f.name) LIKE LOWER(CONCAT('%',:query,'%')) OR LOWER(f.category) LIKE LOWER(CONCAT('%',:query,'%')) OR LOWER(f.tags) LIKE LOWER(CONCAT('%',:query,'%'))")
    List<Food> searchFoods(String query);

    @Query("SELECT DISTINCT f.category FROM Food f")
    List<String> findAllCategories();
}
