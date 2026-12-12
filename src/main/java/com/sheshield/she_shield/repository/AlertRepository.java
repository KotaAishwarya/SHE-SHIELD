package com.sheshield.she_shield.repository;

import com.sheshield.she_shield.entity.Alert;
import com.sheshield.she_shield.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AlertRepository extends JpaRepository<Alert, Long> {

    List<Alert> findByUser(User user);

}
