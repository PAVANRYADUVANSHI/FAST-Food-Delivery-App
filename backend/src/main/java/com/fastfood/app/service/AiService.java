package com.fastfood.app.service;

import com.fastfood.app.model.Food;
import com.fastfood.app.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiService {

    private final FoodRepository foodRepo;

    private static final Map<String, String> RESPONSES = new LinkedHashMap<>() {{
        put("biryani",    "🍚 Great choice! Our Biryani section has 30+ varieties — Hyderabadi, Lucknowi, Chicken, Mutton, Prawn and more. All cooked with authentic dum style!");
        put("pizza",      "🍕 We have 30 pizzas! From classic Margherita to Cheese Burst, Paneer Tikka, BBQ Chicken and more. All freshly baked!");
        put("burger",     "🍔 30+ burgers available! Try our Zinger Burger, Double Patty, Paneer Burger or the classic Aloo Tikki Burger!");
        put("spicy",      "🌶️ Love spicy food? Try Chettinad Biryani, Chilli Chicken, Peri Peri Burger or Spicy Jalapeno Burger — all packed with heat!");
        put("veg",        "🥗 We have 100+ pure vegetarian options! Paneer dishes, Veg Biryani, South Indian, Salads, Pure Veg section and more!");
        put("sweet",      "🍰 Craving something sweet? Check our Desserts — Gulab Jamun, Cheesecake, Chocolate Lava Cake, Ice Cream Sundae and 25+ more!");
        put("chinese",    "🍜 Indo-Chinese lovers! We have Hakka Noodles, Manchurian, Chilli Chicken, Momos, Fried Rice and 25+ Chinese dishes!");
        put("south",      "🥘 Authentic South Indian food! Masala Dosa, Idli Sambar, Medu Vada, Kerala Parotta, Chettinad Chicken and more!");
        put("north",      "🍛 North Indian feast! Butter Chicken, Dal Makhani, Paneer Butter Masala, Chole Bhature, Tandoori Chicken and 30+ dishes!");
        put("breakfast",  "🌅 For breakfast try our South Indian section — Idli, Dosa, Pongal, Uttapam — or Aloo Paratha from North Indian!");
        put("healthy",    "🥗 Healthy options: Fresh Salads (20 varieties), Quinoa Salad, Fruit Salad, Steamed Momos, Grilled Chicken, Coconut Water!");
        put("fast",       "⚡ Fastest items (under 15 min): Burgers, Rolls, Sandwiches, Beverages and Snacks like Samosa, Vada Pav!");
        put("cheap",      "💰 Budget-friendly picks under ₹100: Samosa ₹30, Vada Pav ₹50, Idli Sambar ₹80, Veg Rolls ₹85, Aloo Paratha ₹80!");
        put("delivery",   "🛵 We deliver in 30-45 minutes! Free delivery on orders above ₹299. Track your order live in My Orders section!");
        put("coupon",     "🎟️ Active coupons: WELCOME50 (50% off up to ₹100), FAST20 (20% off), NEWUSER (₹60 off), WEEKEND (25% off weekends)!");
        put("payment",    "💳 We accept Credit/Debit Card via Stripe, UPI payment, and Cash on Delivery. All payments are 100% secure!");
        put("order",      "📦 To order: Browse menu → Add to cart → Checkout → Choose payment. You can track your order in real-time in My Orders!");
        put("recommend",  "⭐ Today's top picks: Hyderabadi Biryani, Butter Chicken, Cheese Burst Pizza, Zinger Burger and Chocolate Lava Cake!");
        put("combo",      "🎁 Best combos: Biryani + Raita + Lassi, Pizza + Garlic Bread + Cold Coffee, Burger + Fries + Shake!");
        put("noodles",    "🍝 Noodle lovers! Try Hakka Noodles, Ramen, Pad Thai, Udon, Singapore Noodles — 15 varieties available!");
        put("cake",       "🎂 Birthday? We have 20 cake varieties — Chocolate, Red Velvet, Black Forest, Truffle, Fondant and more!");
        put("drink",      "🥤 Refreshing drinks: Mango Shake, Cold Coffee, Fresh Lime Soda, Coconut Water, Lassi, Fruit Juices and more!");
        put("snack",      "🍟 Quick snacks: Samosa, Pav Bhaji, Pani Puri, French Fries, Chicken Wings, Nachos, Garlic Bread!");
        put("hello",      "👋 Hello! Welcome to FAST Food Delivery! I can help you find food, suggest combos, apply coupons or track orders. What are you craving today?");
        put("hi",         "👋 Hi there! I'm your FAST Food AI assistant. Ask me about our menu, deals, delivery or anything food-related!");
        put("thanks",     "😊 You're welcome! Enjoy your meal! Don't forget to use coupon WELCOME50 for 50% off your first order!");
        put("help",       "🤝 I can help you with: Finding food by category, Suggesting dishes, Coupon codes, Delivery info, Payment options. Just ask!");
    }};

    public String chat(String userMessage) {
        String msg = userMessage.toLowerCase();

        // Check keyword matches
        for (Map.Entry<String, String> entry : RESPONSES.entrySet()) {
            if (msg.contains(entry.getKey())) {
                return entry.getValue();
            }
        }

        // Category-based search
        List<String> categories = foodRepo.findAllCategories();
        for (String cat : categories) {
            if (msg.contains(cat.toLowerCase())) {
                long count = foodRepo.findByCategoryAndAvailableTrue(cat).size();
                return "🍽️ We have " + count + " items in " + cat + " category! "
                     + "Browse the Menu page and filter by '" + cat + "' to see all options.";
            }
        }

        // Food name search
        List<Food> results = foodRepo.searchFoods(userMessage);
        if (!results.isEmpty()) {
            Food f = results.get(0);
            return "🍽️ Found it! **" + f.getName() + "** — ₹" + f.getPrice()
                 + " | " + f.getCategory() + " | ⭐" + String.format("%.1f", f.getRating())
                 + "\n" + f.getDescription()
                 + "\n\nAdd it to your cart from the Menu page!";
        }

        // Default smart response
        return "🤖 I'm your FAST Food AI! We have 375+ dishes across 16 categories.\n\n"
             + "Try asking me about:\n"
             + "• 🍚 Biryani, 🍕 Pizza, 🍔 Burger\n"
             + "• 🥗 Healthy food, 🌶️ Spicy dishes\n"
             + "• 💰 Budget options, 🎟️ Coupons\n"
             + "• 🛵 Delivery info, 💳 Payments\n\n"
             + "What are you craving today?";
    }

    public List<Food> getAiRecommendations(String preference) {
        List<Food> results = foodRepo.searchFoods(preference);
        if (results.isEmpty()) {
            results = foodRepo.findByBestsellerTrue();
        }
        return results.stream().limit(6).collect(Collectors.toList());
    }
}
