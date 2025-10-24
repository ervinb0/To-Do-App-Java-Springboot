package com.example.todo.security;

import com.example.todo.model.User;
import com.example.todo.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CustomUserDetailsServiceTest {

    private UserRepository userRepository;
    private CustomUserDetailsService userDetailsService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        userDetailsService = new CustomUserDetailsService();
        // Inject the mock repository into the service using reflection
        // (or alternatively refactor the service to accept it via constructor)
        var field = CustomUserDetailsService.class.getDeclaredFields()[0];
        field.setAccessible(true);
        try {
            field.set(userDetailsService, userRepository);
        } catch (IllegalAccessException e) {
            throw new RuntimeException(e);
        }
    }

    @Test
    void loadUserByUsername_shouldReturnUserDetails_whenUserExists() {
        // Given
        User user = new User();
        user.setUsername("jane");
        user.setPassword("hashed");
        user.setRole("ROLE_USER");

        when(userRepository.findByUsername("jane"))
                .thenReturn(Optional.of(user));

        // When
        var userDetails = userDetailsService.loadUserByUsername("jane");

        // Then
        assertEquals("jane", userDetails.getUsername());
        assertEquals("hashed", userDetails.getPassword());
        assertTrue(userDetails.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_USER")));
    }

    @Test
    void loadUserByUsername_shouldThrowException_whenUserNotFound() {
        when(userRepository.findByUsername("ghost")).thenReturn(Optional.empty());

        assertThrows(UsernameNotFoundException.class, () ->
                userDetailsService.loadUserByUsername("ghost"));
    }
}
