package com.innovabeauty.controller;

import com.innovabeauty.model.Herb;
import com.innovabeauty.repository.HerbRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/herbs")
public class HerbController {

    @Autowired
    private HerbRepository herbRepository;

    @GetMapping
    public List<Herb> getAllHerbs() {
        return herbRepository.findAll();
    }

    @GetMapping("/{name}")
    public ResponseEntity<Herb> getHerbByName(@PathVariable String name) {
        return herbRepository.findByNameIgnoreCase(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/skin-type/{skinType}")
    public List<Herb> getHerbsBySkinType(@PathVariable String skinType) {
        return herbRepository.findBySuitableSkinTypesContainingIgnoreCase(skinType);
    }
}
