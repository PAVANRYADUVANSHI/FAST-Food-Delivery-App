package com.fastfood.app.service;

import com.fastfood.app.dto.OrderDto.*;
import com.fastfood.app.model.*;
import com.fastfood.app.repository.*;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepo;
    private final FoodRepository foodRepo;
    private final UserRepository userRepo;
    private final CouponRepository couponRepo;

    @Value("${stripe.secret.key}")
    private String stripeKey;

    public Object placeOrder(PlaceOrderRequest req, String userEmail) throws Exception {
        User user = userRepo.findByEmail(userEmail).orElseThrow();

        List<OrderItem> items = req.getItems().stream().map(ci -> {
            Food food = foodRepo.findById(ci.getFoodId()).orElseThrow();
            return OrderItem.builder()
                    .foodId(food.getId())
                    .foodName(food.getName())
                    .foodImage(food.getImageUrl())
                    .price(food.getPrice())
                    .quantity(ci.getQuantity())
                    .build();
        }).collect(Collectors.toList());

        double subtotal = items.stream().mapToDouble(i -> i.getPrice() * i.getQuantity()).sum();
        double discount = 0;

        if (req.getCouponCode() != null && !req.getCouponCode().isBlank()) {
            var coupon = couponRepo.findByCodeAndActiveTrue(req.getCouponCode());
            if (coupon.isPresent()) {
                Coupon c = coupon.get();
                if (subtotal >= c.getMinOrderAmount()) {
                    discount = Math.min(subtotal * c.getDiscountPercent() / 100, c.getMaxDiscount());
                    c.setUsedCount(c.getUsedCount() + 1);
                    couponRepo.save(c);
                }
            }
        }

        double total = subtotal - discount + 40.0;

        Order order = Order.builder()
                .user(user)
                .totalAmount(total)
                .discount(discount)
                .deliveryFee(40.0)
                .deliveryName(req.getDeliveryName())
                .deliveryPhone(req.getDeliveryPhone())
                .deliveryAddress(req.getDeliveryAddress())
                .deliveryCity(req.getDeliveryCity())
                .deliveryPincode(req.getDeliveryPincode())
                .paymentMethod(req.getPaymentMethod())
                .couponCode(req.getCouponCode())
                .status(Order.OrderStatus.PENDING)
                .build();
        order = orderRepo.save(order);

        for (OrderItem item : items) { item.setOrder(order); }
        order.setItems(items);
        orderRepo.save(order);

        // Try Stripe — fallback to COD if key is invalid/test
        if ("STRIPE".equalsIgnoreCase(req.getPaymentMethod())) {
            try {
                return createStripeSession(order, items);
            } catch (Exception e) {
                log.warn("Stripe not configured ({}). Falling back to COD.", e.getMessage());
                order.setPaymentMethod("COD");
                order.setPaymentStatus("PENDING");
                order.setStatus(Order.OrderStatus.FOOD_PROCESSING);
                orderRepo.save(order);
                return order;
            }
        }

        // COD or UPI
        order.setPaymentStatus("PENDING");
        order.setStatus(Order.OrderStatus.FOOD_PROCESSING);
        orderRepo.save(order);
        return order;
    }

    private StripeResponse createStripeSession(Order order, List<OrderItem> items) throws Exception {
        Stripe.apiKey = stripeKey;

        List<SessionCreateParams.LineItem> lineItems = items.stream().map(item ->
            SessionCreateParams.LineItem.builder()
                .setQuantity((long) item.getQuantity())
                .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                    .setCurrency("inr")
                    .setUnitAmount((long)(item.getPrice() * 100))
                    .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                        .setName(item.getFoodName()).build())
                    .build())
                .build()
        ).collect(Collectors.toList());

        SessionCreateParams params = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:5173/order-success?session_id={CHECKOUT_SESSION_ID}")
                .setCancelUrl("http://localhost:5173/cart")
                .addAllLineItem(lineItems)
                .putMetadata("orderId", order.getId().toString())
                .build();

        Session session = Session.create(params);
        order.setStripeSessionId(session.getId());
        orderRepo.save(order);

        StripeResponse res = new StripeResponse();
        res.setSessionUrl(session.getUrl());
        res.setSessionId(session.getId());
        return res;
    }

    public Order confirmStripePayment(String sessionId) {
        Order order = orderRepo.findByStripeSessionId(sessionId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setPaymentStatus("PAID");
        order.setStatus(Order.OrderStatus.FOOD_PROCESSING);
        return orderRepo.save(order);
    }

    public List<Order> getUserOrders(String email) {
        User user = userRepo.findByEmail(email).orElseThrow();
        return orderRepo.findByUserOrderByCreatedAtDesc(user);
    }

    public List<Order> getAllOrders() {
        return orderRepo.findAll();
    }

    public Order updateStatus(Long orderId, String status) {
        Order order = orderRepo.findById(orderId).orElseThrow();
        order.setStatus(Order.OrderStatus.valueOf(status));
        return orderRepo.save(order);
    }

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalOrders", orderRepo.count());
        stats.put("deliveredOrders", orderRepo.countDelivered());
        stats.put("totalRevenue", orderRepo.totalRevenue() != null ? orderRepo.totalRevenue() : 0);
        stats.put("totalFoods", foodRepo.count());
        return stats;
    }
}
