package com.sheshield.she_shield.service;

import com.sheshield.she_shield.entity.Alert;
import com.sheshield.she_shield.entity.User;
import com.sheshield.she_shield.repository.AlertRepository;
import com.sheshield.she_shield.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.sheshield.she_shield.dto.AlertResponseDTO;

import java.util.List;

@Service
public class AlertService {

    @Autowired
    private AlertRepository alertRepository;

    @Autowired
    private UserRepository userRepository;

    public Alert createAlert(Long userId, Alert alert) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        alert.setUser(user);
        return alertRepository.save(alert);
    }

    public List<AlertResponseDTO> getAlertsByUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return alertRepository.findByUser(user)
                .stream()
                .map(alert -> {
                    AlertResponseDTO dto = new AlertResponseDTO();
                    dto.setId(alert.getId());
                    dto.setMessage(alert.getMessage());
                    dto.setStatus(alert.getStatus());
                    dto.setUserId(user.getId());
                    dto.setUserName(user.getName());
                    dto.setCreatedAt(alert.getCreatedAt());
                    return dto;
                })
                .toList();
    }

    public List<Alert> getAllAlerts() {
        return alertRepository.findAll();
    }
}
