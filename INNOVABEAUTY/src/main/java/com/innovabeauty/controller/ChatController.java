package com.innovabeauty.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @PostMapping
    public ResponseEntity<?> processChat(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");
        if (userMessage == null || userMessage.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Message cannot be empty"));
        }

        // Simulating API call to OpenAI / Gemini
        try {
            Thread.sleep(1500); // 1.5 seconds mock delay
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Mocked response logic based on keywords
        String reply;
        String lowerMsg = userMessage.toLowerCase();
        
        if (lowerMsg.contains("acne") || lowerMsg.contains("pimple")) {
            reply = "For acne-prone skin, I recommend using a gentle cleanser with Salicylic Acid. Don't forget to follow up with a non-comedogenic moisturizer!";
        } else if (lowerMsg.contains("dry") || lowerMsg.contains("hydrate")) {
            reply = "Hyaluronic acid and ceramides are great for dry skin. Apply them on damp skin to lock in moisture.";
        } else if (lowerMsg.contains("sun") || lowerMsg.contains("spf")) {
            reply = "You should wear SPF 30 or higher every single day, even when it's cloudy. Reapply every 2 hours if you're outdoors.";
        } else {
            reply = "That's an interesting question! Based on general dermatological advice, maintaining a consistent routine with cleansing, moisturizing, and SPF is key. Would you like a more personalized recommendation?";
        }

        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
