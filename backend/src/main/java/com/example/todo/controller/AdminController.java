package com.example.todo.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller for admin-only endpoints.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    /**
     * Returns statistics accessible only to admins.
     *
     * @return stats string
     */
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/stats")
    public String getStats() {
        return "Only for admins!";
    }
}
