package com.sheshield.she_shield.repository;

import com.sheshield.she_shield.entity.EmergencyContact;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmergencyContactRepository
        extends JpaRepository<EmergencyContact, Long> {
}
