package com.fastfood.app.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "foods")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String description;

    private Double price;
    private String category;
    private String imageUrl;
    private Double rating = 4.0;
    private Integer ratingCount = 100;
    private boolean available = true;
    private boolean bestseller = false;
    private boolean isVeg = true;
    private Integer prepTime = 20; // minutes
    private String restaurant;
    private String tags; // comma-separated: spicy,popular,new
}
