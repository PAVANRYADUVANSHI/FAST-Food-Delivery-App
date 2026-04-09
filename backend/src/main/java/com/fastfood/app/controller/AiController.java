package com.fastfood.app.controller;

import com.fastfood.app.model.Food;
import com.fastfood.app.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(@RequestBody Map<String, String> body) {
        String reply = aiService.chat(body.getOrDefault("message", "hello"));
        return ResponseEntity.ok(Map.of("reply", reply));
    }

    @GetMapping("/recommend")
    public ResponseEntity<List<Food>> recommend(@RequestParam(defaultValue = "bestseller") String preference) {
        return ResponseEntity.ok(aiService.getAiRecommendations(preference));
    }
}
