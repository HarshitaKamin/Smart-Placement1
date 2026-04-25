package com.example.placement1.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.placement1.entity.Smart;
import com.example.placement1.service.SmartService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/smart")
public class SmartController {

    @Autowired
    private SmartService service;

    // TEST
    @GetMapping("/test")
    public String test() {
        return "WORKING";
    }

    // SAVE DATA (POST)
    @PostMapping
    public Smart save(@RequestBody Smart s) {
        return service.save(s);
    }

    // 🔥 THIS IS MISSING IN YOUR CODE
    // GET ALL DATA (for Load Data button)
    @GetMapping
    public List<Smart> getAll() {
        return service.getAll();
    }
}