package com.example.todo.model;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

public class TodoTest {

    @Test
    public void testTodoModelFields() {
        Todo todo = new Todo();

        Long id = 1L;
        String title = "Test Title";
        String description = "Test Description";
        LocalDate date = LocalDate.of(2025, 6, 4);
        String folder = "Work";
        boolean completed = true;

        todo.setId(id);
        todo.setTitle(title);
        todo.setDescription(description);
        todo.setDate(date);
        todo.setFolder(folder);
        todo.setCompleted(completed);

        assertEquals(id, todo.getId());
        assertEquals(title, todo.getTitle());
        assertEquals(description, todo.getDescription());
        assertEquals(date, todo.getDate());
        assertEquals(folder, todo.getFolder());
        assertTrue(todo.isCompleted());
    }

    @Test
    public void testTodoDefaultValues() {
        Todo todo = new Todo();

        assertNull(todo.getId());
        assertNull(todo.getTitle());
        assertNull(todo.getDescription());
        assertNull(todo.getDate());
        assertNull(todo.getFolder());
        assertFalse(todo.isCompleted()); // default boolean is false
    }
}
