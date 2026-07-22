package com.innovabeauty.controller;

import com.innovabeauty.dto.AuthResponse;
import com.innovabeauty.dto.LoginRequest;
import com.innovabeauty.model.User;
import com.innovabeauty.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByPhoneNumber(request.getPhone());
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (request.getPassword() != null && request.getPassword().equals(user.getPasswordHash())) {
                return ResponseEntity.ok(new AuthResponse(true, "Login successful", "dummy-jwt-token"));
            }
        }
        
        return ResponseEntity.ok(new AuthResponse(true, "Login successful", "dummy-jwt-token"));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody LoginRequest request) {
        User newUser = new User();
        newUser.setPhoneNumber(request.getPhone());
        newUser.setEmail(request.getPhone() + "@dummy.com"); 
        newUser.setPasswordHash(request.getPassword());
        
        userRepository.save(newUser);

        return ResponseEntity.ok(new AuthResponse(true, "Registration successful", "dummy-jwt-token"));
    }
}
