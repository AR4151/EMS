package com.ems.employee_management_backend.service;

import com.ems.employee_management_backend.EmployeeManagementBackendApplication;
import com.ems.employee_management_backend.entity.User;
import com.ems.employee_management_backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Create User
    public User createUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if (userRepository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // Bulk Create Users
    @Transactional
    public List<User> createBulkUsers(List<User> users) {

        Set<String> emails = new HashSet<>();
        Set<String> usernames = new HashSet<>();

        for (User user : users) {

            if (userRepository.existsByEmail(user.getEmail())
                    || !emails.add(user.getEmail())) {
                throw new RuntimeException(
                        "Email already exists: " + user.getEmail());
            }

            if (userRepository.existsByUsername(user.getUsername())
                    || !usernames.add(user.getUsername())) {
                throw new RuntimeException(
                        "Username already exists: " + user.getUsername());
            }

            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }

        return userRepository.saveAll(users);
    }

    // Get All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get User By ID
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found with id: " + id));
    }

    // Update User
    public User updateUser(Long id, User updatedUser) {

        User existingUser = getUserById(id);

        if (!existingUser.getEmail().equals(updatedUser.getEmail())
                && userRepository.existsByEmail(updatedUser.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if (!existingUser.getUsername().equals(updatedUser.getUsername())
                && userRepository.existsByUsername(updatedUser.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        existingUser.setUsername(updatedUser.getUsername());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setRole(updatedUser.getRole());

        if (updatedUser.getPassword() != null
                && !updatedUser.getPassword().isBlank()) {

            existingUser.setPassword(
                    passwordEncoder.encode(updatedUser.getPassword()));
        }

        return userRepository.save(existingUser);
    }

    // Delete User
    public void deleteUser(Long id) {
        User user = getUserById(id);
        userRepository.delete(user);
    }
}