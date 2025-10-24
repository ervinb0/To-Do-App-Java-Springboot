package com.example.todo.model;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class UserTest {

    @Test
    void shouldStoreAndRetrieveFieldsCorrectly() {
        User user = new User();
        user.setId(1L);
        user.setUsername("steffan");
        user.setPassword("encoded");
        user.setRole("ROLE_USER");

        assertEquals(1L, user.getId());
        assertEquals("steffan", user.getUsername());
        assertEquals("encoded", user.getPassword());
        assertEquals("ROLE_USER", user.getRole());
    }
}
