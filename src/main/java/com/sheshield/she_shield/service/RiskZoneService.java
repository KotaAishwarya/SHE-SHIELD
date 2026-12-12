package com.sheshield.she_shield.service;

import com.sheshield.she_shield.entity.RiskZone;
import com.sheshield.she_shield.repository.RiskZoneRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RiskZoneService {

    private final RiskZoneRepository riskZoneRepository;

    public RiskZoneService(RiskZoneRepository riskZoneRepository) {
        this.riskZoneRepository = riskZoneRepository;
    }

    public RiskZone addZone(RiskZone zone) {
        return riskZoneRepository.save(zone);
    }

    public List<RiskZone> getAllZones() {
        return riskZoneRepository.findAll();
    }

    // ✅ DELETE METHOD
    public void deleteZone(Long id) {
        riskZoneRepository.deleteById(id);
    }
}