package com.fastfood.app.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "coupons")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Coupon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String code;

    private String description;
    private Double discountPercent;
    private Double maxDiscount;
    private Double minOrderAmount;
    private boolean active = true;
    private Integer usageLimit = 100;
    private Integer usedCount = 0;
}
