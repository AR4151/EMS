package com.ems.employee_management_backend.controller;

import com.ems.employee_management_backend.entity.Employees;
import com.ems.employee_management_backend.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // ADMIN DASHBOARD
    @GetMapping("/admin")
    public Map<String, Long> getAdminDashboard() {
        return dashboardService.getAdminDashboard();
    }

    // HR DASHBOARD
    @GetMapping("/hr")
    public Map<String, Long> getHRDashboard() {
        return dashboardService.getHRDashboard();
    }

    // EMPLOYEE DASHBOARD
    @GetMapping("/employee")
    public Employees getEmployeeDashboard(Authentication authentication) {
        String email = authentication.getName();
        return dashboardService.getEmployeeDashboard(email);
    }
}