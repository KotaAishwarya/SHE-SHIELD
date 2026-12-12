package com.sheshield.she_shield.controller;

import com.sheshield.she_shield.dto.AlertResponseDTO;
import com.sheshield.she_shield.entity.Alert;
import com.sheshield.she_shield.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alerts")
public class AlertController {

    @Autowired
    private AlertService alertService;

    // ✅ Create alert for a user
    @PostMapping("/user/{userId}")
    public Alert createAlert(
            @PathVariable Long userId,
            @RequestBody Alert alert) {
        return alertService.createAlert(userId, alert);
    }

    // ✅ Get all alerts of a user
    @GetMapping("/user/{userId}")
    public List<AlertResponseDTO> getAlertsByUser(@PathVariable Long userId) {
        return alertService.getAlertsByUser(userId);
    }

    // ✅ Get all alerts (admin/debug)
    @GetMapping
    public List<Alert> getAllAlerts() {
        return alertService.getAllAlerts();
    }
}
