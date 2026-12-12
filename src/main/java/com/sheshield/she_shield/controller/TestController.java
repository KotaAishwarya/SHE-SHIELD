package com.sheshield.she_shield.controller;

import com.sheshield.she_shield.entity.User;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/test")
public class TestController {

    @PostMapping("/user")
    public String testUserValidation(@Valid @RequestBody User user) {
        return "User validation passed ✅";
    }
}
