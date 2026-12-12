package com.sheshield.she_shield.controller;

import com.sheshield.she_shield.entity.EmergencyContact;
import com.sheshield.she_shield.service.EmergencyContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contacts")
public class EmergencyContactController {

    @Autowired
    private EmergencyContactService service;

    @PostMapping
    public EmergencyContact addContact(@RequestBody EmergencyContact contact) {
        return service.saveContact(contact);
    }
}
