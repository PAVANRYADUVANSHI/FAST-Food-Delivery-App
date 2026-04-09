package com.fastfood.app.controller;

import com.fastfood.app.model.Review;
import com.fastfood.app.repository.ReviewRepository;
import com.fastfood.app.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewRepository reviewRepo;

    @GetMapping("/{foodId}")
    public ResponseEntity<List<Review>> getReviews(@PathVariable Long foodId) {
        return ResponseEntity.ok(reviewRepo.findByFoodId(foodId));
    }

    @PostMapping
    public ResponseEntity<Review> addReview(@RequestBody Map<String, Object> body,
                                             @AuthenticationPrincipal User user) {
        Review review = Review.builder()
                .user(user)
                .foodId(Long.valueOf(body.get("foodId").toString()))
                .rating(Integer.valueOf(body.get("rating").toString()))
                .comment(body.get("comment").toString())
                .build();
        return ResponseEntity.ok(reviewRepo.save(review));
    }
}
