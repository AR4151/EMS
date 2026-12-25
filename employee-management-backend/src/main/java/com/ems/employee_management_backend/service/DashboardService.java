package com.ems.employee_management_backend.service;

import com.ems.employee_management_backend.entity.Employees;
import com.ems.employee_management_backend.repository.DepartmentRepository;
import com.ems.employee_management_backend.repository.EmpRepository;
import com.ems.employee_management_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final EmpRepository empRepository;

    public DashboardService(
            UserRepository userRepository,
            DepartmentRepository departmentRepository,
            EmpRepository empRepository) {

        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.empRepository = empRepository;
    }

    // ADMIN DASHBOARD
    public Map<String, Long> getAdminDashboard() {
        return Map.of(
                "totalEmployees", empRepository.count(),
                "totalDepartments", departmentRepository.count(),
                "totalUsers", userRepository.count(),
                "totalHR", userRepository.countByRole("HR"),
                "totalAdmins", userRepository.countByRole("ADMIN"),
                "totalEmployeesWithLogin",
                userRepository.countByRole("EMPLOYEE")
        );
    }

    // HR DASHBOARD
    public Map<String, Long> getHRDashboard() {
        return Map.of(
                "totalEmployees", empRepository.count(),
                "totalDepartments", departmentRepository.count()
        );
    }

    // EMPLOYEE DASHBOARD
    public Employees getEmployeeDashboard(String email) {
        return empRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Employee profile not found"));
    }
}