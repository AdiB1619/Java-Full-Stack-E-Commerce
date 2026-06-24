package com.theranix.ecommerce.controller;

import com.theranix.ecommerce.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/health")
@Tag(name = "Health", description = "Application health check endpoint")
public class HealthController {

    @Value("${spring.application.name:Theranix E-Commerce}")
    private String appName;

    @GetMapping
    @Operation(summary = "Health check",
               description = "Returns the current health status of the application.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> health() {
        Map<String, Object> health = new LinkedHashMap<>();
        health.put("status", "UP");
        health.put("application", appName);
        health.put("timestamp", LocalDateTime.now().toString());
        health.put("version", "1.0.0");
        health.put("description", "Theranix E-Commerce REST API is running");

        log.debug("Health check requested");
        return ResponseEntity.ok(ApiResponse.success("Application is healthy", health));
    }
}
