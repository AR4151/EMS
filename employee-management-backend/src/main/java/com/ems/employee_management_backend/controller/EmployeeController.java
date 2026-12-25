package com.ems.employee_management_backend.controller;

import org.springframework.security.core.Authentication;
import com.ems.employee_management_backend.entity.Employees;
import com.ems.employee_management_backend.service.EmpService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    private final EmpService empService;

    public EmployeeController(EmpService empService) {
        this.empService = empService;
    }

    @PostMapping
    public Employees addEmployee(@RequestBody Employees employees){
        return empService.addEmployee(employees);
    }

    @PostMapping("/bulk")
    public List<Employees> addBulkEmployees(@RequestBody List<Employees> employees){
        return empService.addBulkEmployees(employees);
    }

    @GetMapping
    public List<Employees> getAllEmployees(){
        return empService.getAllEmployees();
    }

    @GetMapping("/{id}")
    public Employees getEmployeeById(@PathVariable Long id){
        return empService.getEmployeeById(id);
    }

    @PutMapping("/{id}")
    public Employees updateEmployee(@PathVariable Long id, @RequestBody Employees employees){
        return empService.updateEmployee(id, employees);
    }

    @GetMapping("/me")
    public Employees getMyProfile(Authentication authentication){
        String email = authentication.getName();
        return empService.getMyProfile(email);
    }

    @DeleteMapping("/{id}")
    public String deleteEmployeeById(@PathVariable Long id){
        empService.deleteEmployee(id);
        return "Employee is deleted successfully";
    }
}
