package com.sheshield.she_shield.controller;

import com.sheshield.she_shield.entity.RiskZone;
import com.sheshield.she_shield.service.RiskZoneService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/zones")
public class RiskZoneController {

    private final RiskZoneService riskZoneService;

    public RiskZoneController(RiskZoneService riskZoneService) {
        this.riskZoneService = riskZoneService;
    }

    // Test API
    @GetMapping("/test")
    public String test() {
        return "Risk Zone API working";
    }

    // Add zone
    @PostMapping
    public RiskZone addZone(@Valid @RequestBody RiskZone zone) {
        return riskZoneService.addZone(zone);
    }

    // Get all zones
    @GetMapping
    public List<RiskZone> getAllZones() {
        return riskZoneService.getAllZones();
    }

    @DeleteMapping("/{id}")
    public String deleteZone(@PathVariable Long id) {
        riskZoneService.deleteZone(id);
        return "Zone deleted successfully";
    }

}
