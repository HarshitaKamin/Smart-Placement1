package com.example.placement1.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement1.entity.Smart;
import com.example.placement1.repository.SmartRepository;

@Service
public class SmartService {

    @Autowired
    private SmartRepository repo;

    public Smart save(Smart s) {
        return repo.save(s);
    }

    public List<Smart> getAll() {
        return repo.findAll();
    }
}