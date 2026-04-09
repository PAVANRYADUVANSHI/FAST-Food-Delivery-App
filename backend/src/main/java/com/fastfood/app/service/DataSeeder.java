package com.fastfood.app.service;

import com.fastfood.app.model.Coupon;
import com.fastfood.app.model.Food;
import com.fastfood.app.model.User;
import com.fastfood.app.repository.CouponRepository;
import com.fastfood.app.repository.FoodRepository;
import com.fastfood.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final FoodRepository foodRepo;
    private final UserRepository userRepo;
    private final CouponRepository couponRepo;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) {
        if (foodRepo.count() == 0) seedFoods();
        if (userRepo.count() == 0) seedAdmin();
        if (couponRepo.count() == 0) seedCoupons();
    }

    private void seedAdmin() {
        User admin = User.builder()
                .name("Admin")
                .email("admin@fastfood.com")
                .password(encoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .verified(true)
                .build();
        userRepo.save(admin);
    }

    private void seedCoupons() {
        couponRepo.saveAll(List.of(
            Coupon.builder().code("WELCOME50").description("50% off up to ₹100").discountPercent(50.0).maxDiscount(100.0).minOrderAmount(200.0).build(),
            Coupon.builder().code("FAST20").description("20% off up to ₹80").discountPercent(20.0).maxDiscount(80.0).minOrderAmount(150.0).build(),
            Coupon.builder().code("NEWUSER").description("Flat ₹60 off").discountPercent(30.0).maxDiscount(60.0).minOrderAmount(100.0).build(),
            Coupon.builder().code("WEEKEND").description("Weekend special 25% off").discountPercent(25.0).maxDiscount(120.0).minOrderAmount(250.0).build()
        ));
    }

    private void seedFoods() {
        List<Food> foods = new ArrayList<>();

        // ===== BIRYANI (30 items) =====
        String[] biryaniNames = {"Chicken Biryani","Mutton Biryani","Veg Biryani","Egg Biryani","Prawn Biryani",
            "Hyderabadi Biryani","Lucknowi Biryani","Kolkata Biryani","Dum Biryani","Kacchi Biryani",
            "Paneer Biryani","Mushroom Biryani","Soya Biryani","Jackfruit Biryani","Malabar Biryani",
            "Chettinad Biryani","Ambur Biryani","Thalassery Biryani","Sindhi Biryani","Memoni Biryani",
            "Bohri Biryani","Dindigul Biryani","Kalyani Biryani","Nawabi Biryani","Zafrani Biryani",
            "Keema Biryani","Fish Biryani","Lamb Biryani","Quail Biryani","Peas Biryani"};
        double[] biryaniPrices = {180,250,140,160,220,200,190,185,195,240,160,150,145,155,210,205,195,215,200,220,230,185,175,260,270,190,230,245,280,135};
        for (int i = 0; i < biryaniNames.length; i++) {
            foods.add(buildFood(biryaniNames[i], "Biryani", biryaniPrices[i],
                "Aromatic basmati rice cooked with spices and " + biryaniNames[i].split(" ")[0].toLowerCase(),
                i < 5, i % 3 == 0, "spicy,rice,popular", "Biryani House"));
        }

        // ===== PIZZA (30 items) =====
        String[] pizzaNames = {"Margherita Pizza","Pepperoni Pizza","BBQ Chicken Pizza","Veggie Supreme Pizza",
            "Paneer Tikka Pizza","Mushroom Pizza","Four Cheese Pizza","Hawaiian Pizza","Spicy Chicken Pizza",
            "Farmhouse Pizza","Mexican Green Wave Pizza","Double Cheese Margherita","Chicken Tikka Pizza",
            "Peri Peri Chicken Pizza","Veg Extravaganza Pizza","Non-Veg Supreme Pizza","Cheese Burst Pizza",
            "Tandoori Paneer Pizza","Keema Pizza","Prawn Pizza","Truffle Mushroom Pizza","Pesto Chicken Pizza",
            "Buffalo Chicken Pizza","Spinach Corn Pizza","Jalapeno Chicken Pizza","Loaded Veggie Pizza",
            "Chicken Sausage Pizza","Smoked Chicken Pizza","Roasted Pepper Pizza","Garlic Bread Pizza"};
        double[] pizzaPrices = {199,299,349,249,279,229,319,269,299,259,239,219,329,309,289,369,379,289,319,399,429,359,339,249,319,269,299,329,279,189};
        for (int i = 0; i < pizzaNames.length; i++) {
            foods.add(buildFood(pizzaNames[i], "Pizza", pizzaPrices[i],
                "Freshly baked pizza with premium toppings and mozzarella cheese",
                i < 4, i % 4 == 0, "cheesy,baked,italian", "Pizza Palace"));
        }

        // ===== BURGER (30 items) =====
        String[] burgerNames = {"Classic Veg Burger","Chicken Burger","Zinger Burger","Aloo Tikki Burger",
            "Paneer Burger","Double Patty Burger","Crispy Chicken Burger","BBQ Bacon Burger","Mushroom Swiss Burger",
            "Spicy Jalapeno Burger","Cheese Burst Burger","Grilled Chicken Burger","Veggie Delight Burger",
            "Smoky BBQ Burger","Tandoori Chicken Burger","Egg Burger","Fish Fillet Burger","Lamb Burger",
            "Truffle Burger","Loaded Nachos Burger","Peri Peri Burger","Sriracha Chicken Burger",
            "Avocado Burger","Teriyaki Chicken Burger","Pulled Chicken Burger","Sloppy Joe Burger",
            "Breakfast Burger","Quinoa Veggie Burger","Black Bean Burger","Smash Burger"};
        double[] burgerPrices = {99,149,169,89,129,199,159,219,189,149,179,169,119,199,179,129,159,229,249,189,149,169,199,179,159,149,139,129,119,189};
        for (int i = 0; i < burgerNames.length; i++) {
            foods.add(buildFood(burgerNames[i], "Burger", burgerPrices[i],
                "Juicy burger with fresh veggies, sauces and toasted bun",
                i < 3, i % 5 == 0, "fast-food,grilled,popular", "Burger Barn"));
        }

        // ===== ROLLS & WRAPS (25 items) =====
        String[] rollNames = {"Chicken Kathi Roll","Paneer Kathi Roll","Egg Roll","Veg Frankie","Chicken Frankie",
            "Seekh Kebab Roll","Shawarma Roll","Chicken Tikka Roll","Mutton Roll","Prawn Roll",
            "Cheese Chicken Roll","Peri Peri Roll","Tandoori Paneer Roll","Soya Chaap Roll","Aloo Roll",
            "Grilled Chicken Wrap","Caesar Wrap","Falafel Wrap","Hummus Veggie Wrap","Spicy Tuna Wrap",
            "Burrito Wrap","Quesadilla Wrap","Chicken Caesar Wrap","Smoked Salmon Wrap","Tofu Wrap"};
        double[] rollPrices = {120,110,90,100,130,140,150,135,160,170,145,125,115,105,85,140,130,120,110,160,150,140,145,175,115};
        for (int i = 0; i < rollNames.length; i++) {
            foods.add(buildFood(rollNames[i], "Rolls", rollPrices[i],
                "Freshly made roll with spiced filling and chutneys",
                i < 3, i % 4 == 0, "street-food,spicy,quick", "Roll Station"));
        }

        // ===== NORTH INDIAN (30 items) =====
        String[] northIndianNames = {"Butter Chicken","Dal Makhani","Paneer Butter Masala","Shahi Paneer",
            "Chicken Tikka Masala","Palak Paneer","Kadai Chicken","Rogan Josh","Chole Bhature","Rajma Chawal",
            "Aloo Paratha","Stuffed Paratha","Naan with Curry","Tandoori Chicken","Seekh Kebab",
            "Malai Kofta","Matar Paneer","Chicken Korma","Mutton Curry","Pindi Chole",
            "Sarson Ka Saag","Makki Ki Roti","Dal Tadka","Jeera Rice","Pulao",
            "Chicken Lollipop","Amritsari Fish","Lassi","Mango Lassi","Kulfi"};
        double[] northPrices = {220,180,200,210,230,190,215,260,150,160,80,90,120,250,200,195,185,240,270,170,160,70,150,100,130,180,220,60,70,80};
        for (int i = 0; i < northIndianNames.length; i++) {
            foods.add(buildFood(northIndianNames[i], "North Indian", northPrices[i],
                "Authentic North Indian recipe with rich spices and flavors",
                i < 5, i % 3 == 0, "indian,spicy,curry", "Punjabi Dhaba"));
        }

        // ===== SOUTH INDIAN (25 items) =====
        String[] southIndianNames = {"Masala Dosa","Plain Dosa","Rava Dosa","Onion Dosa","Mysore Masala Dosa",
            "Idli Sambar","Medu Vada","Uttapam","Pongal","Curd Rice",
            "Chicken Chettinad","Fish Curry","Prawn Masala","Appam with Stew","Puttu Kadala",
            "Kerala Parotta","Chicken Kerala Curry","Rasam","Sambar","Coconut Chutney",
            "Pesarattu","Neer Dosa","Bisi Bele Bath","Puliyogare","Lemon Rice"};
        double[] southPrices = {120,90,110,100,130,80,70,100,90,80,220,200,230,160,150,100,210,60,70,40,90,80,110,100,90};
        for (int i = 0; i < southIndianNames.length; i++) {
            foods.add(buildFood(southIndianNames[i], "South Indian", southPrices[i],
                "Traditional South Indian dish with authentic spices",
                i < 4, i % 4 == 0, "south-indian,traditional,healthy", "Udupi Kitchen"));
        }

        // ===== CHINESE (25 items) =====
        String[] chineseNames = {"Veg Fried Rice","Chicken Fried Rice","Egg Fried Rice","Veg Noodles","Chicken Noodles",
            "Hakka Noodles","Chow Mein","Manchurian","Chilli Chicken","Chilli Paneer",
            "Spring Rolls","Dim Sum","Momos","Fried Momos","Steamed Momos",
            "Wonton Soup","Hot and Sour Soup","Manchow Soup","Kung Pao Chicken","Szechuan Chicken",
            "Honey Chilli Potato","Crispy Corn","Chicken Lollipop","Prawn Tempura","Tofu Stir Fry"};
        double[] chinesePrices = {130,160,140,130,160,150,140,150,180,160,120,130,100,110,90,100,110,120,200,190,130,120,170,210,150};
        for (int i = 0; i < chineseNames.length; i++) {
            foods.add(buildFood(chineseNames[i], "Chinese", chinesePrices[i],
                "Indo-Chinese fusion dish with bold flavors",
                i < 3, i % 5 == 0, "chinese,indo-chinese,spicy", "Dragon Wok"));
        }

        // ===== DESSERTS (25 items) =====
        String[] dessertNames = {"Gulab Jamun","Rasgulla","Kheer","Halwa","Jalebi",
            "Rabri","Phirni","Shahi Tukda","Gajar Ka Halwa","Besan Ladoo",
            "Chocolate Brownie","Cheesecake","Tiramisu","Panna Cotta","Crème Brûlée",
            "Chocolate Lava Cake","Red Velvet Cake","Black Forest Cake","Mango Mousse","Strawberry Tart",
            "Ice Cream Sundae","Banana Split","Waffle with Ice Cream","Churros","Doughnut"};
        double[] dessertPrices = {60,60,80,70,50,90,80,100,90,60,120,150,160,140,170,130,140,150,120,130,100,110,130,90,70};
        for (int i = 0; i < dessertNames.length; i++) {
            foods.add(buildFood(dessertNames[i], "Desserts", dessertPrices[i],
                "Delicious sweet treat to satisfy your cravings",
                i < 3, i % 4 == 0, "sweet,dessert,popular", "Sweet Cravings"));
        }

        // ===== SALADS (20 items) =====
        String[] saladNames = {"Greek Salad","Caesar Salad","Veg Salad","Chicken Salad","Pasta Salad",
            "Quinoa Salad","Fruit Salad","Coleslaw","Waldorf Salad","Nicoise Salad",
            "Caprese Salad","Tuna Salad","Spinach Salad","Kale Salad","Beetroot Salad",
            "Avocado Salad","Roasted Veggie Salad","Chickpea Salad","Lentil Salad","Mango Salad"};
        double[] saladPrices = {120,130,100,160,140,150,90,80,140,160,130,170,110,120,100,150,130,110,100,120};
        for (int i = 0; i < saladNames.length; i++) {
            foods.add(buildFood(saladNames[i], "Salad", saladPrices[i],
                "Fresh and healthy salad with nutritious ingredients",
                i < 2, i % 5 == 0, "healthy,fresh,light", "Green Bowl"));
        }

        // ===== SANDWICHES (20 items) =====
        String[] sandwichNames = {"Club Sandwich","Grilled Cheese Sandwich","BLT Sandwich","Chicken Sandwich",
            "Veg Sandwich","Paneer Sandwich","Egg Sandwich","Tuna Sandwich","Subway Style Sandwich",
            "Bombay Sandwich","Cheese Grilled Sandwich","Chicken Club Sandwich","Veggie Delight Sandwich",
            "Smoked Salmon Sandwich","Avocado Toast Sandwich","Caprese Sandwich","Pulled Chicken Sandwich",
            "Meatball Sandwich","Falafel Sandwich","Hummus Veggie Sandwich"};
        double[] sandwichPrices = {120,100,130,150,90,110,100,160,140,80,110,160,100,180,130,120,150,160,120,110};
        for (int i = 0; i < sandwichNames.length; i++) {
            foods.add(buildFood(sandwichNames[i], "Sandwich", sandwichPrices[i],
                "Freshly made sandwich with premium fillings",
                i < 2, i % 5 == 0, "sandwich,quick,filling", "Sandwich Corner"));
        }

        // ===== PASTA (20 items) =====
        String[] pastaNames = {"Spaghetti Bolognese","Penne Arrabbiata","Fettuccine Alfredo","Carbonara",
            "Lasagna","Pesto Pasta","Chicken Pasta","Mushroom Pasta","Tomato Pasta","Cheese Pasta",
            "Creamy Pasta","Veg Pasta","Prawn Pasta","Baked Pasta","Mac and Cheese",
            "Pasta Primavera","Aglio e Olio","Cacio e Pepe","Pasta Marinara","Stuffed Shells"};
        double[] pastaPrices = {180,160,190,200,220,170,200,170,160,160,180,150,220,200,160,170,160,180,170,190};
        for (int i = 0; i < pastaNames.length; i++) {
            foods.add(buildFood(pastaNames[i], "Pasta", pastaPrices[i],
                "Authentic Italian pasta with rich sauces",
                i < 3, i % 4 == 0, "italian,pasta,cheesy", "Pasta Bella"));
        }

        // ===== BEVERAGES (20 items) =====
        String[] beverageNames = {"Mango Shake","Strawberry Shake","Chocolate Shake","Vanilla Shake","Oreo Shake",
            "Cold Coffee","Iced Tea","Lemonade","Coconut Water","Fresh Lime Soda",
            "Masala Chai","Filter Coffee","Green Tea","Watermelon Juice","Orange Juice",
            "Pineapple Juice","Mixed Fruit Juice","Lassi","Buttermilk","Rose Milk"};
        double[] beveragePrices = {80,80,90,80,100,70,60,50,40,50,30,40,40,60,60,60,70,60,40,50};
        for (int i = 0; i < beverageNames.length; i++) {
            foods.add(buildFood(beverageNames[i], "Beverages", beveragePrices[i],
                "Refreshing drink to quench your thirst",
                i < 2, i % 5 == 0, "drinks,refreshing,cold", "Sip & Chill"));
        }

        // ===== SNACKS (20 items) =====
        String[] snackNames = {"Samosa","Kachori","Pav Bhaji","Vada Pav","Bhel Puri",
            "Pani Puri","Sev Puri","Dahi Puri","Aloo Chaat","Papdi Chaat",
            "French Fries","Onion Rings","Nachos","Popcorn Chicken","Chicken Wings",
            "Garlic Bread","Bruschetta","Stuffed Mushrooms","Potato Wedges","Corn on the Cob"};
        double[] snackPrices = {30,40,100,50,60,50,60,70,70,80,80,90,100,120,150,80,90,110,90,70};
        for (int i = 0; i < snackNames.length; i++) {
            foods.add(buildFood(snackNames[i], "Snacks", snackPrices[i],
                "Tasty snack perfect for any time of day",
                i < 3, i % 4 == 0, "snacks,street-food,quick", "Snack Attack"));
        }

        // ===== CAKE (20 items) =====
        String[] cakeNames = {"Chocolate Cake","Vanilla Cake","Red Velvet Cake","Black Forest Cake","Butterscotch Cake",
            "Strawberry Cake","Mango Cake","Pineapple Cake","Carrot Cake","Lemon Cake",
            "Cup Cake","Vegan Cake","Sliced Cake","Jar Cake","Cheesecake",
            "Truffle Cake","Fondant Cake","Mousse Cake","Opera Cake","Chiffon Cake"};
        double[] cakePrices = {150,140,160,170,150,160,150,140,130,140,60,130,80,90,180,200,250,190,210,160};
        for (int i = 0; i < cakeNames.length; i++) {
            foods.add(buildFood(cakeNames[i], "Cake", cakePrices[i],
                "Freshly baked cake with premium ingredients",
                i < 3, i % 4 == 0, "cake,sweet,baked", "Cake Studio"));
        }

        // ===== PURE VEG (20 items) =====
        String[] vegNames = {"Paneer Tikka","Hara Bhara Kebab","Veg Seekh Kebab","Stuffed Capsicum","Aloo Gobi",
            "Baingan Bharta","Bhindi Masala","Lauki Kofta","Veg Kolhapuri","Veg Jalfrezi",
            "Garlic Mushroom","Fried Cauliflower","Mix Veg Pulao","Rice Zucchini","Veg Biryani",
            "Paneer Bhurji","Tofu Stir Fry","Veg Manchurian","Corn Palak","Methi Malai Paneer"};
        double[] vegPrices = {180,150,160,140,120,130,110,150,170,160,140,130,150,140,160,150,140,150,140,170};
        for (int i = 0; i < vegNames.length; i++) {
            foods.add(buildFood(vegNames[i], "Pure Veg", vegPrices[i],
                "100% vegetarian dish with fresh vegetables and spices",
                i < 3, i % 4 == 0, "veg,healthy,pure-veg", "Green Garden"));
        }

        // ===== NOODLES (15 items) =====
        String[] noodleNames = {"Butter Noodles","Veg Noodles","Chicken Noodles","Somen Noodles","Cooked Noodles",
            "Ramen","Udon Noodles","Pad Thai","Singapore Noodles","Chow Mein Noodles",
            "Egg Noodles","Rice Noodles","Glass Noodles","Soba Noodles","Laksa Noodles"};
        double[] noodlePrices = {120,130,160,140,130,180,170,160,150,140,140,130,140,160,180};
        for (int i = 0; i < noodleNames.length; i++) {
            foods.add(buildFood(noodleNames[i], "Noodles", noodlePrices[i],
                "Delicious noodles cooked with fresh vegetables and sauces",
                i < 2, i % 5 == 0, "noodles,asian,quick", "Noodle House"));
        }

        foodRepo.saveAll(foods);
        System.out.println("✅ Seeded " + foods.size() + " food items successfully!");
    }

    private Food buildFood(String name, String category, double price, String desc,
                            boolean bestseller, boolean veg, String tags, String restaurant) {
        return Food.builder()
                .name(name)
                .category(category)
                .price(price)
                .description(desc)
                .imageUrl("/uploads/default_" + category.toLowerCase().replace(" ", "_") + ".png")
                .rating(3.5 + Math.random() * 1.5)
                .ratingCount((int)(50 + Math.random() * 500))
                .available(true)
                .bestseller(bestseller)
                .isVeg(veg)
                .prepTime((int)(15 + Math.random() * 30))
                .restaurant(restaurant)
                .tags(tags)
                .build();
    }
}
