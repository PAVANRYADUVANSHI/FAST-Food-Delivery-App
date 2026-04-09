package com.fastfood.app.controller;

import com.fastfood.app.dto.OrderDto.*;
import com.fastfood.app.model.Order;
import com.fastfood.app.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.fastfood.app.model.User;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestBody PlaceOrderRequest req,
                                         @AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).body(Map.of("message", "Please login to place order"));
        }
        try {
            Object result = orderService.placeOrder(req, user.getEmail());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/confirm-payment")
    public ResponseEntity<Order> confirmPayment(@RequestParam String sessionId) {
        return ResponseEntity.ok(orderService.confirmStripePayment(sessionId));
    }

    @GetMapping("/my-orders")
    public ResponseEntity<?> myOrders(@AuthenticationPrincipal User user) {
        if (user == null) return ResponseEntity.status(401).body("Not logged in");
        return ResponseEntity.ok(orderService.getUserOrders(user.getEmail()));
    }
}
