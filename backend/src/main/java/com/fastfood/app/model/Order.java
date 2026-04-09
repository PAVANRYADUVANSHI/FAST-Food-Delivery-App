package com.fastfood.app.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<OrderItem> items;

    private Double totalAmount;
    private Double deliveryFee = 40.0;
    private Double discount = 0.0;

    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING;

    // Delivery address
    private String deliveryName;
    private String deliveryPhone;
    private String deliveryAddress;
    private String deliveryCity;
    private String deliveryPincode;

    // Payment
    private String paymentMethod; // STRIPE, COD, UPI
    private String paymentStatus = "PENDING";
    private String stripeSessionId;
    private String stripePaymentIntentId;

    // Tracking
    private String deliveryBoyName;
    private String deliveryBoyPhone;
    private Double deliveryLat;
    private Double deliveryLng;

    private String couponCode;
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime deliveredAt;

    public enum OrderStatus {
        PENDING, FOOD_PROCESSING, OUT_FOR_DELIVERY, DELIVERED, CANCELLED
    }
}
