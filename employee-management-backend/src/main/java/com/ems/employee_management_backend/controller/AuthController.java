
package com.ems.employee_management_backend.controller;

import com.ems.employee_management_backend.dto.LoginRequest;
import com.ems.employee_management_backend.dto.LoginResponse;
import com.ems.employee_management_backend.service.AuthService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Login API
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        return authService.login(request);
    }
}
