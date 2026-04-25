package com.example.placement1.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.placement1.entity.Smart;

public interface SmartRepository extends JpaRepository<Smart, Long> {
}