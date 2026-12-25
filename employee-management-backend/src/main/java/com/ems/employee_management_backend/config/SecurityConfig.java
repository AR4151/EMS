package com.ems.employee_management_backend.config;

import com.ems.employee_management_backend.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import jakarta.servlet.DispatcherType;

import java.util.List;

import static org.springframework.http.HttpMethod.GET;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()

                        // Login API is public
                        .requestMatchers("/api/auth/**").permitAll()

                        // Only ADMIN can manage users
                        .requestMatchers("/api/users/**").hasRole("ADMIN")

                        // Employee GET, POST and PUT
                        .requestMatchers(GET,
                                "/api/employees/me").hasAnyRole("ADMIN", "HR", "EMPLOYEE")

                        .requestMatchers(
                                GET,
                                "/api/employees/**"
                        ).hasAnyRole("ADMIN", "HR")

                        .requestMatchers(
                                org.springframework.http.HttpMethod.POST,
                                "/api/employees/**"
                        ).hasAnyRole("ADMIN", "HR")

                        .requestMatchers(
                                org.springframework.http.HttpMethod.PUT,
                                "/api/employees/**"
                        ).hasAnyRole("ADMIN", "HR")

                        // Only ADMIN can delete employees
                        .requestMatchers(
                                org.springframework.http.HttpMethod.DELETE,
                                "/api/employees/**"
                        ).hasRole("ADMIN")

                        // ADMIN and HR can manage departments
                        .requestMatchers("/api/departments/**")
                        .hasAnyRole("ADMIN", "HR")

                        .requestMatchers(GET, "/api/dashboard/admin").hasRole("ADMIN")
                        .requestMatchers(GET, "/api/dashboard/hr").hasRole("HR")
                        .requestMatchers(GET, "/api/dashboard/employee").hasRole("EMPLOYEE")

                        // All other endpoints require authentication
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
                List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(
                List.of("Authorization", "Content-Type")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
