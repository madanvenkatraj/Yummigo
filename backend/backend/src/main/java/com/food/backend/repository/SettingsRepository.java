package com.food.backend.repository;

import com.food.backend.model.Settings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SettingsRepository extends JpaRepository<Settings, Long> {
    // Find the first (and typically only) settings record
    Settings findFirstByOrderByIdAsc();
}
