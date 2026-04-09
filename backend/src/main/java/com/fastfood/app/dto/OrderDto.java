package com.fastfood.app.dto;

import lombok.Data;
import java.util.List;

public class OrderDto {

    @Data
    public static class CartItem {
        private Long foodId;
        private Integer quantity;
    }

    @Data
    public static class PlaceOrderRequest {
        private List<CartItem> items;
        private String deliveryName;
        private String deliveryPhone;
        private String deliveryAddress;
        private String deliveryCity;
        private String deliveryPincode;
        private String paymentMethod; // STRIPE, COD, UPI
        private String couponCode;
    }

    @Data
    public static class StripeResponse {
        private String sessionUrl;
        private String sessionId;
    }

    @Data
    public static class UpdateStatusRequest {
        private String status;
    }
}
