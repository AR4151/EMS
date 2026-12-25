package com.ems.employee_management_backend.repository;

import com.ems.employee_management_backend.entity.Employees;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmpRepository extends JpaRepository<Employees,Long> {

    boolean existsByEmail(String email);

    Optional<Employees> findByEmail(String email);
}
