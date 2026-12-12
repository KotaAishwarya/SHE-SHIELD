package com.sheshield.she_shield.service;

import com.sheshield.she_shield.entity.EmergencyContact;
import com.sheshield.she_shield.repository.EmergencyContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EmergencyContactService {

    @Autowired
    private EmergencyContactRepository repository;

    public EmergencyContact saveContact(EmergencyContact contact) {
        return repository.save(contact);
    }
}
