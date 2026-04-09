package com.fastfood.app.repository;

import com.fastfood.app.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByFoodId(Long foodId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.foodId = :foodId")
    Double avgRatingByFoodId(Long foodId);
}
