package com.ems.employee_management_backend.service;


import com.ems.employee_management_backend.entity.Department;
import com.ems.employee_management_backend.entity.Employees;
import com.ems.employee_management_backend.repository.DepartmentRepository;
import com.ems.employee_management_backend.repository.EmpRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmpService {

    private final EmpRepository empRepository;
    private final DepartmentRepository departmentRepository;


    public EmpService(EmpRepository empRepository, DepartmentRepository departmentRepository) {
        this.empRepository = empRepository;
        this.departmentRepository = departmentRepository;
    }

    public Employees addEmployee(Employees employees){
        if(empRepository.existsByEmail(employees.getEmail())){
            throw new RuntimeException("Email already exists");
        }
        if(employees.getDepartment()==null || employees.getDepartment().getId()==null){
            throw new RuntimeException("Department ID is required");

        }
        Department department = departmentRepository.findById(employees.getDepartment().getId())
                .orElseThrow(() -> new RuntimeException("Department Not Found"));
        employees.setDepartment(department);
        return empRepository.save(employees);
    }

    @Transactional
    public List<Employees> addBulkEmployees(List<Employees> employees){
        for(Employees emp : employees){
            if(empRepository.existsByEmail(emp.getEmail())){
                throw new RuntimeException("Employee email already exits: "+ emp.getEmail());
            }
            if(emp.getDepartment()==null || emp.getDepartment().getId()==null){
                throw new RuntimeException("Department ID is required for employee: "+ emp.getEmail());

            }
            Department department = departmentRepository.findById(emp.getDepartment().getId())
                    .orElseThrow(() -> new RuntimeException("Department Not Found for Employee: "+ emp.getEmail()));
            emp.setDepartment(department);
        }

        return empRepository.saveAll(employees);
    }

    public List<Employees> getAllEmployees(){
        return empRepository.findAll();
    }

    public Employees getEmployeeById(Long id){
        return empRepository.findById(id).orElseThrow(() -> new RuntimeException("Employee not found."));
    }

    public Employees updateEmployee(Long id, Employees updateEmployee){
        Employees employees = getEmployeeById(id);

        employees.setFirstName(updateEmployee.getFirstName());
        employees.setLastName(updateEmployee.getLastName());
        employees.setEmail(updateEmployee.getEmail());
        employees.setPhone(updateEmployee.getPhone());
        employees.setSalary(updateEmployee.getSalary());
        employees.setJoiningDate(updateEmployee.getJoiningDate());

        if(updateEmployee.getDepartment() != null || updateEmployee.getDepartment().getId() != null){
            Department department = departmentRepository.findById(updateEmployee.getDepartment().getId())
                    .orElseThrow(()-> new RuntimeException("Department not Found"));
        }

        return empRepository.save(employees);
    }

    public void deleteEmployee(Long id){
        empRepository.deleteById(id);

    }

    public Employees getMyProfile(String email){
        return empRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Employee Profile Not Found With EmailId "+email));
    }
}
